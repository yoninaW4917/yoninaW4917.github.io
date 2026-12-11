import type { Achievement, AchievementCategory } from './types';

/*
  Achievements & Beyond: one archive for awards, scholarships, competitions,
  leadership and service.

  Sources: résumé (2026); the 2026 CFUW Oakville scholarship announcement; the
  Oakville Community Foundation's June 2026 recipient release. Entries marked
  `unverified` use the name Yonina supplied but could not be matched to an
  official listing online. They are tracked in CONTENT-CHECKLIST.md.

  To add an entry: copy an object, give it a unique id, and pick a category.
  `highlight: true` also places it on the homepage timeline (keep it to ~14).
*/

export const categories: { id: AchievementCategory; label: string }[] = [
  { id: 'scholarships', label: 'Scholarships' },
  { id: 'mathematics', label: 'Mathematics' },
  { id: 'computing', label: 'Computing' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'debate', label: 'Debate' },
  { id: 'research', label: 'Research' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'music', label: 'Music' },
  { id: 'community', label: 'Community' },
  { id: 'education', label: 'Education' },
];

export const achievements: Achievement[] = [
  /* ——— Scholarships (2026) ——————————————————————————————————————— */
  {
    id: 'uoft-deans-merit',
    title: 'Dean’s Merit Scholarship',
    issuer: 'University of Toronto',
    category: 'scholarships',
    date: '2026',
    summary: 'Entrance scholarship awarded on admission to Engineering Science.',
    highlight: true,
    short: 'U of T Dean’s Merit Scholarship',
    unverified: true,
  },
  {
    id: 'richard-garnett',
    title: 'Richard Garnett Engineering Scholarship',
    issuer: 'Canadian Federation of University Women (CFUW) Oakville',
    category: 'scholarships',
    date: '2026',
    summary: 'Engineering scholarship awarded by CFUW Oakville to a graduating Oakville student.',
    link: { label: 'CFUW Oakville announcement', href: 'https://cfuwoakville.ca/announcing-scholarship-winners-for-2026/' },
    highlight: true,
    short: 'Richard Garnett Engineering Scholarship',
  },
  {
    id: 'may-court',
    title: 'May Court Scholarship',
    issuer: 'The May Court Club of Oakville',
    category: 'scholarships',
    date: '2026',
    summary: 'Community scholarship for graduating students; recipients are selected partly through interviews rather than marks alone.',
  },
  {
    id: 'angela-bruce-iode',
    title: 'Angela Bruce IODE Bursary',
    issuer: 'IODE Angela Bruce Chapter, Oakville',
    category: 'scholarships',
    date: '2026',
    summary: 'Bursary for graduating Oakville students continuing to post-secondary education in Canada.',
  },
  {
    id: 'oakville-youth-education',
    title: 'Oakville Youth Education Award',
    issuer: 'Oakville Community Foundation',
    category: 'scholarships',
    date: '2026',
    summary: 'Recognises students for achievement beyond academics.',
  },
  {
    id: 'rotary-education',
    title: 'Rotary Education Award',
    issuer: 'Rotary, Oakville',
    category: 'scholarships',
    date: '2026',
    summary: 'Education award from Rotary for a graduating student.',
    unverified: true,
  },
  {
    id: 'oakville-optimist',
    title: 'Oakville Optimist Award',
    issuer: 'Optimist Club, Oakville',
    category: 'scholarships',
    date: '2026',
    summary: 'Award from the Oakville Optimist community for a graduating student.',
    unverified: true,
  },
  {
    id: 'entente-academic-spirit',
    title: 'Entente Academic Spirit Award',
    issuer: 'Awarding body to be confirmed',
    category: 'scholarships',
    date: '2026',
    summary: 'Awarded on graduation.',
    unverified: true,
  },

  /* ——— Computing ————————————————————————————————————————————————— */
  {
    id: 'ncwit-national-2026',
    title: 'NCWIT Aspirations in Computing — National Winner (Ontario)',
    issuer: 'National Center for Women & Information Technology',
    category: 'computing',
    date: '2026-03',
    summary: 'National-level recognition for aspirations and achievement in computing.',
    narrative:
      'NCWIT’s Aspirations in Computing programme recognises high-school students for their computing-related achievements and interests. I was an Ontario Affiliate Winner in 2025 and a National Winner in 2026.',
    highlight: true,
    short: 'NCWIT AiC · National Winner',
  },
  {
    id: 'ncwit-affiliate-2025',
    title: 'NCWIT Aspirations in Computing — Ontario Affiliate Winner',
    issuer: 'National Center for Women & Information Technology',
    category: 'computing',
    date: '2025-03',
    summary: 'Affiliate-level award for aspirations and achievement in computing.',
    highlight: true,
    short: 'NCWIT AiC · Ontario Affiliate Winner',
  },

  /* ——— Mathematics ——————————————————————————————————————————————— */
  {
    id: 'amc12-2023',
    title: 'AMC 12 — Top 1% Worldwide, AIME Qualifier',
    issuer: 'Mathematical Association of America',
    category: 'mathematics',
    date: '2023-11',
    summary: 'Scored in the top 1% worldwide and qualified for the American Invitational Mathematics Examination.',
    highlight: true,
    short: 'AMC 12 · Top 1%, AIME',
  },
  {
    id: 'amc10-2022',
    title: 'AMC 10 — Top 1% Worldwide, AIME Qualifier',
    issuer: 'Mathematical Association of America',
    category: 'mathematics',
    date: '2022-11',
    summary: 'Scored in the top 1% worldwide and qualified for the AIME.',
    highlight: true,
    short: 'AMC 10 · Top 1%, AIME',
  },
  {
    id: 'waterloo-2023',
    title: 'Waterloo Math Contests — All Distinction',
    issuer: 'CEMC, University of Waterloo',
    category: 'mathematics',
    date: '2023-01',
    summary: 'Distinction across Waterloo mathematics contests.',
  },

  /* ——— Robotics (team results credited to FRC 5409) ———————————————— */
  {
    id: 'frc-trap-2024',
    title: '2nd worldwide in trap notes scored',
    issuer: 'FIRST Robotics Competition · Team 5409',
    category: 'robotics',
    date: '2024',
    summary: 'Team ranking in the 2024 season. I programmed the scoring mechanisms that made it possible.',
    team: true,
    highlight: true,
    short: '2nd worldwide · trap notes (team)',
  },
  {
    id: 'frc-worlds',
    title: 'FIRST World Championship Qualifier, three seasons',
    issuer: 'FIRST Robotics Competition · Team 5409',
    category: 'robotics',
    date: '2023',
    until: '2025',
    summary: 'Team 5409 qualified for the FIRST World Championship in 2023, 2024 and 2025.',
    team: true,
    link: { label: 'Team 5409 on The Blue Alliance', href: 'https://www.thebluealliance.com/team/5409/history' },
  },
  {
    id: 'frc-ontario-finalist',
    title: 'Ontario Provincial Championship Division Finalist, twice',
    issuer: 'FIRST Robotics Competition · Team 5409',
    category: 'robotics',
    date: '2024',
    until: '2025',
    summary: 'Division finalist at the Ontario Provincial Championship in 2024 and 2025.',
    team: true,
  },
  {
    id: 'scouting-guide',
    title: 'Scouting & Strategy Guide, published to Chief Delphi',
    issuer: 'FRC Team 5409 · Chief Delphi',
    category: 'robotics',
    date: '2025-07',
    summary: 'A 37-page scouting SOP shared on the global FRC forum for other teams, especially rookie and small teams, to adapt.',
    link: { label: 'Read the thread', href: 'https://www.chiefdelphi.com/t/5409-charger-s-scouting-strategy-guide-2024-25/504731' },
    highlight: true,
    short: 'Scouting guide published',
  },

  /* ——— Debate ———————————————————————————————————————————————————— */
  {
    id: 'seed-canada-cup',
    title: 'SEED Canada Cup — Grand Champion',
    issuer: 'SEED Tournaments',
    category: 'debate',
    date: '2024-06',
    summary: 'Won the tournament outright.',
    link: { label: 'Tournament record', href: 'https://seedtournaments.calicotab.com/canadacup2024/participants/team/133969/' },
    highlight: true,
    short: 'SEED Canada Cup · Grand Champion',
  },
  {
    id: 'qso-2024',
    title: 'Queen’s Summer Open — Open Semi-Finalist',
    issuer: 'Queen’s Summer Open',
    category: 'debate',
    date: '2024-09',
    summary: 'Reached the open semi-finals.',
    link: { label: 'Tournament record', href: 'https://qso2024.calicotab.com/qso2024/participants/team/196438/' },
  },
  {
    id: 'counterfactual-2024',
    title: 'Counterfactual National High School Tournament — Breaking Adjudicator',
    issuer: 'Counterfactual National High School Tournament',
    category: 'debate',
    date: '2024-09',
    summary: 'Broke as an adjudicator through to the finals.',
  },
  {
    id: 'western-fall-2024',
    title: 'Western Fall National High School Tournament — Open Semi-Finalist',
    issuer: 'Western University',
    category: 'debate',
    date: '2024-11',
    summary: 'Reached the open semi-finals at a national tournament.',
    link: { label: 'Tournament record', href: 'https://westernhighschools.calicotab.com/westernfall2024/participants/team/206587/' },
  },

  /* ——— Research ——————————————————————————————————————————————————— */
  {
    id: 'nhsjs-paper-1',
    title: 'Published: Comparative Analysis of Public Health Care Systems',
    issuer: 'National High School Journal of Science',
    category: 'research',
    date: '2025-08',
    summary: 'Sole-authored comparative review of Canada, Brazil, China and Germany.',
    link: { label: 'Read on NHSJS', href: 'https://nhsjs.com/2025/comparative-analysis-of-public-health-care-systems-and-call-of-reform-in-canada/' },
    highlight: true,
    short: 'Paper I · NHSJS',
  },
  {
    id: 'nhsjs-paper-2',
    title: 'Published: Tech-Driven Reform in Canadian Healthcare',
    issuer: 'National High School Journal of Science',
    category: 'research',
    date: '2025-12',
    summary: 'Sole-authored review of AI and telemedicine in Canadian healthcare reform.',
    link: { label: 'Read on NHSJS', href: 'https://nhsjs.com/2025/tech-driven-reform-in-canadian-healthcare-present-impact-future-pathways-and-ethical-challenges/' },
    highlight: true,
    short: 'Paper II · NHSJS',
  },

  /* ——— Leadership ————————————————————————————————————————————————— */
  {
    id: 'debate-team-founder',
    title: 'Founder & Head Coach, Garth Webb Secondary School Debate Team',
    issuer: 'Garth Webb Secondary School',
    category: 'leadership',
    date: '2022',
    until: 'present',
    summary: 'Started the school’s first debate team and grew it to 96 members and 10 competitive delegations.',
    narrative:
      'The school had no debate team, so I started one. I designed a full lecture curriculum, taught weekly lessons, and ran workshops on argumentation, structure and delivery. The team grew to 96 members and sent 10 competitive delegations to regional and national tournaments. I also organised the inaugural Webb HST Tournament, hosting 40+ participants from across the GTA.',
    highlight: true,
    short: 'Founded the debate team',
  },
  {
    id: 'scouting-division',
    title: 'Founder, Scouting & Strategy Division, FRC 5409',
    issuer: 'FIRST Robotics Competition · Team 5409',
    category: 'leadership',
    date: '2022',
    until: '2026',
    summary: 'Founded the division, then recruited and trained a five-member team; doubled as Programming Co-Lead.',
    narrative:
      'Four years in a dual role: Scouting/Strategy Lead and Programming Co-Lead. I built the scouting division from nothing, recruited and trained five scouts, and designed the data-driven system the team used for match strategy and playoff alliance decisions.',
  },
  {
    id: 'tedx-organizer',
    title: 'Organiser & Speaker, TEDxGarth Webb School',
    issuer: 'TEDx',
    category: 'leadership',
    date: '2023',
    until: 'present',
    summary: 'Secured the official TEDx licence; organised two fully licensed events and spoke at them.',
  },
  {
    id: 'healthhubus-founder',
    title: 'Founder, HealthHubUs',
    issuer: 'HealthHubUs',
    category: 'leadership',
    date: '2023-07',
    until: 'present',
    summary: 'Founded a digital health platform with two LLM consultation tools; 500+ user sessions.',
    highlight: true,
    short: 'Founded HealthHubUs',
  },
  {
    id: 'polypass',
    title: 'Communications Lead, Polypass',
    issuer: 'Polypass, Oakville',
    category: 'leadership',
    date: '2025-02',
    until: 'present',
    summary: 'Communications and marketing strategy for an access-control and time-tracking startup: pitch decks, product briefs, digital content and outreach.',
    link: { label: 'Polypass on LinkedIn', href: 'https://www.linkedin.com/company/polypass/' },
  },

  /* ——— Music ————————————————————————————————————————————————————— */
  {
    id: 'rcm-10',
    title: 'RCM Piano Level 10 — First Class Honours',
    issuer: 'The Royal Conservatory of Music',
    category: 'music',
    date: '2025-08',
    summary: 'Completed Level 10 piano with First Class Honours.',
    highlight: true,
    short: 'RCM Level 10 · First Class Honours',
  },
  {
    id: 'music-lights-the-way',
    title: 'Music Lights The Way Piano Festival — Semi-Finalist',
    issuer: 'Music Lights The Way',
    category: 'music',
    date: '2023-02',
    summary: 'Semi-finalist in a juried piano festival.',
  },

  /* ——— Community ——————————————————————————————————————————————————— */
  {
    id: 'music-for-healing',
    title: 'Pianist, Music for Healing and Hope',
    issuer: 'Credit Valley Hospital, Mississauga',
    category: 'community',
    date: '2023',
    until: 'present',
    summary: 'Live therapeutic piano in the hospital’s main lobby: about five hours a week, 70+ hours a year.',
    narrative:
      'Most weeks I play for about five hours in the main lobby of Credit Valley Hospital as part of the Music for Healing and Hope programme, more than 70 hours a year. The programme directors recognised the music for its contribution to patient well-being and to a more therapeutic environment.',
  },
  {
    id: 'iile-ta',
    title: 'Teaching Assistant, IILE Program',
    issuer: 'Halton District School Board, Oakville',
    category: 'community',
    date: '2023',
    summary: 'Assisted in ESL Mandarin classes for elementary students: 40 hours with 30+ students.',
  },
  {
    id: 'uoft-engsci',
    title: 'Engineering Science, University of Toronto',
    issuer: 'University of Toronto',
    category: 'education',
    date: '2026',
    summary: 'Began the Engineering Science program.',
    highlight: true,
    short: 'Begins Engineering Science, U of T',
  },
];

/**
  The strongest distinctions, listed first on the Achievements page:
  competitive results, national recognition and scholarships.
*/
export const distinctionIds = [
  'ncwit-national-2026',
  'richard-garnett',
  'uoft-deans-merit',
  'amc12-2023',
  'amc10-2022',
  'seed-canada-cup',
  'rcm-10',
];

/** Things I founded or ran, with the longer account shown in full. */
export const featuredIds = ['debate-team-founder', 'scouting-division', 'tedx-organizer', 'music-for-healing'];

export const yearOf = (a: Achievement) => Number(a.date.slice(0, 4));

/** Sortable numeric position: year + month fraction. Year-only dates sit mid-year. */
export const timeOf = (iso: string) => {
  const [y, m] = iso.split('-').map(Number);
  return y + (m ? (m - 0.5) / 12 : 0.5);
};

export const byDate = (a: Achievement, b: Achievement) => timeOf(a.date) - timeOf(b.date);
