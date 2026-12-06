import { Link } from 'react-router';
import { chapters } from '../content/chapters';
import { usePageTheme } from '../lib/theme';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { Datum } from '../components/ui/Datum';
import styles from './NotFound.module.css';

export default function NotFound() {
  usePageTheme('paper');
  useDocumentMeta('/404', { title: 'Not found — Yonina Wu', description: 'This room does not exist.' });
  return (
    <main className={`${styles.page} wrap`} data-theme="paper">
      <p className="t-label mute">Error 404</p>
      <h1 className={styles.title}>
        No room here
        <Datum size="0.16em" />
      </h1>
      <p className={`${styles.lede} t-lede soft`}>The page you followed doesn’t exist, or has moved. These rooms do:</p>
      <ul role="list" className={styles.list}>
        {chapters.map((c) => (
          <li key={c.id}>
            <Link to={c.id === 'identity' ? '/' : c.route} viewTransition className="arrow-link">
              <span className="mute">{c.number}</span> {c.title}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
