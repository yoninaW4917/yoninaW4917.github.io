import { useRef } from 'react';
import { contentPractice } from '../../content/reels';
import { pianoIntro } from '../../content/piano';
import { artIntro, artworks } from '../../content/artwork';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { NextDoor } from '../../components/layout/NextDoor';
import { MotionScope } from '../../components/ui/MotionScope';
import { useSectionThemes } from '../../lib/useSectionThemes';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { ReelGallery } from './ReelGallery';
import { PianoRoom } from './PianoRoom';
import { Exhibition } from './Exhibition';
import { WritingList } from './WritingList';
import s from './Creative.module.css';

/*
  Creative & Digital Media: four rooms on one page, each in its own
  atmosphere. The header follows whichever room is under it.
*/
export default function CreativePage() {
  const ref = useRef<HTMLElement>(null);
  useSectionThemes(ref, 'screen');
  useDocumentMeta('/creative');
  const hasDrawings = artworks.some((a) => a.image.src);

  return (
    <MotionScope>
      <main ref={ref} className={s.page}>
        <div data-theme="screen" className={s.screenRoom}>
          <PageHero
            number="05"
            chapterId="media"
            kicker="Creative & Digital Media"
            title="The other half of the work."
            lede={
              <p>
                Short-form video, the piano, drawing and writing. Different instruments for the same habit: noticing what
                people need and making something that meets them there.
              </p>
            }
            meta={[
              { k: 'Content', v: `${contentPractice.handle} on Instagram` },
              { k: 'Piano', v: 'Credit Valley Hospital · RCM Level 10' },
              { k: 'Drawing', v: 'A small exhibition' },
              { k: 'Writing', v: 'Essays and reflections' },
            ]}
          />
  
          <Section
            id="content"
            index="01"
            label={`Digital content · ${contentPractice.kind}`}
            title="Stories in nine by sixteen."
            intro={
              <p>
                {contentPractice.intro}{' '}
                <a className="link" href={contentPractice.href} target="_blank" rel="noreferrer">
                  {contentPractice.handle}
                </a>
              </p>
            }
          >
            <div className="wrap">
              <ReelGallery />
              <aside className={s.also}>
                <p className="t-label mute">{contentPractice.alsoTitle}</p>
                <p>{contentPractice.also}</p>
              </aside>
            </div>
          </Section>
        </div>
  
        <Section
          id="piano"
          index="02"
          label="Piano"
          title={pianoIntro.headline}
          theme="umber"
          intro={
            <>
              {pianoIntro.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </>
          }
          className={s.room}
        >
          <PianoRoom />
        </Section>
  
        <div data-theme="paper">
          <Section
            id="drawing"
            index="03"
            label={artIntro.headline}
            title="A small exhibition."
            intro={
              <p>
                {hasDrawings
                  ? artIntro.body
                  : 'The drawings will hang here. Each marked frame shows where a work will go.'}
              </p>
            }
            className={s.room}
          >
            <Exhibition />
          </Section>
  
          <Section id="writing" index="04" label="Writing" title="Essays and reflections." className={s.room}>
            <WritingList />
          </Section>
  
          <NextDoor number="07" title="Contact" to="/contact" />
        </div>
      </main>
    </MotionScope>
  );
}
