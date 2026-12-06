import type { WritingEntry } from './types';

/*
  Writing. Each entry gets a reading view at /creative/writing/<slug>.

  To add an essay:
    1. Put the text in src/content/essays/<slug>.md, paragraphs separated by
       a blank line. No front matter; the text is shown exactly as written.
    2. Add an entry below with the same slug. `excerpt` must be a line quoted
       verbatim from the text.

  Keep this file free of runtime imports: the build script reads it to create
  a static page for every essay.
*/

export const collection = {
  title: 'Between Moments',
};

export const writing: WritingEntry[] = [
  {
    slug: 'somewhere-between',
    title: 'Somewhere between.',
    // First shared as an Instagram story dated October 17 (no year shown, so the current year).
    date: '2026-10-17',
    kind: 'Reflection',
    description: 'An hour-long train ride between campus and home, and the strange freedom of being somewhere without really being anywhere.',
    excerpt: 'We are all going somewhere, though for the moment we have agreed to sit still.',
    motif: 'passing',
    collection: 'between-moments',
  },
  {
    slug: 'twenty-seconds',
    title: '20 Seconds',
    date: null,
    kind: 'Reflection',
    description: 'On the GO train schedule, missed departures, and how much importance we assign to particular moments.',
    excerpt: 'For once, I had more time than I knew what to do with.',
    motif: 'clock',
    collection: 'between-moments',
  },
  {
    slug: 'seventeen-months-of-waiting',
    title: 'Seventeen Months of Waiting',
    date: '2025-04-05',
    kind: 'Personal essay',
    description:
      'What my family’s experience taught me about Canadian healthcare: a wait that ran from the first scheduled tests in February 2023 to surgery in March 2024.',
    source: {
      label: 'First published on HealthHubUs',
      href: 'https://healthhubuscom.wixsite.com/healthhubus/post/seventeen-months-of-waiting-what-my-family-s-experience-taught-me-about-canadian-healthcare',
    },
    collection: 'archive',
  },
];
