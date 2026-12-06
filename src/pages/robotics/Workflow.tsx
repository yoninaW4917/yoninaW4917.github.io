import { useRef, useState, type KeyboardEvent } from 'react';
import { workflow } from '../../content/robotics';
import s from './Workflow.module.css';

/*
  The scouting cycle as a drafted process line. Each station is a tab; the
  panel beneath explains that stage. Arrow keys move along the line, as in any
  tab list. The red return loop is the cycle restarting at the next match.
*/
export function Workflow() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = workflow[index]!;

  const move = (to: number) => {
    const n = (to + workflow.length) % workflow.length;
    setIndex(n);
    tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => move(index + 1),
      ArrowDown: () => move(index + 1),
      ArrowLeft: () => move(index - 1),
      ArrowUp: () => move(index - 1),
      Home: () => move(0),
      End: () => move(workflow.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className={`${s.workflow} wrap`}>
      <div className={s.line}>
        <span className={s.loop} aria-hidden="true">
          <span className={`${s.loopLabel} t-label`}>Next match</span>
        </span>
        <div role="tablist" aria-label="Stages of the scouting cycle" className={s.stations} onKeyDown={onKey}>
          {workflow.map((w, i) => (
            <button
              key={w.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${w.id}`}
              aria-selected={i === index}
              aria-controls="workflow-panel"
              tabIndex={i === index ? 0 : -1}
              className={s.station}
              data-done={i < index ? '' : undefined}
              onClick={() => setIndex(i)}
            >
              <span className={s.node} aria-hidden="true" />
              <span className={`${s.code} t-label`}>{w.code}</span>
              <span className={s.name}>{w.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="workflow-panel"
        role="tabpanel"
        aria-labelledby={`tab-${stage.id}`}
        className={s.panel}
        key={stage.id}
        tabIndex={0}
      >
        <span className={s.panelCode} aria-hidden="true">
          {stage.code}
        </span>
        <div className={s.panelBody}>
          <p className="t-label soft">
            Stage {index + 1} of {workflow.length}
          </p>
          <h3 className={s.panelTitle}>{stage.name}</h3>
          <p className={s.panelText}>{stage.detail}</p>
          <div className={s.panelNav}>
            <button type="button" className="arrow-link" onClick={() => setIndex((index - 1 + workflow.length) % workflow.length)}>
              <span className="arrow" data-dir="left" aria-hidden="true">
                ←
              </span>
              Previous
            </button>
            <button type="button" className="arrow-link" onClick={() => setIndex((index + 1) % workflow.length)}>
              Next stage
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
