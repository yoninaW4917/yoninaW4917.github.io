import { Link } from 'react-router';
import { mailto, profile, resumeLink } from '../../content/profile';
import styles from './NextDoor.module.css';

type Props = {
  number: string;
  title: string;
  to: string;
};

/*
  Every page ends at a door to the next room, never a dead end, followed by a
  quiet colophon with the essential links.
*/
export function NextDoor({ number, title, to }: Props) {
  const resume = resumeLink();
  return (
    <footer className={styles.footer}>
      <Link to={to} viewTransition className={`${styles.door} wrap`}>
        <span className={`${styles.label} t-label`}>Next room — {number}</span>
        <span className={styles.title}>
          {title}
          <span className={styles.arrow} aria-hidden="true">
            →
          </span>
        </span>
      </Link>
      <div className={`${styles.colophon} wrap`}>
        <p className="t-label mute">© {new Date().getFullYear()} {profile.name}</p>
        <ul role="list" className={styles.links}>
          <li>
            <a className="link" href={mailto()}>
              Email
            </a>
          </li>
          {Object.values(profile.links).map((l) => (
            <li key={l.href}>
              <a className="link" href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a className="link" href={resume.href} {...(resume.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {resume.label}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
