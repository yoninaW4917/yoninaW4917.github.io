import { contributions, robotics, scoutingDataset, teamResults, titleBlock } from '../../content/robotics';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { Reveal } from '../../components/ui/Reveal';
import { ExhibitionEnd } from '../../components/layout/ExhibitionEnd';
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
        chapterId="robotics"
        title={robotics.headline}
        lede={<p>{robotics.lede}</p>}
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

      <Section id="record" index="01" label="Results & role" title="What the team achieved, and what I did">
        <div className={`${s.record} wrap`}>
          <div>
            <h3 className={`${s.colHead} t-label`}>Team results</h3>
            <ul role="list" className={s.results}>
              {teamResults.map((r, i) => (
                <Reveal as="li" key={r.id} delay={i * 90} className={s.result}>
                  <span className={s.resultTitle}>{r.title}</span>
                  <span className="t-label mute">{r.detail}</span>
                </Reveal>
              ))}
            </ul>
            <p className={`${s.colNote} t-small mute`}>
              Credited to the whole team: scouts, drive team, programmers, builders and mentors.
            </p>
            <a href={robotics.blueAlliance.href} target="_blank" rel="noreferrer" className="arrow-link">
              {robotics.blueAlliance.label}
              <span className="arrow" data-dir="up-right" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <div>
            <h3 className={`${s.colHead} t-label`}>My contributions</h3>
            <ul role="list" className={s.mine}>
              {contributions.map((c, i) => (
                <Reveal as="li" key={c.id} delay={i * 90} className={s.contribution}>
                  <span className={s.contributionRole}>
                    {c.role}
                    <span className="t-label mute">{c.period}</span>
                  </span>
                  <span className={s.contributionText}>{c.detail}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="documents"
        index="02"
        label="Documents"
        title="The scouting guide and the team handbook"
        intro={<p>Both are public on Chief Delphi, the FIRST forum, and open in Google Docs.</p>}
      >
        <Documents />
      </Section>

      <Section id="workflow" index="03" label="Scouting system" title="How scouting ran at each event">
        <Workflow />
      </Section>

      {scoutingDataset && (
        <Section id="data" index="04" label="Scouting data" title={`Scouting data from ${scoutingDataset.event}`}>
          <div className="wrap">
            <ScoutingChart data={scoutingDataset} />
          </div>
        </Section>
      )}

      <ExhibitionEnd chapter="robotics" />
      <CursorReadout />
    </main>
  );
}
