import { useState } from 'react';
import { talks } from '../../content/research';
import s from './Talks.module.css';

/*
  The talks load nothing from YouTube until a visitor asks to play one, and
  only one plays at a time. The poster is typographic, so no third-party
  image is requested either.
*/
export function Talks() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="wrap">
      <ul role="list" className={s.talks}>
        {talks.map((t, i) => (
          <li key={t.id} className={s.talk}>
            <div className={s.frame}>
              {playing === t.id ? (
                <iframe
                  className={s.iframe}
                  src={`https://www.youtube-nocookie.com/embed/${t.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${t.title} — ${t.event}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button type="button" className={s.poster} onClick={() => setPlaying(t.id)}>
                  <span className={s.posterTop}>
                    <span>Talk {String(i + 1).padStart(2, '0')}</span>
                    <span>{t.event}</span>
                  </span>
                  <span className={s.posterTitle}>{t.title}</span>
                  <span className={s.play}>
                    <span className={s.playIcon} aria-hidden="true" />
                    Play the talk
                    <span className="visually-hidden">: {t.title}. Loads the video from YouTube.</span>
                  </span>
                </button>
              )}
            </div>
            <div className={s.meta}>
              <p className={s.title}>{t.title}</p>
              <p className="t-label mute">
                {t.event} · {t.channel}
              </p>
              <a href={t.url} target="_blank" rel="noreferrer" className="arrow-link">
                Watch on YouTube
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
