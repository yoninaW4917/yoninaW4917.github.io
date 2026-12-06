import { pianoMoments, recordings } from '../../content/piano';
import { formatDate } from '../../lib/format';
import { Placeholder } from '../../components/ui/Placeholder';
import { Reveal } from '../../components/ui/Reveal';
import s from './Creative.module.css';

/*
  Milestones set as notes on a staff (pitch from content/piano.ts), then the
  recordings. Recordings without a file show a marked placeholder, never a
  player that does nothing.
*/
export function PianoRoom() {
  return (
    <div className="wrap">
      <Reveal className={s.staff}>
        <div className={s.staffLines} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} style={{ top: `${l * 25}%` }} />
          ))}
        </div>
        <ol className={s.moments}>
          {pianoMoments.map((m, i) => (
            <li
              key={m.id}
              className={s.moment}
              style={{
                left: `${10 + (i * 60) / Math.max(1, pianoMoments.length - 1)}%`,
                top: `${100 - m.pitch * 12.5}%`,
                ['--i' as string]: i,
              }}
            >
              <span className={s.head} aria-hidden="true" />
              <span className={s.stem} aria-hidden="true" />
              <span className={s.momentText}>
                <span className={`${s.momentDate} t-label`}>{formatDate(m.date, 'short')}</span>
                <span className={s.momentTitle}>{m.title}</span>
                <span className={s.momentDetail}>{m.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </Reveal>

      <h3 className={`${s.subhead} t-label`}>Recordings</h3>
      <ul role="list" className={s.recordings}>
        {recordings.map((r) => (
          <li key={r.id} className={s.recording} data-kind={r.media.kind}>
            {r.media.src ? (
              r.media.kind === 'video' ? (
                <video src={r.media.src} controls preload="none" playsInline className={s.media} aria-label={r.media.alt} />
              ) : (
                <audio src={r.media.src} controls preload="none" className={s.audio} aria-label={r.media.alt} />
              )
            ) : (
              <Placeholder
                label={r.title}
                hint={r.media.kind === 'video' ? 'Performance video to come' : 'Audio recording to come'}
                ratio={r.media.kind === 'video' ? '16 / 9' : '16 / 7'}
              />
            )}
            {r.media.src && (
              <p className={s.recordingCaption}>
                <span className={s.recordingTitle}>{r.title}</span>
                {r.composer && <span className="soft"> · {r.composer}</span>}
                {r.context && <span className="t-small mute"> {r.context}</span>}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
