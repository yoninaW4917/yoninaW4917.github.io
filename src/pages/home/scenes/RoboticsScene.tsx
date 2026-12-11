import { Link } from 'react-router';
import { chapterById } from '../../../content/chapters';
import { robotics, teamResults, titleBlock } from '../../../content/robotics';
import { Datum } from '../../../components/ui/Datum';
import { enterProps } from '../../../lib/journey';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './RoboticsScene.module.css';

/*
  Robotics. The room is a technical drawing. The datum becomes datum A,
  the reference every dimension is measured from. While pinned, the scouting
  cycle is drafted stage by stage.
*/
const STAGES = [
  { code: 'S1', name: 'Scout', sub: '5 trained scouts' },
  { code: 'S2', name: 'Collect', sub: 'Web scouting app' },
  { code: 'S3', name: 'Analyse', sub: 'Live, at events' },
  { code: 'S4', name: 'Decide', sub: 'Strategy, picks' },
];
const BOX = { w: 142, h: 76, y: 150, x0: 70, gap: 46 };
const bx = (i: number) => BOX.x0 + i * (BOX.w + BOX.gap);
const CY = BOX.y + BOX.h / 2;

/*
  The text column leads with the strongest result, then what I did myself.
  Team results say so; nothing here is a bare number.
*/
const [lead, ...otherResults] = teamResults;
const MINE = [
  { what: 'Scouting & strategy division', who: 'Founder' },
  { what: 'Scouting & Strategy Guide', who: 'Author' },
  { what: '5409 Student Handbook', who: 'Co-author' },
];

export function RoboticsScene() {
  const chapter = chapterById('robotics');
  const last = bx(STAGES.length - 1);
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-robotics' }}>
            {chapter.title} · FRC {robotics.team.replace('FRC Team ', '')}
          </span>
        </p>
        <h2 id="robotics-title" className={`${s.headline} t-headline`}>
          {robotics.headline}
        </h2>
        <p className={s.role}>Scouting & strategy lead and programming co-lead, {robotics.period.replace(' – ', '–')}</p>

        <div className={s.record}>
          {lead && (
            <p className={s.lead} data-stat="">
              <span className={s.leadTitle}>{lead.title}</span>
              <span className={s.note}>
                {lead.detail} · Team result
              </span>
            </p>
          )}
          <ul role="list" className={s.recordList}>
            {otherResults.map((r) => (
              <li key={r.id} data-stat="">
                <span>{r.short}</span>
                <span className={s.note}>{r.detail.replace(' and ', ', ').replace(' season', '')} · Team</span>
              </li>
            ))}
            {MINE.map((m) => (
              <li key={m.what} data-stat="">
                <span>{m.what}</span>
                <span className={s.note} data-mine="">
                  {m.who}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Link to={chapter.route} {...enterProps(chapter.id)} className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <figure className={s.drawing} aria-label="Scouting cycle: scout, collect, analyse, decide, then the next match">
        <div className={s.frame}>
          <ol className={s.zonesX} aria-hidden="true">
            {['1', '2', '3', '4', '5', '6'].map((z) => (
              <li key={z}>{z}</li>
            ))}
          </ol>
          <ol className={s.zonesY} aria-hidden="true">
            {['A', 'B', 'C'].map((z) => (
              <li key={z}>{z}</li>
            ))}
          </ol>

          <span className={s.datumRef} aria-hidden="true">
            <span className={s.crossH} />
            <span className={s.crossV} />
            <Datum anchor size="18px" className={s.datum} />
            <span className={s.datumTag}>A</span>
          </span>

          <svg viewBox="0 0 800 360" className={s.diagram} aria-hidden="true">
            <defs>
              <marker id="arrow-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" className={s.arrowHead} />
              </marker>
            </defs>
            <line x1="22" y1={CY} x2="790" y2={CY} className={s.center} data-center="" />
            <g data-dim="">
              <line x1={BOX.x0} y1="96" x2={last + BOX.w} y2="96" className={s.dim} />
              <line x1={BOX.x0} y1="88" x2={BOX.x0} y2="140" className={s.dimTick} />
              <line x1={last + BOX.w} y1="88" x2={last + BOX.w} y2="140" className={s.dimTick} />
              <text x={(BOX.x0 + last + BOX.w) / 2} y="86" className={s.dimText} textAnchor="middle">
                ONE EVENT · EVERY MATCH
              </text>
            </g>
            {STAGES.map((st, i) => (
              <g key={st.code} data-box="">
                <rect x={bx(i)} y={BOX.y} width={BOX.w} height={BOX.h} className={s.box} pathLength={1} />
                <text x={bx(i) + 12} y={BOX.y + 20} className={s.boxCode}>
                  {st.code}
                </text>
                <text x={bx(i) + 12} y={BOX.y + 46} className={s.boxName}>
                  {st.name.toUpperCase()}
                </text>
                <text x={bx(i) + 12} y={BOX.y + 64} className={s.boxSub}>
                  {st.sub}
                </text>
              </g>
            ))}
            {STAGES.slice(0, -1).map((st, i) => (
              <line
                key={st.code}
                x1={bx(i) + BOX.w}
                y1={CY}
                x2={bx(i + 1) - 4}
                y2={CY}
                className={s.connector}
                markerEnd="url(#arrow-head)"
                data-draw=""
                pathLength={1}
              />
            ))}
            <path
              d={`M ${last + BOX.w / 2} ${BOX.y + BOX.h} V 296 H ${BOX.x0 + BOX.w / 2} V ${BOX.y + BOX.h + 4}`}
              className={s.loop}
              markerEnd="url(#arrow-head)"
              data-draw=""
              pathLength={1}
            />
            <text x={(BOX.x0 + last + BOX.w) / 2} y="318" className={s.loopText} textAnchor="middle" data-loop-text="">
              NEXT MATCH
            </text>
          </svg>

          <ol className={s.list} role="list">
            {STAGES.map((st) => (
              <li key={st.code}>
                <span className="t-label">{st.code}</span>
                <span className={s.listName}>{st.name}</span>
                <span className={s.listSub}>{st.sub}</span>
              </li>
            ))}
          </ol>

          <dl className={s.titleBlock}>
            {titleBlock.map((row) => (
              <div key={row.k} data-tb="">
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </figure>
    </div>
  );
}

export const roboticsHold: HoldBuilder = ({ inner, timeline }) => {
  const center = inner.querySelector('[data-center]');
  const draws = inner.querySelectorAll('[data-draw]');
  const boxes = inner.querySelectorAll('[data-box]');
  const dim = inner.querySelector('[data-dim]');
  const loopText = inner.querySelector('[data-loop-text]');
  const rows = inner.querySelectorAll('[data-tb]');
  timeline
    .fromTo(center, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.3 }, 0)
    .fromTo(boxes, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.12 }, 0.12)
    .fromTo(draws, { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 0.12, stagger: 0.12 }, 0.24)
    .fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.6)
    .fromTo(loopText, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.78)
    .fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.06, stagger: 0.04 }, 0.6)
    .to({}, { duration: 0.15 });
};
