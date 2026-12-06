/*
  Content model. Every piece of copy on the site lives in /src/content as typed
  data, so adding an award, a paper or a drawing never requires touching a
  component. See README → "Managing content".
*/

export type ThemeName = 'paper' | 'clinic' | 'archive' | 'blueprint' | 'screen' | 'umber';

export type ExternalLink = {
  label: string;
  href: string;
};

/** A media file under /public/media. `src: null` renders a designed placeholder. */
export type MediaAsset = {
  src: string | null;
  alt: string;
  width?: number;
  height?: number;
};

export type ChapterId =
  | 'identity'
  | 'research'
  | 'achievements'
  | 'robotics'
  | 'media'
  | 'expression'
  | 'contact';

export type Chapter = {
  id: ChapterId;
  number: string;
  /** Short name used in the rail and index */
  name: string;
  /** Full chapter title */
  title: string;
  theme: ThemeName;
  /** Dedicated page that expands this chapter */
  route: string;
  routeLabel: string;
};

export type Publication = {
  id: string;
  title: string;
  journal: string;
  journalShort: string;
  section: string;
  published: string; // ISO date
  url: string;
  summary: string;
  keywords: string[];
  outline: string[];
  apparatus: string; // tables, figures, references
  /** Glyph drawn on the generated cover */
  cover: 'comparison' | 'pathways';
  comparedSystems?: string[];
};

export type Talk = {
  id: string;
  youtubeId: string;
  title: string;
  event: string;
  channel: string;
  url: string;
  /** ISO date, if known */
  date: string | null;
};

export type NetworkNode = {
  id: string;
  label: string;
  sub: string;
  kind: 'origin' | 'build' | 'investigate' | 'speak';
  x: number;
  y: number;
  /** In-page anchor this node opens */
  target: string;
};

export type NetworkEdge = {
  from: string;
  to: string;
  relation: string;
};

export type Tool = {
  name: string;
  focus: string;
  description: string;
  href: string;
};

export type TimelineEvent = {
  date: string; // ISO (YYYY-MM or YYYY-MM-DD)
  label: string;
  detail?: string;
  kind: 'origin' | 'build' | 'investigate' | 'speak';
};

export type AchievementCategory =
  | 'scholarships'
  | 'mathematics'
  | 'computing'
  | 'robotics'
  | 'debate'
  | 'research'
  | 'leadership'
  | 'music'
  | 'community'
  | 'education';

export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  category: AchievementCategory;
  /** ISO year or year-month. For ongoing roles, the start. */
  date: string;
  /** For roles that span time */
  until?: string | 'present';
  summary: string;
  /** Longer narrative shown in the exhibition panel */
  narrative?: string;
  link?: ExternalLink;
  /** Team result rather than an individual award */
  team?: boolean;
  /** Shown on the homepage timeline */
  highlight?: boolean;
  /** Short label for the homepage timeline */
  short?: string;
  /** Issuer or name not independently verified online — see CONTENT-CHECKLIST */
  unverified?: boolean;
};

export type Reel = {
  id: string;
  shortcode: string;
  date: string;
  title: string | null;
  poster: MediaAsset;
};

export type PianoMoment = {
  id: string;
  title: string;
  detail: string;
  date: string;
  /** Position on the staff, 0 = bottom line … 8 = top line */
  pitch: number;
};

export type Recording = {
  id: string;
  title: string;
  composer: string | null;
  context: string | null;
  media: MediaAsset & { kind: 'audio' | 'video' };
};

export type Artwork = {
  id: string;
  title: string;
  year: string | null;
  medium: string | null;
  dimensions: string | null;
  note: string | null;
  image: MediaAsset;
};

export type WritingEntry = {
  slug: string;
  title: string;
  date: string | null;
  kind: string;
  standfirst: string;
  readingTime: string | null;
  /** Where the piece was first published */
  source?: ExternalLink;
  /** Full text, one string per paragraph. Leave empty to link out. */
  body: string[];
  placeholder?: boolean;
};
