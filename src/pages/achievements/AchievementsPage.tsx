import { useSearchParams } from 'react-router';
import { achievements, categories, distinctionIds, featuredIds } from '../../content/achievements';
import type { AchievementCategory } from '../../content/types';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { Reveal } from '../../components/ui/Reveal';
import { ExhibitionEnd } from '../../components/layout/ExhibitionEnd';
import { MotionScope } from '../../components/ui/MotionScope';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { formatDate, formatSpan } from '../../lib/format';
import { Constellation } from './Constellation';
import { Register } from './Register';
import s from './AchievementsPage.module.css';

const pick = (ids: string[]) => ids.map((id) => achievements.find((a) => a.id === id)).filter((a) => a !== undefined);
const distinctions = pick(distinctionIds);
const featured = pick(featuredIds);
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
          chapterId="achievements"
          title="Awards, scholarships and leadership"
          lede={<p>Everything from 2022 to 2026, with the strongest first. Team results are marked as team results.</p>}
        />

        <Section id="distinctions" index="01" label="Distinctions" title="Selected awards and scholarships">
          <div className="wrap">
            <ol role="list" className={s.distinctions}>
              {distinctions.map((a, i) => (
                <Reveal as="li" key={a.id} delay={(i % 3) * 60} className={s.distinction}>
                  <span className={`${s.distinctionDate} t-label`}>{formatDate(a.date, 'short')}</span>
                  <span className={s.distinctionTitle}>{a.title}</span>
                  <span className={`${s.distinctionIssuer} soft`}>
                    {a.issuer}
                    {a.link && (
                      <>
                        {' · '}
                        <a href={a.link.href} target="_blank" rel="noreferrer" className="link">
                          {a.link.label}
                        </a>
                      </>
                    )}
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="featured" index="02" label="Leadership & service" title="What I founded and ran">
          <div className="wrap">
            <ol className={s.featured}>
              {featured.map((a, i) => (
                <Reveal as="li" key={a.id} delay={(i % 2) * 90} className={s.story}>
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
          index="03"
          label="Archive"
          title="Every entry, by year and category"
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
              By year <span className="mute">· {items.length} {items.length === 1 ? 'entry' : 'entries'}</span>
            </h3>
            <Register items={items} />
          </div>
        </Section>
  
        <ExhibitionEnd chapter="achievements" />
      </main>
    </MotionScope>
  );
}
