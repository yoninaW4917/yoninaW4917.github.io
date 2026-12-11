import { Link } from 'react-router';
import { chapterById } from '../../../content/chapters';
import { healthHubUs, researchIntro } from '../../../content/research';
import { Datum } from '../../../components/ui/Datum';
import { enterProps } from '../../../lib/journey';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './ResearchScene.module.css';

/*
  Research. The datum arrives as the origin of a network: a family member's
  wait for surgery, and the three pieces of work that came out of it. While
  the scene is pinned, each branch is drawn out to the work it led to.
*/
const BRANCHES = [
  { id: 'papers', verb: 'Papers', title: 'Two published papers', meta: 'NHSJS · 2025', x: 452, y: 92 },
  { id: 'platform', verb: 'Platform', title: 'HealthHubUs', meta: 'Founder · 2023 –', x: 520, y: 250, href: healthHubUs.site.href },
  { id: 'talks', verb: 'Talks', title: 'Two TEDx talks', meta: 'TEDxGarth Webb School', x: 452, y: 408 },
] as { id: string; verb: string; title: string; meta: string; x: number; y: number; href?: string }[];
const ORIGIN = { x: 70, y: 250 };
const W = 640;
const H = 500;

const path = (b: (typeof BRANCHES)[number]) => {
  const mx = ORIGIN.x + (b.x - ORIGIN.x) * 0.55;
  return `M ${ORIGIN.x} ${ORIGIN.y} C ${mx} ${ORIGIN.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

export function ResearchScene() {
  const chapter = chapterById('research');
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-research' }}>{chapter.title}</span>
        </p>
        <h2 id="research-title" className={`${s.headline} t-headline`}>
          {researchIntro.headline}
        </h2>
        <Link to={chapter.route} {...enterProps(chapter.id)} className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <figure className={s.figure} aria-label="From one origin, three pieces of work: two papers, HealthHubUs and two TEDx talks">
        <div className={s.canvas} style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} aria-hidden="true">
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r="34" className={s.halo} data-halo="" />
            {BRANCHES.map((b) => (
              <path key={b.id} d={path(b)} className={s.edge} data-edge="" pathLength={1} />
            ))}
            {BRANCHES.map((b) => (
              <circle key={b.id} cx={b.x} cy={b.y} r="6" className={s.node} data-node="" />
            ))}
          </svg>
          <Datum
            anchor
            size="22px"
            className={s.origin}
            style={{ left: `${(ORIGIN.x / W) * 100}%`, top: `${(ORIGIN.y / H) * 100}%` }}
          />
          {BRANCHES.map((b) => (
            <div
              key={b.id}
              className={s.label}
              data-label=""
              style={{ left: `${(b.x / W) * 100}%`, top: `${(b.y / H) * 100}%` }}
            >
              <span className="t-label mute">{b.verb}</span>
              {b.href ? (
                <a href={b.href} target="_blank" rel="noreferrer" className={`${s.labelTitle} ${s.labelLink}`}>
                  {b.title}
                  <span className={s.labelArrow} aria-hidden="true">
                    ↗
                  </span>
                  <span className="visually-hidden"> (opens the live site)</span>
                </a>
              ) : (
                <span className={s.labelTitle}>{b.title}</span>
              )}
              <span className={s.labelMeta}>{b.meta}</span>
            </div>
          ))}
          <p className={`${s.originLabel} t-label`} style={{ left: `${(ORIGIN.x / W) * 100}%`, top: `${(ORIGIN.y / H) * 100}%` }}>
            A 17-month wait
          </p>
        </div>
      </figure>
    </div>
  );
}

export const researchHold: HoldBuilder = ({ inner, timeline }) => {
  const edges = inner.querySelectorAll<SVGPathElement>('[data-edge]');
  const nodes = inner.querySelectorAll('[data-node]');
  const labels = inner.querySelectorAll('[data-label]');
  const halo = inner.querySelector('[data-halo]');
  timeline
    .fromTo(halo, { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.25 }, 0)
    .fromTo(edges, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, stagger: 0.12, ease: 'power2.inOut' }, 0.05)
    .fromTo(nodes, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.12, stagger: 0.12 }, 0.5)
    .fromTo(labels, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.2, stagger: 0.12 }, 0.52)
    .to({}, { duration: 0.25 });
};
