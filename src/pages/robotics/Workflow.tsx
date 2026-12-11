import { workflow } from '../../content/robotics';
import s from './Workflow.module.css';

/*
  The scouting cycle as a drafted process line, every stage visible at once:
  a node on the line, its code, its name and what happened there. The red
  return path at the end is the cycle starting again at the next match.
*/
export function Workflow() {
  return (
    <div className="wrap">
      <ol className={s.stations} aria-label="Stages of the scouting cycle">
        {workflow.map((w) => (
          <li key={w.id} className={s.station}>
            <span className={s.node} aria-hidden="true" />
            <span className={`${s.code} t-label`}>{w.code}</span>
            <h3 className={s.name}>{w.name}</h3>
            <p className={s.detail}>{w.detail}</p>
          </li>
        ))}
      </ol>
      <p className={`${s.loop} t-label`}>
        <span aria-hidden="true">↺</span> Then the next match, from S2
      </p>
    </div>
  );
}
