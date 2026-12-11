import { gsap } from 'gsap';
import { chapters } from '../../../content/chapters';
import { mailto, profile, resumeLink } from '../../../content/profile';
import { Datum } from '../../../components/ui/Datum';
import { goToChapter } from '../choreography';
import home from '../Home.module.css';
import s from './IdentityScene.module.css';

/*
  About. The opening plate: a name, two plain sentences on what I study and
  what I have done, the strongest distinctions, and the table of contents.
  The full stop after the name is the datum: the mark that will travel
  through every room that follows.
*/
export function IdentityScene() {
  const resume = resumeLink();
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.top}>
        <p className="t-label">
          {profile.role} · {profile.institution}
        </p>
        <p className={`${s.place} t-label mute`}>{profile.location}</p>
      </div>

      <h1 id="identity-title" className={s.name}>
        <span className={s.mask}>
          <span className={s.word} data-intro-word="">
            {profile.firstName}
          </span>
        </span>{' '}
        <span className={s.mask}>
          <span className={s.word} data-intro-word="">
            {profile.lastName}
            <Datum anchor size="0.15em" className={s.stop} />
          </span>
        </span>
      </h1>

      <div className={s.body}>
        <p className={`${s.statement} t-lede`} data-intro-fade="">
          {profile.statement}
        </p>
        <ul role="list" className={s.creds} data-intro-fade="" aria-label="Highlights">
          {profile.credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <ul role="list" className={s.links} data-intro-fade="" aria-label="Elsewhere">
          <li>
            <a className="link" href={profile.links.linkedin.href} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={profile.links.github.href} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="link" href={resume.href} {...(resume.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {resume.label}
            </a>
          </li>
          <li>
            <a className="link" href={mailto()}>
              Email
            </a>
          </li>
        </ul>
      </div>

      <nav className={s.contents} aria-label="Contents">
        <p className={`${s.contentsLabel} t-label mute`} data-intro-fade="">
          Scroll, or jump to
        </p>
        <span className={s.contentsRule} data-intro-rule="" aria-hidden="true" />
        <ol role="list" className={s.contentsList}>
          {chapters.slice(1).map((c) => (
            <li key={c.id} data-intro-fade="">
              <button type="button" className={s.entry} onClick={() => goToChapter(c.id)}>
                <span className={`${s.entryNum} t-label`}>{c.number}</span>
                <span className={s.entryName}>{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

/** Opening sequence, played once on arrival. Never blocks reading or scrolling. */
export function identityIntro(scope: HTMLElement) {
  const words = scope.querySelectorAll('[data-intro-word]');
  const fades = scope.querySelectorAll('[data-intro-fade]');
  const rule = scope.querySelector('[data-intro-rule]');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(words, { yPercent: 110, duration: 1.3, stagger: 0.09 }, 0.1)
    .from(fades, { opacity: 0, y: 14, duration: 1, stagger: 0.05 }, 0.55)
    .from(rule, { scaleX: 0, transformOrigin: '0 50%', duration: 1.4, ease: 'power3.inOut' }, 0.5);
}
