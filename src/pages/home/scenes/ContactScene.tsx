import { chapterById } from '../../../content/chapters';
import { mailto, profile, resumeLink } from '../../../content/profile';
import { Datum } from '../../../components/ui/Datum';
import { IndexButton } from '../../../components/layout/ExhibitionEnd';
import { goToChapter, type HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './ContactScene.module.css';

/*
  07 — Contact. The datum comes to rest where it began: as a full stop.
  The end of the tour offers its two ways on: start again, or open any
  exhibition from the index.
*/
export function ContactScene() {
  const chapter = chapterById('contact');
  const resume = resumeLink();
  const rows = [
    { k: 'Email', v: profile.email, href: mailto(), external: false },
    { k: 'LinkedIn', v: 'in/yoninaw', href: profile.links.linkedin.href, external: true },
    { k: 'GitHub', v: 'yoninaW4917', href: profile.links.github.href, external: true },
    { k: 'Résumé', v: resume.external ? 'PDF' : 'On request', href: resume.href, external: resume.external },
  ];
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <p className={`${home.kicker} ${s.kicker} t-label`}>
        <b>{chapter.number}</b>
        <span style={{ viewTransitionName: 'kicker-contact' }}>{chapter.title}</span>
      </p>
      <h2 id="contact-title" className={s.headline} data-contact-headline="">
        The rest is a conversation
        <Datum anchor size="0.16em" className={s.stop} />
      </h2>
      <ul role="list" className={s.rows}>
        {rows.map((r) => (
          <li key={r.k} data-contact-row="">
            <a href={r.href} className={s.row} {...(r.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="t-label mute">{r.k}</span>
              <span className={s.value}>{r.v}</span>
              <span className={s.arrow} aria-hidden="true">
                {r.external ? '↗' : '→'}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className={s.foot}>
        <p className="t-label mute">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className={s.ways}>
          <IndexButton />
          <button type="button" className="arrow-link" onClick={() => goToChapter('identity')}>
            Back to the beginning
            <span className="arrow" aria-hidden="true">
              ↑
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export const contactHold: HoldBuilder = ({ inner, timeline }) => {
  const rows = inner.querySelectorAll('[data-contact-row]');
  timeline.fromTo(rows, { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out' }, 0.2);
};
