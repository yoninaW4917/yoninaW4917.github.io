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
  /** Instagram path segment: /p/ for posts, /reel/ for reels */
  kind: 'post' | 'reel';
  date: string;
  /** The on-screen caption, quoted as it appears on the cover */
  caption: string;
  cover: MediaAsset & { src: string };
  /**
   * How the video plays on the site, best first:
   * - `video`: your own export, /media/reels/<shortcode>.mp4. Plays in a
   *   native player on the site. Set it once the file is in public/media/reels.
   * - `embeds: true`: Instagram's official embed plays it in the page.
   * - otherwise the cover links to Instagram. Instagram plays reels that use
   *   licensed music only on Instagram, so their embeds cannot play here.
   */
  video?: string;
  embeds: boolean;
  /**
   * Optional, verified context shown in the viewer. Leave a field out rather
   * than guess: nothing here is displayed unless it is set.
   */
  context?: {
    /** Brand or campaign, only if the work was made for one */
    brand?: string;
    /** What you did: concept, filming, editing… */
    contribution?: string;
    /** Views on this piece, from Instagram Insights */
    views?: number;
    /** When the views were read, YYYY-MM */
    viewsAsOf?: string;
  };
};

export type PianoMoment = {
  id: string;
  title: string;
  detail: string;
  date: string;
  /** Position on the staff, 0 = bottom line … 8 = top line */
  pitch: number;
};

export type Track = {
  id: string;
  title: string;
  /** The larger work it belongs to, e.g. "Suite bergamasque" */
  from?: string;
  composer: string;
  /** Path under /public, e.g. /media/piano/debussy-clair-de-lune.mp3; null until recorded */
  src: string | null;
};

export type Artwork = {
  id: string;
  /** As written on the work. "Untitled" when the work carries no title. */
  title: string;
  /** Date written on the work (YYYY-MM-DD), or null if it carries none */
  date: string | null;
  medium: 'graphite' | 'digital';
  /** Full-size image for the viewer */
  image: MediaAsset & { src: string; width: number; height: number };
  /** Smaller file hung on the wall */
  thumb: string;
};

export type WritingEntry = {
  slug: string;
  title: string;
  date: string | null;
  kind: string;
  /** Used for search and share previews */
  description: string;
  /** A line quoted verbatim from the text, shown on the preview */
  excerpt?: string;
  /** Atmosphere drawn beside the preview */
  motif?: 'passing' | 'clock';
  /**
    Full text lives in src/content/essays/<slug>.md (paragraphs separated by
    a blank line). Pieces without a file link to where they were published.
  */
  source?: ExternalLink;
  /** Between Moments, or a piece shown in the archive beneath it */
  collection: 'between-moments' | 'archive';
};
