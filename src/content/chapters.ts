import type { Chapter } from './types';

/*
  The seven chapters of the homepage (the tour), in order of importance.
  `route` is the exhibition each chapter opens onto: one per chapter, see
  docs/interaction-architecture.md.

  This list is the single source of the order. Chapter numbers, the rail, the
  index, the header crumb, every exhibition's kicker and "Next in the tour"
  are all derived from it, so reordering here reorders the whole site. The
  homepage scenes themselves are composed in src/pages/home/scenes, and each
  chapter's entrance (cover, iris or wipe) is set in choreography.ts.
*/
type ChapterDef = Omit<Chapter, 'number'>;

const order: ChapterDef[] = [
  {
    id: 'identity',
    name: 'About',
    title: 'About',
    theme: 'paper',
    route: '/',
    routeLabel: 'Home',
  },
  {
    id: 'achievements',
    name: 'Achievements',
    title: 'Achievements & Extracurriculars',
    theme: 'archive',
    route: '/achievements',
    routeLabel: 'See all achievements',
  },
  {
    id: 'research',
    name: 'Research',
    title: 'Biomedical Research & Health Innovation',
    theme: 'clinic',
    route: '/research',
    routeLabel: 'See the research',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    title: 'Robotics & Engineering',
    theme: 'blueprint',
    route: '/robotics',
    routeLabel: 'See the robotics work',
  },
  {
    id: 'media',
    name: 'UGC & Digital Media',
    title: 'UGC & Digital Media',
    theme: 'screen',
    route: '/media',
    routeLabel: 'Watch the videos',
  },
  {
    id: 'expression',
    name: 'Art, Piano & Writing',
    title: 'Art, Piano & Writing',
    theme: 'umber',
    route: '/creative',
    routeLabel: 'See the art, piano and writing',
  },
  {
    id: 'contact',
    name: 'Contact',
    title: 'Contact',
    theme: 'paper',
    route: '/contact',
    routeLabel: 'Contact',
  },
];

export const chapters: Chapter[] = order.map((c, i) => ({ ...c, number: String(i + 1).padStart(2, '0') }));

export const chapterById = (id: Chapter['id']) => chapters.find((c) => c.id === id)!;

/** The chapter whose exhibition lives at this path, if any. */
export const chapterAt = (pathname: string) => chapters.find((c) => c.route !== '/' && pathname.startsWith(c.route));

/** "/ 07" in the chapter counter */
export const chapterCount = String(chapters.length).padStart(2, '0');
