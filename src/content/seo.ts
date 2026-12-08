/*
  Per-route metadata. Used at runtime for document titles and at build time by
  scripts/postbuild.ts, which writes a static HTML entry for every route so
  direct visits and refreshes on GitHub Pages return the right page and the
  right Open Graph preview.

  Keep this file free of runtime imports: the build script loads it directly.
*/

export const siteUrl = 'https://yoninaw4917.github.io';
export const siteName = 'Yonina Wu';

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
};

export const routeMeta: RouteMeta[] = [
  {
    path: '/',
    title: 'Yonina Wu — Engineering Science, University of Toronto',
    description:
      'Yonina Wu builds tools for decisions made with incomplete information: a health platform, a robotics scouting system, published research on Canadian healthcare, and a practice in piano, drawing and writing.',
  },
  {
    path: '/research',
    title: 'Health Research & Innovation — Yonina Wu',
    description:
      'HealthHubUs, two papers in the National High School Journal of Science, and two TEDx talks on healthcare reform: one question pursued by building, investigating and speaking.',
  },
  {
    path: '/achievements',
    title: 'Achievements & Beyond — Yonina Wu',
    description:
      'An archive of scholarships, mathematics and computing awards, robotics and debate results, and the teams and programmes Yonina Wu founded.',
  },
  {
    path: '/robotics',
    title: 'Robotics — FRC Team 5409 Chargers — Yonina Wu',
    description:
      'Scouting, strategy and programming for FIRST Robotics Competition Team 5409: the data system, the 37-page scouting guide, and the team handbook.',
  },
  {
    path: '/media',
    title: 'UGC & Digital Media — Yonina Wu',
    description:
      'Selected short-form video from Yonina Wu’s time as a User-Generated Content (UGC) creator.',
  },
  {
    path: '/creative',
    title: 'Drawing, Piano & Writing — Yonina Wu',
    description:
      'The Sketchbook, the Listening Room and Between Moments: Yonina Wu’s drawings, piano and personal essays.',
  },
  {
    path: '/contact',
    title: 'Contact — Yonina Wu',
    description: 'Write to Yonina Wu, or find her on LinkedIn and GitHub.',
  },
];

export const metaFor = (path: string): RouteMeta =>
  routeMeta.find((r) => r.path === path) ?? routeMeta[0];
