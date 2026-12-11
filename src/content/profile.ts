import type { ExternalLink } from './types';

/*
  Identity and contact details.
  Privacy: only the approved public email is listed here. The phone number and
  legal name from the résumé are intentionally excluded.
*/

export const profile = {
  name: 'Yonina Wu',
  firstName: 'Yonina',
  lastName: 'Wu',
  role: 'Engineering Science',
  institution: 'University of Toronto',
  location: 'Toronto, Ontario',
  hometown: 'Oakville, Ontario',

  /** Two plain sentences: what I study, and the work the site shows. */
  statement:
    'I study Engineering Science at the University of Toronto. I founded HealthHubUs, published two papers on Canadian healthcare, and led scouting and strategy for FRC Team 5409.',

  /** Grounded proof points, each traceable to the résumé or a public source. */
  credentials: [
    'NCWIT Aspirations in Computing National Winner, 2026',
    'Two papers in NHSJS, 2025',
    'Two TEDx talks',
    'AMC 12 top 1%, AIME qualifier',
    'RCM Level 10, First Class Honours',
  ],

  interests: ['Health technology', 'Applied AI', 'Robotics & strategy', 'Public policy', 'Music', 'Writing'],

  email: 'yonina0828@gmail.com',

  /*
    Résumé: drop a web-safe PDF (no phone number) at
    /public/resume/yonina-wu-resume.pdf and set `available: true`.
    Until then the site offers the résumé on request instead of a dead link.
  */
  resume: {
    available: false,
    href: '/resume/yonina-wu-resume.pdf',
  },

  links: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yoninaw' },
    github: { label: 'GitHub', href: 'https://github.com/yoninaW4917' },
  } satisfies Record<string, ExternalLink>,
} as const;

export const mailto = (subject?: string) =>
  `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

/** The résumé link resolves to the PDF when present, otherwise an email request. */
export const resumeLink = (): ExternalLink & { external: boolean } =>
  profile.resume.available
    ? { label: 'Résumé (PDF)', href: profile.resume.href, external: true }
    : { label: 'Résumé on request', href: mailto('Résumé request'), external: false };
