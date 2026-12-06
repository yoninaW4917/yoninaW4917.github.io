import type { PianoMoment, Recording } from './types';

/*
  Piano. Milestones from the résumé. Recordings are placeholders until audio
  or video files are added under /public/media/piano (see CONTENT-CHECKLIST).
*/

export const pianoIntro = {
  headline: 'Seventy hours a year in a hospital lobby.',
  body: [
    'Most weeks I play for about five hours in the main lobby of Credit Valley Hospital in Mississauga, as a pianist with the Music for Healing and Hope programme: more than seventy hours a year.',
    'Music in a hospital lobby is not a concert. People are arriving for appointments, waiting for news, walking someone to the door. The programme’s directors recognised the music for helping make that space more therapeutic for patients.',
  ],
};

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
    detail: 'Therapeutic piano, Credit Valley Hospital, 2023 –',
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

/*
  Recordings. Replace `src: null` with a path such as '/media/piano/nocturne.mp3'
  (audio) or '/media/piano/recital.mp4' (video), and fill in the details.
*/
export const recordings: Recording[] = [
  {
    id: 'recording-1',
    title: 'Recording I',
    composer: null,
    context: null,
    media: { kind: 'audio', src: null, alt: 'Piano recording' },
  },
  {
    id: 'recording-2',
    title: 'Recording II',
    composer: null,
    context: null,
    media: { kind: 'audio', src: null, alt: 'Piano recording' },
  },
  {
    id: 'recording-3',
    title: 'Performance',
    composer: null,
    context: null,
    media: { kind: 'video', src: null, alt: 'Piano performance video' },
  },
];
