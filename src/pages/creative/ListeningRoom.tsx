import { useCallback, useEffect, useRef, useState } from 'react';
import { pianoMoments, tracks } from '../../content/piano';
import type { Track } from '../../content/types';
import { formatDate } from '../../lib/format';
import { Reveal } from '../../components/ui/Reveal';
import c from './Creative.module.css';
import s from './Listening.module.css';

/*
  Piano: my recordings, and the milestones behind them.

  With at least one recording: the player comes first. The programme is a
  list of play buttons, one click each, beside a sleeve whose dots move with
  the sound.

  One <audio> element serves every track, so only one can ever play. It uses
  preload="none": nothing downloads until a visitor presses play. The dots on
  the staff are the site's datum, multiplied: during playback each one follows
  a band of the recording's real frequency spectrum (Web Audio AnalyserNode).
  With reduced motion, or while paused, they rest on the lines.

  Tracks without a file are listed but cannot be selected. With no files yet,
  the milestones come first and the repertoire is a short list marked
  "Recording to come", with no sleeve and no controls.
*/

const DOTS = 28;
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const playable = tracks.filter((t) => t.src);

const clock = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const r = Math.floor(sec % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
};

/* Rest positions: a gentle line across the staff, one dot per column */
const rest = Array.from({ length: DOTS }, (_, i) => 0.5 + 0.32 * Math.sin((i / (DOTS - 1)) * Math.PI * 2));

function DotField({ analyser, playing }: { analyser: AnalyserNode | null; playing: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-dot]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const settle = () => dots.forEach((d) => d.style.setProperty('--a', '0'));
    if (!analyser || !playing || still) {
      settle();
      return;
    }
    const bins = new Uint8Array(analyser.frequencyBinCount);
    // Piano energy sits low: spread the dots over roughly 30 Hz – 5 kHz, log-spaced.
    const nyquist = analyser.context.sampleRate / 2;
    const edges = Array.from({ length: DOTS + 1 }, (_, i) => {
      const f = 30 * Math.pow(5000 / 30, i / DOTS);
      return Math.min(bins.length - 1, Math.round((f / nyquist) * bins.length));
    });
    const level = new Float32Array(DOTS);
    let raf = 0;
    const frame = () => {
      analyser.getByteFrequencyData(bins);
      for (let i = 0; i < DOTS; i++) {
        let sum = 0;
        let n = 0;
        for (let b = edges[i]!; b <= Math.max(edges[i]!, edges[i + 1]! - 1); b++) {
          sum += bins[b]!;
          n++;
        }
        const v = n ? sum / n / 255 : 0;
        // Rise quickly, fall slowly, so the dots breathe rather than flicker.
        level[i] = v > level[i]! ? v : level[i]! * 0.9 + v * 0.1;
        dots[i]!.style.setProperty('--a', level[i]!.toFixed(3));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      settle();
    };
  }, [analyser, playing]);

  return (
    <div ref={ref} className={s.field} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((l) => (
        <span key={l} className={s.line} style={{ top: `${l * 25}%` }} />
      ))}
      {rest.map((y, i) => (
        <span
          key={i}
          data-dot=""
          data-first={i === 0 ? '' : undefined}
          className={s.dot}
          style={{ left: `${(i / (DOTS - 1)) * 100}%`, ['--y' as string]: y }}
        />
      ))}
    </div>
  );
}

