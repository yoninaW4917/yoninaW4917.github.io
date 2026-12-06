import { useMemo, useState } from 'react';
import { networkEdges, networkNodes } from '../../content/research';
import type { NetworkNode } from '../../content/types';
import { useInView } from '../../components/ui/Reveal';
import { jumpTo } from '../../lib/scroll';
import s from './ResearchNetwork.module.css';

/*
  The research map. Every initiative is a node; every edge says, in words, how
  one piece of work led to or informed another. Hovering or focusing a node
  lights its connections; selecting it pins them and offers the way to its
  section further down the page.
*/

const W = 1000;
/* The drawing uses the 1000 × 560 grid of the data, cropped to the band the nodes occupy. */
const Y0 = 90;
const H = 400;
const byId = new Map(networkNodes.map((n) => [n.id, n]));

const KIND: Record<NetworkNode['kind'], string> = {
  origin: 'Origin',
  build: 'Build',
  investigate: 'Investigate',
  speak: 'Speak',
};

const TARGET: Record<string, string> = {
  origin: 'the origin',
  build: 'HealthHubUs',
  tools: 'the tools',
  publications: 'the papers',
  talks: 'the talks',
};

const curve = (a: NetworkNode, b: NetworkNode) => {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

export function ResearchNetwork() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [ref, inView] = useInView<HTMLDivElement>();
  const active = hover ?? pinned;
  const node = active ? byId.get(active) : undefined;

  const related = useMemo(
    () => (active ? networkEdges.filter((e) => e.from === active || e.to === active) : []),
    [active],
  );
  const near = new Set(related.flatMap((e) => [e.from, e.to]));

  return (
    <div className={`${s.network} wrap`}>
      <p className={`${s.swipe} t-label mute`} aria-hidden="true">
        Drag sideways to see the whole map →
      </p>
      <div className={s.scroller}>
        <div
          ref={ref}
          className={s.canvas}
          data-in={inView ? '' : undefined}
          data-active={active ? '' : undefined}
        >
          <svg className={s.svg} viewBox={`0 ${Y0} ${W} ${H}`} aria-hidden="true">
            {networkEdges.map((e, i) => {
              const on = active !== null && (e.from === active || e.to === active);
              return (
                <path
                  key={`${e.from}-${e.to}`}
                  d={curve(byId.get(e.from)!, byId.get(e.to)!)}
                  pathLength={1}
                  className={s.edge}
                  data-on={on ? '' : undefined}
                  style={{ ['--i' as string]: i }}
                />
              );
            })}
          </svg>
          {networkNodes.map((n) => (
            <button
              key={n.id}
              type="button"
              className={s.node}
              data-kind={n.kind}
              data-side={n.x > 720 ? 'left' : 'right'}
              data-on={active === n.id ? '' : undefined}
              data-near={active !== n.id && near.has(n.id) ? '' : undefined}
              aria-pressed={pinned === n.id}
              style={{ left: `${(n.x / W) * 100}%`, top: `${((n.y - Y0) / H) * 100}%` }}
              onPointerEnter={() => setHover(n.id)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              onClick={() => setPinned((p) => (p === n.id ? null : n.id))}
            >
              <span className={s.dot} aria-hidden="true" />
              <span className={s.text}>
                <span className={s.label}>{n.label}</span>
                <span className={s.sub}>{n.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className={s.foot}>
        <ul role="list" className={s.legend} aria-label="Key">
          {(Object.keys(KIND) as NetworkNode['kind'][]).map((k) => (
            <li key={k} data-kind={k}>
              <span className={s.dot} aria-hidden="true" />
              {KIND[k]}
            </li>
          ))}
        </ul>

        <div className={s.caption} aria-live="polite">
          {node ? (
            <>
              <p className="t-label">
                <span className={s.kind}>{KIND[node.kind]}</span> · {node.sub}
              </p>
              <p className={s.captionTitle}>{node.label}</p>
              <ul role="list" className={s.relations}>
                {related.map((e) => {
                  const outgoing = e.from === node.id;
                  const other = byId.get(outgoing ? e.to : e.from)!;
                  return (
                    <li key={`${e.from}-${e.to}`}>
                      <span className={s.other}>
                        <span aria-hidden="true">{outgoing ? '→' : '←'}</span> {other.label}
                      </span>
                      <span className="soft">{e.relation}</span>
                    </li>
                  );
                })}
              </ul>
              <a href={`#${node.target}`} onClick={jumpTo(node.target)} className="arrow-link">
                Go to {TARGET[node.target] ?? 'section'}
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </>
          ) : (
            <p className={`${s.hint} soft`}>
              Hover or select any node to see what it grew out of and what it led to. Select it again to let go.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
