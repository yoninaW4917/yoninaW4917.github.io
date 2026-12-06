import type { PianoMoment, Track } from './types';

/*
  The Listening Room.

  Recordings: put each file in /public/media/piano using the filename shown
  below, then set `src` to that path. A track with `src: null` is listed in
  the programme but has no player. Until at least one track has a file, the
  room says the recordings are forthcoming and shows no controls at all.

  Format: MP3, 192–256 kbps, mono or stereo; or AAC (.m4a). Only your own
  performances. Nothing downloads until a visitor presses play.
*/
export const tracks: Track[] = [
  {
    id: 'chopin-ballade-no-1',
    composer: 'Frédéric Chopin',
    title: 'Ballade No. 1 in G minor, Op. 23',
    src: null, // '/media/piano/chopin-ballade-no-1.mp3'
  },
  {
    id: 'rachmaninoff-prelude-c-sharp-minor',
    composer: 'Sergei Rachmaninoff',
    title: 'Prelude in C-sharp minor, Op. 3, No. 2',
    src: null, // '/media/piano/rachmaninoff-prelude-c-sharp-minor.mp3'
  },
  {
    id: 'debussy-clair-de-lune',
    composer: 'Claude Debussy',
    title: 'Clair de lune',
    from: 'Suite bergamasque',
    src: null, // '/media/piano/debussy-clair-de-lune.mp3'
  },
];

/* One fact, kept short; the milestones carry the rest. */
export const pianoNote =
  'About five hours most weeks at the piano in the main lobby of Credit Valley Hospital, with the Music for Healing and Hope programme: more than seventy hours a year.';

/* Milestones, drawn as notes on a staff. pitch: 0 = bottom line … 8 = top line. */
export const pianoMoments: PianoMoment[] = [
  {
    id: 'mltw',
    title: 'Music Lights The Way',
    detail: 'Piano festival semi-finalist',
    date: '2023-02',
    pitch: 3,
  },
  {
    id: 'cvh',
    title: 'Music for Healing and Hope',
    detail: 'Credit Valley Hospital, 2023 –',
    date: '2023',
    pitch: 5,
  },
  {
    id: 'rcm10',
    title: 'RCM Level 10',
    detail: 'First Class Honours',
    date: '2025-08',
    pitch: 7,
  },
];