function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const graph = useRef<{ ctx: AudioContext; analyser: AnalyserNode } | null>(null);
  const [current, setCurrent] = useState<Track>(playable[0]!);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  // The audio graph is built on the first press of play (browsers require a gesture).
  const ensureGraph = useCallback(() => {
    const el = audioRef.current;
    if (!el || graph.current) return;
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const src = ctx.createMediaElementSource(el);
    const an = ctx.createAnalyser();
    an.fftSize = 2048;
    an.smoothingTimeConstant = 0.72;
    src.connect(an);
    an.connect(ctx.destination);
    graph.current = { ctx, analyser: an };
    setAnalyser(an);
  }, []);

  const play = useCallback(async () => {
    const el = audioRef.current;
    if (!el) return;
    ensureGraph();
    await graph.current?.ctx.resume();
    try {
      await el.play();
      setFailed(null);
    } catch {
      setFailed(current.id);
    }
  }, [ensureGraph, current.id]);

  const choose = (t: Track) => {
    const el = audioRef.current;
    if (!el) return;
    if (t.id === current.id) {
      if (el.paused) void play();
      else el.pause();
      return;
    }
    startNext.current = true;
    setCurrent(t);
    setTime(0);
    setDuration(0);
  };

  // A track chosen from the programme starts once its source is set. Only a
  // visitor's click sets the flag, so nothing ever plays on its own.
  const startNext = useRef(false);
  useEffect(() => {
    if (!startNext.current) return;
    startNext.current = false;
    void play();
  }, [current.id, play]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => () => void graph.current?.ctx.close(), []);

  const index = tracks.findIndex((t) => t.id === current.id);

  return (
    <div className={s.room}>
      <div className={s.sleeve}>
        <p className={`${s.sleeveNum} t-label`}>{roman[index]} · My recording</p>
        <p className={`${s.composer} t-label`}>{current.composer}</p>
        <p className={s.work}>
          {current.title}
          {current.from && <span className={s.from}>{current.from}</span>}
        </p>
        <DotField analyser={analyser} playing={playing} />

        <audio
          ref={audioRef}
          src={current.src ?? undefined}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onError={() => setFailed(current.id)}
        />

        <div className={s.controls}>
          <button
            type="button"
            className={s.play}
            onClick={() => (playing ? audioRef.current?.pause() : void play())}
            aria-label={playing ? `Pause ${current.title}` : `Play ${current.title}`}
            data-playing={playing ? '' : undefined}
          >
            <span aria-hidden="true" />
          </button>
          <span className={`${s.time} t-label`} aria-hidden="true">
            {clock(time)}
          </span>
          <input
            type="range"
            className={s.seek}
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(time, duration || 0)}
            disabled={!duration}
            onChange={(e) => {
              const el = audioRef.current;
              if (el) el.currentTime = Number(e.target.value);
            }}
            aria-label="Seek"
            aria-valuetext={`${clock(time)} of ${clock(duration)}`}
            style={{ ['--p' as string]: duration ? time / duration : 0 }}
          />
          <span className={`${s.time} t-label`} aria-hidden="true">
            {duration ? clock(duration) : '–:––'}
          </span>
          <label className={s.volume}>
            <span className="visually-hidden">Volume</span>
            <span className={`${s.volIcon} t-label`} aria-hidden="true">
              Vol
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={{ ['--p' as string]: volume }}
            />
          </label>
        </div>
        {failed === current.id && (
          <p className={`${s.error} t-small`} role="status">
            This recording could not be loaded.
          </p>
        )}
      </div>

      <ol className={s.programme} aria-label="Programme">
        {tracks.map((t, i) => {
          const isCurrent = t.id === current.id;
          const body = (
            <>
              <span className={`${s.num} t-label`}>{roman[i]}</span>
              <span className={s.entry}>
                <span className={`${s.entryComposer} t-label`}>{t.composer}</span>
                <span className={s.entryTitle}>
                  {t.title}
                  {t.from && <span className={s.from}>{t.from}</span>}
                </span>
              </span>
              {t.src && <span className={s.rowPlay} data-playing={isCurrent && playing ? '' : undefined} aria-hidden="true" />}
            </>
          );
          return (
            <li key={t.id}>
              {t.src ? (
                <button
                  type="button"
                  className={s.track}
                  onClick={() => choose(t)}
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={`${isCurrent && playing ? 'Pause' : 'Play'} ${t.composer}, ${t.title}`}
                >
                  {body}
                </button>
              ) : (
                <div className={s.track} data-pending="">
                  {body}
                  <span className={`${s.soon} t-label`}>Recording to come</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* No recordings yet: the repertoire, plainly, with nothing that looks playable. */
function Repertoire() {
  return (
    <div className={s.repertoire}>
      <p className={`${s.repertoireHead} t-label`}>
        Repertoire <span className="mute">· recordings to come</span>
      </p>
      <ol className={s.programme} aria-label="Repertoire">
        {tracks.map((t, i) => (
          <li key={t.id}>
            <div className={s.track} data-pending="">
              <span className={`${s.num} t-label`}>{roman[i]}</span>
              <span className={s.entry}>
                <span className={`${s.entryComposer} t-label`}>{t.composer}</span>
                <span className={s.entryTitle}>
                  {t.title}
                  {t.from && <span className={s.from}>{t.from}</span>}
                </span>
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Milestones() {
  return (
    <Reveal className={c.staff}>
      <div className={c.staffLines} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} style={{ top: `${l * 25}%` }} />
        ))}
      </div>
      <ol className={c.moments} aria-label="Milestones">
        {pianoMoments.map((m, i) => (
          <li
            key={m.id}
            className={c.moment}
            style={{
              left: `${10 + (i * 60) / Math.max(1, pianoMoments.length - 1)}%`,
              top: `${100 - m.pitch * 12.5}%`,
              ['--i' as string]: i,
            }}
          >
            <span className={c.head} aria-hidden="true" />
            <span className={c.stem} aria-hidden="true" />
            <span className={c.momentText}>
              <span className={`${c.momentDate} t-label`}>{formatDate(m.date, 'short')}</span>
              <span className={c.momentTitle}>{m.title}</span>
              <span className={c.momentDetail}>{m.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export const hasRecordings = playable.length > 0;

export function ListeningRoom() {
  return (
    <div className="wrap">
      {hasRecordings ? (
        <>
          <Player />
          <Milestones />
        </>
      ) : (
        <>
          <Milestones />
          <Repertoire />
        </>
      )}
    </div>
  );
}
