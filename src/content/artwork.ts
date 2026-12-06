import type { Artwork } from './types';

/*
  The Sketchbook. Titles and dates are copied from what is written on each
  work; nothing is inferred. Graphite pieces are photographed in the
  sketchbook, on the desk, and are shown that way.

  To add a drawing: export two WebP files to /public/media/artwork
  (<id>.webp ≈1440px on the long side for photographs, native size for
  digital work, and <id>-sm.webp at 720px wide), strip location metadata,
  then add an entry. Order = order on the wall.
*/

const files = (id: string, width: number, height: number, alt: string) => ({
  image: { src: `/media/artwork/${id}.webp`, alt, width, height },
  thumb: `/media/artwork/${id}-sm.webp`,
});

export const artworks: Artwork[] = [
  {
    id: 'levi-ackerman',
    title: 'Levi Ackerman',
    date: '2025-06-21',
    medium: 'graphite',
    ...files(
      'levi-ackerman',
      1440,
      2560,
      'Graphite drawing in a spiral sketchbook on a wooden desk: a figure in a flowing cloak lunges forward with a blade in each hand. Titled “Levi Ackerman”, signed and dated, with a pencil resting beside it.',
    ),
  },
  {
    id: 'omi',
    title: 'Omi',
    date: '2026-10-23',
    medium: 'digital',
    ...files(
      'omi',
      1320,
      1714,
      'Digital line sketch of a character in a cap with a single red stripe, leaping sideways and aiming a pistol, one blue eye visible. Titled “Omi” and dated.',
    ),
  },
  {
    id: 'talia',
    title: 'Talia',
    date: '2026-10-23',
    medium: 'digital',
    ...files(
      'talia',
      1320,
      1934,
      'Digital sketch in black and red line of a seated character with one knee raised, a long braid falling behind and the lower face masked. Titled “Talia” and dated.',
    ),
  },
  {
    id: 'untitled-portrait',
    title: 'Untitled',
    date: null,
    medium: 'graphite',
    ...files(
      'untitled-portrait',
      1440,
      2560,
      'Graphite portrait in a spiral sketchbook on a wooden desk: a young man with a bandage across his forehead trailing loose behind him and a plaster on his cheek. Signed, with a pencil laid across the top of the page.',
    ),
  },
];

export const mediumLabel: Record<Artwork['medium'], string> = {
  graphite: 'Graphite, sketchbook',
  digital: 'Digital',
};
