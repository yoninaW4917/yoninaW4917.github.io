import { chapterById, chapterCount } from './chapters';
/*
  Robotics — FIRST Robotics Competition Team 5409, the Chargers (Oakville, ON).
  Sources: résumé (2026); Chief Delphi threads 504731 and 506838 (read Dec 2026).
  Team results are credited to the team; individual contributions are stated
  as such. No competition statistics beyond those documented are shown.
*/

export const robotics = {
  team: 'FRC Team 5409',
  teamName: 'Chargers',
  location: 'Oakville, Ontario',
  roles: ['Scouting/Strategy Lead', 'Programming Co-Lead'],
  period: '2022 – 2026',
  periodNote: 'Four seasons, two roles',
  headline: 'FRC Team 5409 Chargers',
  /** Shown under the headline */
  lede: 'Scouting & strategy lead and programming co-lead for four seasons, 2022–2026. I founded the team’s scouting division, wrote its scouting and strategy guide, and programmed the robot’s scoring mechanisms.',
  /** Longer form, kept for reference */
  intro:
    'For four seasons I held two roles on FRC Team 5409: leading scouting and strategy, and co-leading programming. I founded the scouting division, designed how it collected and analysed match data, and wrote it all down so the next leads, and other teams, could pick it up.',
  blueAlliance: { label: 'Team 5409 on The Blue Alliance', href: 'https://www.thebluealliance.com/team/5409/history' },
};

/* Drawing title-block fields */
export const titleBlock = [
  { k: 'Project', v: 'Scouting & Strategy System' },
  { k: 'Team', v: 'FRC 5409 Chargers' },
  { k: 'Drawn by', v: 'Y. Wu' },
  { k: 'Role', v: 'Strategy Lead · Programming Co-Lead' },
  { k: 'Seasons', v: '2022 – 2026' },
  { k: 'Sheet', v: `${chapterById('robotics').number} / ${chapterCount}` },
];

/*
  The scouting workflow, stage by stage. Each stage describes what the system
  did, as documented in the résumé and the Chief Delphi discussion.
*/
export const workflow = [
  {
    id: 'train',
    code: 'S1',
    name: 'Recruit & train',
    detail: 'I founded the division, then recruited and trained a five-member student scouting team.',
  },
  {
    id: 'collect',
    code: 'S2',
    name: 'Collect',
    detail:
      'Scouts recorded every match in the team’s web-based scouting app: counts, alongside written notes on how each robot actually played.',
  },
  {
    id: 'flow',
    code: 'S3',
    name: 'Manage the flow',
    detail: 'At events I managed the flow of data from the scouts’ records to the people analysing them.',
  },
  {
    id: 'analyse',
    code: 'S4',
    name: 'Analyse live',
    detail: 'Analysis ran during the event, not after it.',
  },
  {
    id: 'strategy',
    code: 'S5',
    name: 'Match strategy',
    detail: 'The analysis informed the strategy for each match.',
  },
  {
    id: 'picklist',
    code: 'S6',
    name: 'Alliance selection',
    detail:
      'Before playoff alliance selection, the written notes were checked against the numbers, then discussed with the team.',
  },
  {
    id: 'document',
    code: 'S7',
    name: 'Document',
    detail:
      'I wrote the system into a guide so future leads had a starting point, and published it so rookie and small teams could build their own.',
  },
] as const;

/*
  What the team achieved together. Credited to FRC Team 5409; shown as team
  results everywhere on the site. Sources: résumé; The Blue Alliance.
*/
export const teamResults: { id: string; title: string; short: string; detail: string }[] = [
  {
    id: 'worlds',
    title: 'Qualified for the FIRST World Championship',
    short: 'FIRST World Championship qualifier',
    detail: '2023, 2024 and 2025',
  },
  {
    id: 'trap',
    title: '2nd worldwide in trap notes scored',
    short: '2nd worldwide, trap notes',
    detail: '2024 season',
  },
  {
    id: 'ontario',
    title: 'Ontario Provincial Championship division finalist',
    short: 'Ontario provincial division finalist',
    detail: '2024 and 2025',
  },
];

