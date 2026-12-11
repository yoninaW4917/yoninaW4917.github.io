import { Link } from 'react-router';
import { healthHubUs, researchIntro, researchTimeline, speaking, tools } from '../../content/research';
import type { TimelineEvent } from '../../content/types';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { Reveal } from '../../components/ui/Reveal';
import { NextDoor } from '../../components/layout/NextDoor';
import { MotionScope } from '../../components/ui/MotionScope';
import { Datum } from '../../components/ui/Datum';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { formatDate } from '../../lib/format';
import { ResearchNetwork } from './ResearchNetwork';
import { PublicationShelf } from './PublicationShelf';
import { Talks } from './Talks';
import s from './ResearchPage.module.css';

const KIND: Record<TimelineEvent['kind'], string> = {
  origin: 'Origin',
  build: 'Build',
  investigate: 'Investigate',
  speak: 'Write & speak',
};

export default function ResearchPage() {
  usePageTheme('clinic');
  useDocumentMeta('/research');

  return (
    <MotionScope>
      <main data-theme="clinic" className={s.page}>
        <PageHero
          number="02"
          chapterId="research"
          kicker={researchIntro.kicker}
          title={researchIntro.headline}
          lede={<p>{researchIntro.motivation}</p>}
          meta={[
            { k: 'Build', v: 'HealthHubUs, 2023 –' },
            { k: 'Investigate', v: 'Two papers, NHSJS 2025' },
            { k: 'Speak', v: 'Two TEDx talks' },
            { k: 'Reach', v: '500+ sessions · 700+ views' },
          ]}
        />
  
        <Section
          id="map"
          index="00"
          label="The map"
          title="One question, followed three ways."
          intro={<p>Each piece of work below grew out of another. The lines say how.</p>}
        >
          <ResearchNetwork />
        </Section>
  
        <Section id="origin" index="01" label="Origin" title="How the question started.">
          <div className={`${s.originGrid} wrap`}>
            <ol className={s.timeline}>
              {researchTimeline.map((e, i) => (
                <Reveal as="li" key={e.date + e.label} delay={i * 60} className={s.event}>
                  <span className={s.eventDate}>{formatDate(e.date, 'short')}</span>
                  <span className={s.eventMark} data-kind={e.kind} aria-hidden="true" />
                  <span className={s.eventBody}>
                    <span className={`${s.eventKind} t-label`}>{KIND[e.kind]}</span>
                    <span className={s.eventLabel}>{e.label}</span>
                    {e.detail && <span className="soft">{e.detail}</span>}
                  </span>
                </Reveal>
              ))}
            </ol>
            <aside className={s.essay}>
              <p className="t-label mute">Read the essay</p>
              <p className={s.essayTitle}>Seventeen Months of Waiting</p>
              <p className="soft">The family story in full, and what might have shortened the wait.</p>
              <Link to="/creative/writing/seventeen-months-of-waiting" viewTransition className="arrow-link">
                Read it
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </aside>
          </div>
        </Section>
  
        <Section
          id="build"
          index="Act I"
          label="Build"
          title={healthHubUs.name}
          intro={
            <>
              <p>{healthHubUs.summary}</p>
              <p className={s.live}>
                <a href={healthHubUs.site.href} target="_blank" rel="noreferrer" className={`${s.liveLink} arrow-link`}>
                  <Datum size="0.55em" className={s.liveDot} />
                  {healthHubUs.site.label}
                  <span className="arrow" data-dir="up-right" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </p>
            </>
          }
        >
          <div className={`${s.build} wrap`}>
            <dl className={s.impact}>
              {healthHubUs.impact.map((m) => (
                <div key={m.label}>
                  <dt className={s.figure}>{m.value}</dt>
                  <dd className="t-label soft">{m.label}</dd>
                </div>
              ))}
              <div className={s.impactNote}>
                <dt className="t-label mute">Role · Period</dt>
                <dd>
                  {healthHubUs.role}
                  <br />
                  {healthHubUs.period}
                </dd>
              </div>
            </dl>
            <p className={`${s.note} soft`}>{healthHubUs.impactNote}</p>
  
            <div className={s.flowWrap}>
              <p className="t-label mute">How the guidance is shaped</p>
              <ol className={s.flow}>
                {healthHubUs.flow.map((f, i) => (
                  <Reveal as="li" key={f.step} delay={i * 90} className={s.step}>
                    <span className={s.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.stepName}>{f.step}</span>
                    <span className={`${s.stepDetail} soft`}>{f.detail}</span>
                  </Reveal>
                ))}
              </ol>
            </div>
  
            <div id="tools" className={s.tools}>
              <p className="t-label mute">Two consultation tools</p>
              <ul role="list" className={s.toolList}>
                {tools.map((t) => (
                  <li key={t.name} className={s.tool}>
                    <p className="t-label">
                      <span className={s.toolFocus}>{t.focus}</span>
                    </p>
                    <p className={s.toolName}>{t.name}</p>
                    <p className="soft">{t.description}</p>
                    <a href={t.href} target="_blank" rel="noreferrer" className="arrow-link">
                      Open in ChatGPT
                      <span className="arrow" data-dir="up-right" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={`${s.disclaimer} t-small mute`}>
                These tools give general information and point to the right kind of care. They are not a diagnosis.
              </p>
            </div>
  
            <div className={s.credits}>
              <p className="t-label mute">Credits</p>
              <dl>
                {healthHubUs.credits.map((c) => (
                  <div key={c.name}>
                    <dt>{c.name}</dt>
                    <dd className="soft">{c.role}</dd>
                  </div>
                ))}
              </dl>
              <a href={healthHubUs.archive.href} target="_blank" rel="noreferrer" className="arrow-link">
                {healthHubUs.archive.label}
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Section>
  
        <Section
          id="publications"
          index="Act II"
          label="Investigate"
          title="Two papers on how a public system could work better."
          intro={
            <p>
              Both are sole-authored reviews in the National High School Journal of Science. Open either one for a summary, its
              structure, and a citation.
            </p>
          }
        >
          <PublicationShelf />
        </Section>
  
        <Section
          id="talks"
          index="Act III"
          label="Speak"
          title="Making the case in public."
          intro={
            <>
              <p>{speaking.summary}</p>
              <p>{speaking.organizing}</p>
            </>
          }
        >
          <Talks />
        </Section>
  
        <NextDoor number="03" title="Achievements & Beyond" to="/achievements" />
      </main>
    </MotionScope>
  );
}
