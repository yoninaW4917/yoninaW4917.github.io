import { useSearchParams } from 'react-router';
import { achievements, categories, featuredIds } from '../../content/achievements';
import type { AchievementCategory } from '../../content/types';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { Reveal } from '../../components/ui/Reveal';
import { NextDoor } from '../../components/layout/NextDoor';
import { MotionScope } from '../../components/ui/MotionScope';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { formatSpan } from '../../lib/format';
import { Constellation } from './Constellation';
import { Register } from './Register';
import s from './AchievementsPage.module.css';

const featured = featuredIds.map((id) => achievements.find((a) => a.id === id)!).filter(Boolean);
const label = (id: AchievementCategory) => categories.find((c) => c.id === id)?.label ?? id;

export default function AchievementsPage() {
  usePageTheme('archive');
  useDocumentMeta('/achievements');

  // The filter lives in the URL (?category=computing), so a filtered view can be shared.
  const [params, setParams] = useSearchParams();
  const raw = params.get('category');
  const active = categories.some((c) => c.id === raw) ? (raw as AchievementCategory) : null;
  const items = active ? achievements.filter((a) => a.category === active) : achievements;

  const choose = (id: AchievementCategory | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set('category', id);
    else next.delete('category');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const counts = Object.fromEntries(categories.map((c) => [c.id, achievements.filter((a) => a.category === c.id).length]));

  return (
    <MotionScope>
      <main data-theme="archive" className={s.page}>
        <PageHero
          number="03"
          chapterId="achievements"
          kicker="Achievements & Beyond"
          title="Four years, kept as an archive."
          lede={
            <p>
              Scholarships, mathematics and computing awards, robotics and debate results, and the teams and programmes I
              started. Team results are marked as such and belong to the whole team.
            </p>
          }
          meta={[
            { k: 'Entries', v: achievements.length },
            { k: 'Span', v: '2022 – 2026' },
            { k: 'Categories', v: categories.length },
            { k: 'Team results', v: `${achievements.filter((a) => a.team).length}, credited to the team` },
          ]}
        />
  
        <Section id="featured" index="01" label="Featured" title="Four stories behind the entries.">
          <div className="wrap">
            <ol className={s.featured}>
              {featured.map((a, i) => (
                <Reveal as="li" key={a.id} delay={(i % 2) * 90} className={s.story}>
                  <span className={s.storyNum}>{String(i + 1).padStart(2, '0')}</span>
                  <p className="t-label soft">
                    {label(a.category)} · {formatSpan(a.date, a.until)}
                  </p>
                  <h3 className={s.storyTitle}>{a.title}</h3>
                  <p className={s.storyText}>{a.narrative ?? a.summary}</p>
                  {a.link && (
                    <a href={a.link.href} target="_blank" rel="noreferrer" className="arrow-link">
                      {a.link.label}
                      <span className="arrow" data-dir="up-right" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  )}
                </Reveal>
              ))}
            </ol>
          </div>
        </Section>
  
        <Section
          id="archive"
          index="02"
          label="The archive"
          title="Everything, by year and by kind."
          intro={<p>Filter by category, then read the chart left to right or the register top to bottom.</p>}
        >
          <div className="wrap">
            <div className={s.filters} role="group" aria-label="Filter by category">
              <button type="button" className={s.filter} aria-pressed={!active} onClick={() => choose(null)}>
                All <span className={s.count}>{achievements.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={s.filter}
                  aria-pressed={active === c.id}
                  onClick={() => choose(active === c.id ? null : c.id)}
                >
                  {c.label} <span className={s.count}>{counts[c.id]}</span>
                </button>
              ))}
            </div>
            <p className="visually-hidden" aria-live="polite">
              Showing {items.length} {items.length === 1 ? 'entry' : 'entries'}
              {active ? ` in ${label(active)}` : ''}.
            </p>
  
            <div className={s.chartWrap}>
              <Constellation key={active ?? 'all'} items={items} />
            </div>
  
            <h3 className={`${s.registerHead} t-label`}>
              Register <span className="mute">· {items.length} {items.length === 1 ? 'entry' : 'entries'}</span>
            </h3>
            <Register items={items} />
          </div>
        </Section>
  
        <NextDoor number="04" title="Robotics & Engineering" to="/robotics" />
      </main>
    </MotionScope>
  );
}