/*
  What I did myself, from the résumé and the Chief Delphi threads. Each line
  states the contribution; the documents are covered in full below.
*/
export const contributions = [
  {
    id: 'scouting',
    role: 'Founder and lead, Scouting & Strategy',
    period: '2022 – 2026',
    detail:
      'Started the team’s scouting division, recruited and trained five scouts, and designed the data system the team used for match strategy and playoff alliance selection.',
  },
  {
    id: 'programming',
    role: 'Programming co-lead',
    period: '2022 – 2026',
    detail:
      'Led subsystem planning and the technical ramp-up for new programmers. I programmed the scoring mechanisms behind the team’s 2024 trap result.',
  },
  {
    id: 'guide',
    role: 'Author, Scouting & Strategy Guide',
    period: '2025',
    detail: 'The team’s scouting procedure, published on Chief Delphi for other teams to adapt.',
  },
  {
    id: 'handbook',
    role: 'Co-author, 5409 Student Handbook',
    period: '2025',
    detail: 'Wrote the scouting, programming and future pathways sections of the handbook new members start with.',
  },
];

export type RoboticsDocument = {
  id: string;
  code: string;
  title: string;
  kind: string;
  pages: number;
  role: string;
  published: string;
  forum: { label: string; href: string };
  document: { label: string; href: string };
  views: string;
  viewsAsOf: string;
  summary: string;
  contents: string[];
  reception: string | null;
  /** Optional cover image under /public/media/scouting */
  cover: string | null;
  /** Optional PDF export under /public/media/scouting */
  pdf: string | null;
};

export const documents: RoboticsDocument[] = [
  {
    id: 'scouting-guide',
    code: 'DOC-5409-SS-01',
    title: 'Scouting & Strategy Guide (2024/25)',
    kind: 'Standard operating procedure',
    pages: 37,
    role: 'Author',
    published: '2025-07-28',
    forum: {
      label: 'Chief Delphi thread',
      href: 'https://www.chiefdelphi.com/t/5409-charger-s-scouting-strategy-guide-2024-25/504731',
    },
    document: {
      label: 'Open the guide (Google Docs)',
      href: 'https://docs.google.com/document/d/1T-_hNwIRfUfOqQpG8sbc9WUItlIk9ujVh0aU2iFWNRo/edit?usp=sharing',
    },
    views: '740+',
    viewsAsOf: 'December 2026',
    summary:
      'A living guide to running scouting and drive-team strategy, written so a future student lead could pick the system up and run it, and so other teams could build their own.',
    contents: ['Running a student-run scouting team', 'Drive-team strategy'],
    reception:
      'Readers asked how to package the scouting app for offline use, and how to settle disagreements between notes and numbers in picklist meetings.',
    cover: null,
    pdf: null,
  },
  {
    id: 'student-handbook',
    code: 'DOC-5409-HB-01',
    title: '5409 Student Handbook',
    kind: 'Team handbook',
    pages: 48,
    role: 'Co-author: scouting, programming and future pathways sections',
    published: '2025-10-03',
    forum: {
      label: 'Chief Delphi thread',
      href: 'https://www.chiefdelphi.com/t/team-5409-chargers-5409-full-student-handbook-release/506838',
    },
    document: {
      label: 'Open the handbook (Google Docs)',
      href: 'https://docs.google.com/document/d/1uG9o1pnjWEfdmJnQS--u_UFuKZS91HERAo1XRX7J4PM/edit?usp=sharing',
    },
    views: '440+',
    viewsAsOf: 'December 2026',
    summary:
      'A student-led handbook for incoming members, written over two summer breaks and revised with a mentor before the 2025 pre-season. The team uses it at the start of every season.',
    contents: [
      'What FRC is',
      'Team structure and subteams: programming, manufacturing, electrical',
      'Logistics and operations: tools, resources, tryouts',
      'Competition overview and etiquette',
      'Culture, values and approach to teamwork',
      'Future pathways',
    ],
    reception: 'A mentor from another team called it an awesome resource and asked how long it took to make.',
    cover: null,
    pdf: null,
  },
];

/*
  Authentic scouting data, if you choose to publish some. Leave null to hide the
  chart. Shape: one row per team, any numeric metrics you want plotted.
  See README → "Robotics data".
*/
export type ScoutingDataset = {
  event: string;
  metricX: { key: string; label: string };
  metricY: { key: string; label: string };
  rows: { team: string; [metric: string]: number | string }[];
};

export const scoutingDataset: ScoutingDataset | null = null;
