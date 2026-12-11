import { chapterById } from '../../content/chapters';
import { mailto, profile, resumeLink } from '../../content/profile';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { Datum } from '../../components/ui/Datum';
import { RevealLines } from '../../components/ui/RevealLines';
import { ExhibitionEnd, ReturnLink } from '../../components/layout/ExhibitionEnd';
import { useMarkVisited } from '../../lib/journey';
import s from './ContactPage.module.css';

/*
  The closing room. Same words as the homepage's last chapter, so arriving
  here from either direction feels like the same place.
*/
export default function ContactPage() {
  usePageTheme('paper');
  useDocumentMeta('/contact');
  useMarkVisited('contact');
  const resume = resumeLink();

  const rows = [
    { k: 'Email', v: profile.email, href: mailto(), external: false, note: 'The quickest way to reach me' },
    { k: 'LinkedIn', v: 'in/yoninaw', href: profile.links.linkedin.href, external: true, note: null },
    { k: 'GitHub', v: 'yoninaW4917', href: profile.links.github.href, external: true, note: null },
    {
      k: 'Résumé',
      v: resume.external ? 'Download the PDF' : 'On request',
      href: resume.href,
      external: resume.external,
      note: resume.external ? null : 'Opens an email asking for a copy',
    },
  ];

  return (
    <main data-theme="paper" className={s.page}>
      <div className={`${s.room} wrap`}>
        <div className={s.top}>
          <ReturnLink chapter="contact" />
        </div>
        <p className={`${s.kicker} t-label`}>
          <b>{chapterById('contact').number}</b>
          <span style={{ viewTransitionName: 'kicker-contact' }}>Contact</span>
        </p>
        <h1 className={s.headline}>
          <RevealLines text="Get in touch" />
          <Datum size="0.16em" transitionName="datum" className={s.stop} />
        </h1>
        <p className={`${s.lede} t-lede`}>
          Write to me about research, robotics, a collaboration or anything else.
        </p>

        <ul role="list" className={s.rows}>
          {rows.map((r) => (
            <li key={r.k}>
              <a href={r.href} className={s.row} {...(r.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span className="t-label mute">{r.k}</span>
                <span className={s.value}>
                  {r.v}
                  {r.note && <span className={`${s.note} t-small mute`}>{r.note}</span>}
                </span>
                <span className={s.arrow} aria-hidden="true">
                  {r.external ? '↗' : '→'}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className={`${s.place} t-label mute`}>
          {profile.role}, {profile.institution} · {profile.location}
        </p>
      </div>

      <ExhibitionEnd chapter="contact" />
    </main>
  );
}
