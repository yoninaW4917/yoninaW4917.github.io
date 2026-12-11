import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { artworks } from '../../content/artwork';
import { pianoNote } from '../../content/piano';
import { collection } from '../../content/writing';
import { PageHero } from '../../components/ui/PageHero';
import { Section } from '../../components/ui/Section';
import { ExhibitionEnd } from '../../components/layout/ExhibitionEnd';
import { MotionScope } from '../../components/ui/MotionScope';
import { useSectionThemes } from '../../lib/useSectionThemes';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { Sketchbook } from './Sketchbook';
import { ListeningRoom } from './ListeningRoom';
import { BetweenMoments } from './BetweenMoments';
import s from './Creative.module.css';

/*
  06 — Drawing, Piano & Writing: the studio. Three rooms, each in its own
  atmosphere: a dark gallery wall for drawings, manuscript paper for the
  piano, plain paper for the essays. The header follows the room beneath it.
  (The reels moved to their own exhibition, /media.)
*/
const ROOMS = [
  { id: 'drawing', n: '01', label: 'The Sketchbook' },
  { id: 'piano', n: '02', label: 'The Listening Room' },
  { id: 'writing', n: '03', label: collection.title },
];

export default function CreativePage() {
  const ref = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  const navigate = useNavigate();
  useSectionThemes(ref, 'umber');
  useDocumentMeta('/creative');

  // Old links to the reels room (/creative#content) now open their exhibition.
  useLayoutEffect(() => {
    if (hash === '#content') navigate('/media', { replace: true });
  }, [hash, navigate]);

  return (
    <MotionScope>
      <main ref={ref} className={s.page}>
        <div data-theme="umber">
          <PageHero number="06" chapterId="expression" kicker="Drawing, Piano & Writing" title="Seen, heard, written.">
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
        </div>

        {artworks.length > 0 && (
          <Section
            id="drawing"
            index="01"
            label="Drawing"
            title="The Sketchbook"
            intro={<p>My own drawings: graphite in the sketchbook, and digital.</p>}
            theme="umber"
            className={s.room}
          >
            <Sketchbook />
          </Section>
        )}

        <Section
          id="piano"
          index="02"
          label="Piano"
          title="The Listening Room"
          theme="archive"
          intro={<p>{pianoNote}</p>}
          className={s.room}
        >
          <ListeningRoom />
        </Section>

        <div data-theme="paper">
          <Section
            id="writing"
            index="03"
            label="Writing"
            title={collection.title}
            intro={<p>Personal reflections, in my own words.</p>}
            className={s.room}
          >
            <BetweenMoments />
          </Section>

          <ExhibitionEnd chapter="expression" />
        </div>
      </main>
    </MotionScope>
  );
}
