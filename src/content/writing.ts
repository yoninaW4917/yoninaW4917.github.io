import type { WritingEntry } from './types';

/*
  Writing archive. Each entry gets a reading view at /creative/writing/<slug>.
  `body` holds the full text, one string per paragraph. When `body` is empty,
  the reading view shows the standfirst and links to where the piece was
  first published.

  Keep this file free of runtime imports: the build script reads it to create
  a static page for every essay.
*/

export const writing: WritingEntry[] = [
  {
    slug: 'seventeen-months-of-waiting',
    title: 'Seventeen Months of Waiting',
    date: '2025-04-05',
    kind: 'Personal essay',
    standfirst:
      'What my family’s experience taught me about Canadian healthcare: a wait that ran from the first scheduled tests in February 2023 to surgery in March 2024, and what might have shortened it.',
    readingTime: '7 min read',
    source: {
      label: 'First published on HealthHubUs',
      href: 'https://healthhubuscom.wixsite.com/healthhubus/post/seventeen-months-of-waiting-what-my-family-s-experience-taught-me-about-canadian-healthcare',
    },
    body: [],
  },
  {
    slug: 'reflection',
    title: 'A reflection',
    date: null,
    kind: 'Reflection',
    // Placeholder: replace the title, standfirst and body.
    standfirst: 'A personal reflection. The text is still to come.',
    readingTime: null,
    body: [],
    placeholder: true,
  },
  {
    slug: 'creative-piece',
    title: 'A short piece of fiction',
    date: null,
    kind: 'Creative writing',
    // Placeholder: replace the title, standfirst and body.
    standfirst: 'A short piece of creative writing. The text is still to come.',
    readingTime: null,
    body: [],
    placeholder: true,
  },
];
