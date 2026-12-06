import type { Artwork } from './types';

/*
  Drawing & visual art. Each plate is a placeholder until a real image is
  added: put the file in /public/media/artwork, set `image.src`, `width`,
  `height` and `alt`, and fill in title, year, medium and a short note.
  Large images: export ~2400px on the long edge as .webp or .jpg (≤ 600 KB).
*/

const plate = (n: number, title: string): Artwork => ({
  id: `plate-${n}`,
  title,
  year: null,
  medium: null,
  dimensions: null,
  note: null,
  image: { src: null, alt: '', width: 4, height: 5 },
});

export const artworks: Artwork[] = [plate(1, 'Plate I'), plate(2, 'Plate II'), plate(3, 'Plate III'), plate(4, 'Plate IV'), plate(5, 'Plate V')];

export const artIntro = {
  headline: 'Drawing',
  body: 'A small exhibition. Select a plate to view it full screen; use the arrow keys to move between works.',
};
