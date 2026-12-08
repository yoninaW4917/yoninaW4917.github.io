import { featuredReels } from '../../content/reels';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { MotionScope } from '../../components/ui/MotionScope';
import { NextDoor } from '../../components/layout/NextDoor';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { formatSpan } from '../../lib/format';
import { ReelExhibit } from './ReelExhibit';
import s from './MediaPage.module.css';

/*
  05 — UGC & Digital Media. Selected short-form work from Yonina's time as a
  User-Generated Content (UGC) creator, presented as a small portfolio rather
  than a feed. The account handle appears only here, as the place the work was
  published, never as a way to get in touch.
*/
const months = featuredReels.map((r) => r.date.slice(0, 7)).sort();
const span = months.length === 0 ? null : months[0] === months.at(-1) ? formatSpan(months[0]!) : formatSpan(months[0]!, months.at(-1));

export default function MediaPage() {
  usePageTheme('screen');
  useDocumentMeta('/media');

  return (
    <MotionScope>
      <main data-theme="screen" className={s.page}>
        <PageHero
          number="05"
          chapterId="media"
          kicker="UGC & Digital Media"
          title="Selected UGC work."
          lede={<p>Short-form video from my time as a User-Generated Content (UGC) creator.</p>}
          meta={[
            { k: 'Format', v: 'Short-form video, 9:16' },
            { k: 'Published on', v: 'Instagram' },
            ...(span ? [{ k: 'Selected work', v: span }] : []),
          ]}
        />

        <Section id="work" index="01" label="Selected work" title="Stories in nine by sixteen.">
          <ReelExhibit />
        </Section>

        <NextDoor number="06" title="Drawing, Piano & Writing" to="/creative" />
      </main>
    </MotionScope>
  );
}
