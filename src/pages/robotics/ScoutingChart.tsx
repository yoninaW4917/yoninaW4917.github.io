import type { ScoutingDataset } from '../../content/robotics';
import s from './ScoutingChart.module.css';

/*
  Rendered only when real scouting data is supplied in content/robotics.ts.
  A scatter of two metrics, one point per team, with Team 5409 marked. The
  same numbers are available to screen readers as a table.
*/

const W = 720;
const H = 420;
const M = { l: 58, r: 24, t: 20, b: 54 };

const niceMax = (v: number) => {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
};

export function ScoutingChart({ data }: { data: ScoutingDataset }) {
  const rows = data.rows.map((r) => ({
    team: String(r.team),
    x: Number(r[data.metricX.key]) || 0,
    y: Number(r[data.metricY.key]) || 0,
  }));
  const xMax = niceMax(Math.max(...rows.map((r) => r.x)));
  const yMax = niceMax(Math.max(...rows.map((r) => r.y)));
  const px = (v: number) => M.l + (v / xMax) * (W - M.l - M.r);
  const py = (v: number) => H - M.b - (v / yMax) * (H - M.t - M.b);
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <figure className={s.figure}>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-labelledby="scouting-caption">
        {ticks.map((t) => (
          <g key={`y${t}`}>
            <line x1={M.l} x2={W - M.r} y1={py(t * yMax)} y2={py(t * yMax)} className={s.grid} />
            <text x={M.l - 10} y={py(t * yMax)} className={s.tick} textAnchor="end" dominantBaseline="middle">
              {+(t * yMax).toFixed(2)}
            </text>
          </g>
        ))}
        {ticks.map((t) => (
          <text key={`x${t}`} x={px(t * xMax)} y={H - M.b + 20} className={s.tick} textAnchor="middle">
            {+(t * xMax).toFixed(2)}
          </text>
        ))}
        <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} className={s.axis} />
        <text x={(M.l + W - M.r) / 2} y={H - 8} className={s.axisLabel} textAnchor="middle">
          {data.metricX.label}
        </text>
        <text
          x={-(M.t + H - M.b) / 2}
          y={14}
          transform="rotate(-90)"
          className={s.axisLabel}
          textAnchor="middle"
        >
          {data.metricY.label}
        </text>
        {rows.map((r) => {
          const own = r.team.replace(/\D/g, '') === '5409';
          return (
            <g key={r.team} className={own ? s.own : s.point}>
              <circle cx={px(r.x)} cy={py(r.y)} r={own ? 6.5 : 4.5} />
              <text x={px(r.x) + 9} y={py(r.y) - 7} className={s.pointLabel}>
                {r.team}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption id="scouting-caption" className="t-small soft">
        {data.metricY.label} against {data.metricX.label}, {data.event}. One point per team; Team 5409 in red.
      </figcaption>
      <table className="visually-hidden">
        <caption>Scouting data, {data.event}</caption>
        <thead>
          <tr>
            <th scope="col">Team</th>
            <th scope="col">{data.metricX.label}</th>
            <th scope="col">{data.metricY.label}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.team}>
              <th scope="row">{r.team}</th>
              <td>{r.x}</td>
              <td>{r.y}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
