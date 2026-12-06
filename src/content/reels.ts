import type { Reel } from './types';

/*
  Digital content creation: Instagram @yoninawu.exe.
  Reel links and dates come from the public profile (read December 2026).
  Titles and posters are not retrievable automatically: add a still frame for
  each reel at /public/media/reels/<shortcode>.jpg (9:16, ~720×1280) and set
  `poster.src`, then give it a title. Engagement metrics are deliberately not
  shown until verified.

  Order = display order. Put your strongest or most personal reels first.
*/

export const contentPractice = {
  handle: '@yoninawu.exe',
  href: 'https://www.instagram.com/yoninawu.exe/',
  kind: 'User-generated content (UGC)',
  intro:
    'Short-form vertical video, made as user-generated content. It is a different kind of communication from a paper or a talk: a few seconds to make someone stop scrolling, and a frame that fits in one hand.',
  alsoTitle: 'Communications at Polypass',
  also:
    'The same instincts at work: as Communications Lead for Polypass, an access-control and time-tracking startup, I lead communications and marketing strategy and design pitch decks, product briefs and digital content for enterprise and small-business clients.',
};

const reel = (shortcode: string, date: string): Reel => ({
  id: shortcode,
  shortcode,
  date,
  title: null,
  poster: { src: null, alt: '' },
});

export const reels: Reel[] = [
  reel('DZlOia_P7UZ', '2026-06-14'),
  reel('DZWOpgNsIFD', '2026-06-08'),
  reel('DZBsMi8s2yv', '2026-05-31'),
  reel('DY_NlQ0s0yn', '2026-05-30'),
  reel('DYYX145MnaX', '2026-05-15'),
  reel('DYSyGdkPsde', '2026-05-13'),
  reel('DYDbMUpPybK', '2026-05-07'),
  reel('DX7oyZSv0LN', '2026-05-04'),
  reel('DXngOXYDOpq', '2026-04-26'),
  reel('DXeXdyIjlLe', '2026-04-23'),
  reel('DWZCiUljSRx', '2026-03-27'),
  reel('DVPo5lUjFCO', '2026-02-26'),
];

export const reelUrl = (shortcode: string) => `https://www.instagram.com/reel/${shortcode}/`;
export const reelEmbedUrl = (shortcode: string) => `https://www.instagram.com/reel/${shortcode}/embed/`;
