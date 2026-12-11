import type { Reel } from './types';

/*
  UGC & Digital Media: selected work from Yonina's time as a User-Generated
  Content (UGC) creator, published on Instagram as @yoninawu.exe.
  This is previous work, so the copy speaks in the past tense. The handle
  belongs here, in the UGC exhibition, and nowhere in the contact channels.

  Covers are stored locally in /public/media/reels/<shortcode>.webp
  (9:16, 640×1136). Add a reel here only once its cover file exists, so the
  exhibition never shows an empty frame.

  To feature a reel: add its cover, then add an entry below. The first three
  appear on the homepage; up to four appear in the exhibition.
*/

export const contentPractice = {
  /** The one line that says why these videos are on the site */
  summary: 'Short-form video from my time as a User-Generated Content (UGC) creator.',
  handle: '@yoninawu.exe',
  href: 'https://www.instagram.com/yoninawu.exe/',
  also: 'Communications Lead, Polypass: pitch decks, product briefs and digital content.',
};

/*
  Cumulative views across the whole account, from Instagram Insights.
  Leave `value` as null until you have the exact figure: while it is null the
  statistic is not shown anywhere. `asOf` is the date you read it (YYYY-MM).
  Do not enter the sum of the featured reels here.
*/
export const accountViews: { value: number | null; asOf: string | null } = {
  value: null,
  asOf: null,
};

export const reelUrl = (r: Pick<Reel, 'shortcode' | 'kind'>) =>
  `https://www.instagram.com/${r.kind === 'post' ? 'p' : 'reel'}/${r.shortcode}/`;

const cover = (shortcode: string, alt: string) => ({ src: `/media/reels/${shortcode}.webp`, alt, width: 640, height: 1136 });

export const featuredReels: Reel[] = [
  {
    id: 'DVPo5lUjFCO',
    shortcode: 'DVPo5lUjFCO',
    kind: 'post',
    date: '2026-02-26',
    caption: '“I’ll recognize it when i see it on the test”',
    cover: cover('DVPo5lUjFCO', 'Yonina at a desk with a laptop, pen to her lips, under the caption “I’ll recognize it when i see it on the test”.'),
  },
  {
    id: 'DWZCiUljSRx',
    shortcode: 'DWZCiUljSRx',
    kind: 'reel',
    date: '2026-03-27',
    caption: 'Healthcare majors',
    cover: cover('DWZCiUljSRx', 'Yonina pouring sparkling water from a green bottle into a glass, captioned “healthcare majors”.'),
  },
  {
    id: 'DYSyGdkPsde',
    shortcode: 'DYSyGdkPsde',
    kind: 'reel',
    date: '2026-05-13',
    caption: 'Cramming for finals: good, better, best',
    cover: cover('DYSyGdkPsde', 'Yonina pouring a can into a tumbler under the title “Cramming for finals edition: good, better, best”.'),
  },
  /*
    Fourth reel: your choice. Add its cover as /public/media/reels/<shortcode>.webp
    and an entry like the ones above.

    Optional, for any entry, and only with verified facts:
      context: { brand: '…', contribution: 'Concept, filming and editing', views: 12345, viewsAsOf: '2026-12' }
    The viewer shows only the fields that are set.
  */
];
