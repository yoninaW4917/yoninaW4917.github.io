import { useRef } from 'react';
import { artworks } from '../../content/artwork';
import { pianoNote } from '../../content/piano';
import { collection } from '../../content/writing';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { NextDoor } from '../../components/layout/NextDoor';
import { MotionScope } from '../../components/ui/MotionScope';
import { useSectionThemes } from '../../lib/useSectionThemes';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { ReelExhibit } from './ReelExhibit';
import { Sketchbook } from './Sketchbook';
import { ListeningRoom } from './ListeningRoom';
import { BetweenMoments } from './BetweenMoments';
import s from './Creative.module.css';

/*
  Creative & Digital Media: four rooms, each in its own atmosphere.
  Screen for the reels, a dark gallery wall for drawings, manuscript paper for
  the piano, plain paper for the essays. The header follows the room beneath it.
*/
const ROOMS = [
  { id: 'content', n: '01', label: 'Digital media' },
  { id: 'drawing', n: '02', label: 'The Sketchbook' },
  { id: 'piano', n: '03', label: 'The Listening Room' },
  { id: 'writing', n: '04', label: collection.title },
];

export default function CreativePage() {
  const ref = useRef<HTMLElement>(null);
  useSectionThemes(ref, 'screen');
  useDocumentMeta('/creative');

  return (
    <MotionScope>
      <main ref={ref} className={s.page}>
        <div data-theme="screen" className={s.screenRoom}>
          <PageHero number="05" chapterId="media" kicker="Creative & Digital Media" title="Seen, heard, written.">
            <nav aria-label="Rooms">
              <ul role="list" className={s.rooms}>
                {ROOMS.filter((r) => r.id !== 'drawing' || artworks.length > 0).map((r) => (
                  <li key={r.id}>
                    <a href={`#${r.id}`}>
                      <b>{r.n}</b>
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </PageHero>

          <Section id="content" index="01" label="Digital media" title="Stories in nine by sixteen.">
            <ReelExhibit />
          </Section>
        </div>

        {artworks.length > 0 && (
          <Section id="drawing" index="02" label="Drawing" title="The Sketchbook" theme="umber" className={s.room}>
            <Sketchbook />
          </Section>
        )}

        <Section
          id="piano"
          index="03"
          label="Piano"
          title="The Listening Room"
          theme="archive"
          intro={<p>{pianoNote}</p>}
          className={s.room}
        >
          <ListeningRoom />
        </Section>

        <div data-theme="paper">
          <Section id="writing" index="04" label="Writing" title={collection.title} className={s.room}>
            <BetweenMoments />
          </Section>

          <NextDoor number="07" title="Contact" to="/contact" />
        </div>
      </main>
    </MotionScope>
  );
}
