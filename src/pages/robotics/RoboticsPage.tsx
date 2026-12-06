import { programming, robotics, scoutingDataset, teamResults, titleBlock } from '../../content/robotics';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { Reveal } from '../../components/ui/Reveal';
import { NextDoor } from '../../components/layout/NextDoor';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { Workflow } from './Workflow';
import { Documents } from './Documents';
import { ScoutingChart } from './ScoutingChart';
import { CursorReadout } from './CursorReadout';
import s from './RoboticsPage.module.css';

export default function RoboticsPage() {
  usePageTheme('blueprint');
  useDocumentMeta('/robotics');

  return (
    <main data-theme="blueprint" className={s.page}>
      <div className={s.grid} aria-hidden="true" />
      <PageHero
        number="04"
        chapterId="robotics"
        kicker={`Robotics & Engineering · ${robotics.team}`}
        title={robotics.headline}
        lede={<p>{robotics.intro}</p>}
      >
        <dl className={s.titleBlock}>
          {titleBlock.map((row) => (
            <div key={row.k}>
              <dt>{row.k}</dt>
              <dd>{row.v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section
        id="workflow"
        index="01"
        label="The scouting cycle"
        title="From the stands to the alliance pick."
        intro={<p>Seven stages, repeated every match. Step through them below.</p>}
      >
        <Workflow />
      </Section>

      {scoutingDataset && (
        <Section id="data" index="01b" label="Scouting data" title={`What the data looked like at ${scoutingDataset.event}.`}>
          <div className="wrap">
            <ScoutingChart data={scoutingDataset} />
          </div>
        </Section>
      )}

      <Section id="programming" index="02" label="Programming" title={programming.headline}>
        <div className={`${s.programming} wrap`}>
          <Reveal className={s.bigFigure}>
            <span className={s.figureValue}>{programming.figure.value}</span>
            <span className={`${s.figureLabel} t-label`}>{programming.figure.label}</span>
          </Reveal>
          <p className={s.programmingText}>{programming.body}</p>
        </div>
      </Section>

      <Section
        id="documents"
        index="03"
        label="Documentation"
        title="Written down so the next lead could start from page one."
        intro={
          <p>
            Both documents are public on Chief Delphi, the FIRST community forum. View counts are the forum’s own, as of
            December 2026.
          </p>
        }
      >
        <Documents />
      </Section>

      <Section id="results" index="04" label="Team results" title="What the team did together.">
        <div className="wrap">
          <ul role="list" className={s.results}>
            {teamResults.map((r, i) => (
              <Reveal as="li" key={r.label} delay={i * 90} className={s.result}>
                <span className={s.resultValue}>{r.value}</span>
                <span className={s.resultLabel}>{r.label}</span>
                <span className="t-label mute">{r.detail}</span>
              </Reveal>
            ))}
          </ul>
          <div className={s.credit}>
            <p className="t-label mute">Acknowledgement</p>
            <p>
              These are team results. The scouting division was five trained scouts working every match, and the system
              only mattered because the drive team, programmers and mentors of FRC Team {robotics.team.replace(/\D/g, '')}{' '}
              {robotics.teamName} acted on it.
            </p>
            <a href={robotics.blueAlliance.href} target="_blank" rel="noreferrer" className="arrow-link">
              {robotics.blueAlliance.label}
              <span className="arrow" data-dir="up-right" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </Section>

      <NextDoor number="05" title="Creative & Digital Media" to="/creative" />
      <CursorReadout />
    </main>
  );
}
