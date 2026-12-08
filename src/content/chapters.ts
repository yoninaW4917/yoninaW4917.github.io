import type { Chapter } from './types';

/*
  The seven chapters of the homepage (the tour), in order. `route` is the
  exhibition each chapter opens onto: one per chapter, see
  docs/interaction-architecture.md. For the five exhibitions, `routeLabel`
  begins "Explore", so entering one reads the same everywhere. Reordering here
  reorders the rail and the index; the homepage scenes themselves are composed
  in src/pages/home/scenes.
*/
export const chapters: Chapter[] = [
  {
    id: 'identity',
    number: '01',
    name: 'Identity',
    title: 'Identity',
    theme: 'paper',
    route: '/',
    routeLabel: 'Home',
  },
  {
    id: 'research',
    number: '02',
    name: 'Research',
    title: 'Health Research & Innovation',
    theme: 'clinic',
    route: '/research',
    routeLabel: 'Explore the research',
  },
  {
    id: 'achievements',
    number: '03',
    name: 'Achievements',
    title: 'Achievements & Beyond',
    theme: 'archive',
    route: '/achievements',
    routeLabel: 'Explore every award',
  },
  {
    id: 'robotics',
    number: '04',
    name: 'Robotics',
    title: 'Robotics & Engineering',
    theme: 'blueprint',
    route: '/robotics',
    routeLabel: 'Explore the engineering',
  },
  {
    id: 'media',
    number: '05',
    name: 'Digital Media',
    title: 'UGC & Digital Media',
    theme: 'screen',
    route: '/media',
    routeLabel: 'Explore the UGC work',
  },
  {
    id: 'expression',
    number: '06',
    name: 'Expression',
    title: 'Drawing, Piano & Writing',
    theme: 'umber',
    route: '/creative',
    routeLabel: 'Explore the studio',
  },
  {
    id: 'contact',
    number: '07',
    name: 'Contact',
    title: 'Contact',
    theme: 'paper',
    route: '/contact',
    routeLabel: 'Contact',
  },
];

export const chapterById = (id: Chapter['id']) => chapters.find((c) => c.id === id)!;

/** Pages in the site index (the overlay menu and next-page doors). */
export const pages = [
  { path: '/', number: '01', label: 'Home' },
  { path: '/research', number: '02', label: 'Research & Innovation' },
  { path: '/achievements', number: '03', label: 'Achievements' },
  { path: '/robotics', number: '04', label: 'Robotics' },
  { path: '/media', number: '05', label: 'UGC & Digital Media' },
  { path: '/creative', number: '06', label: 'Drawing, Piano & Writing' },
  { path: '/contact', number: '07', label: 'Contact' },
] as const;
