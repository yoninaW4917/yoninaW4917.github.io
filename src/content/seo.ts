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
      'Yonina Wu, Engineering Science at the University of Toronto: achievements and scholarships, the HealthHubUs health platform, two papers on Canadian healthcare, FRC Team 5409 scouting and strategy, UGC videos, drawings, piano and essays.',
  },
  {
    path: '/research',
    title: 'Biomedical Research & Health Innovation — Yonina Wu',
    description:
      'HealthHubUs, two papers in the National High School Journal of Science, and two TEDx talks on healthcare reform in Canada.',
  },
  {
    path: '/achievements',
    title: 'Achievements & Extracurriculars — Yonina Wu',
    description:
      'Scholarships, mathematics and computing awards, robotics and debate results, and the teams and programmes Yonina Wu founded, 2022–2026.',
  },
  {
    path: '/robotics',
    title: 'Robotics — FRC Team 5409 Chargers — Yonina Wu',
    description:
      'Scouting, strategy and programming for FIRST Robotics Competition Team 5409, a three-time World Championship qualifier: team results, the scouting guide and the team handbook.',
  },
  {
    path: '/media',
    title: 'UGC & Digital Media — Yonina Wu',
    description: 'Short-form videos Yonina Wu made as a User-Generated Content (UGC) creator, playable on the page.',
  },
  {
    path: '/creative',
    title: 'Art, Piano & Writing — Yonina Wu',
    description: 'Yonina Wu’s drawings, piano milestones and repertoire, and two personal essays to read in full.',
  },
  {
    path: '/contact',
    title: 'Contact — Yonina Wu',
    description: 'Write to Yonina Wu, or find her on LinkedIn and GitHub.',
  },
];

export const metaFor = (path: string): RouteMeta =>
  routeMeta.find((r) => r.path === path) ?? routeMeta[0];
