import { useEffect, useRef, useState } from 'react';
import { embedUrl, playbackOf, reelUrl } from '../../content/reels';
import type { Reel } from '../../content/types';
import s from './ReelMedia.module.css';

/*
  One reel, playable. Mounted only after a visitor presses play, so nothing
  is requested from Instagram before then, and unmounted when the viewer
  closes or moves on, so only one video can ever play at a time.

  - Own file: a native <video> with controls, started by that press.
  - Instagram embed: the official embed page in an iframe, sized from the
    height it reports, with the cover shown until it has loaded.
  - Neither: the cover, and a link that says where the video plays.
*/
export function ReelMedia({ r }: { r: Reel }) {
  const mode = playbackOf(r);
  if (mode === 'video') {
    return (
      <video
        className={s.video}
        src={r.video}
        poster={r.cover.src}
        controls
        playsInline
        autoPlay
        preload="metadata"
        aria-label={`Video: ${r.caption}`}
      />
    );
  }
  if (mode === 'embed') return <InstagramEmbed r={r} />;
  return (
    <div className={s.elsewhere}>
      <img src={r.cover.src} alt={r.cover.alt} width={r.cover.width} height={r.cover.height} className={s.poster} />
      <a href={reelUrl(r)} target="_blank" rel="noreferrer" className={`${s.out} arrow-link`}>
        Watch on Instagram
        <span className="arrow" data-dir="up-right" aria-hidden="true">
          ↗
        </span>
      </a>
    </div>
  );
}

function InstagramEmbed({ r }: { r: Reel }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  // The embed reports its own height; without it, CSS gives a close estimate.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://www.instagram.com' || e.source !== frame.current?.contentWindow) return;
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        const h = Number(data?.details?.height);
        if (data?.type === 'MEASURE' && h > 0) setHeight(Math.ceil(h));
      } catch {
        /* not a message from the embed */
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div className={s.embed} data-loaded={loaded ? '' : undefined}>
      <iframe
        ref={frame}
        src={embedUrl(r)}
        title={`Instagram video: ${r.caption}`}
        className={s.frame}
        style={height ? { height } : undefined}
        onLoad={() => setLoaded(true)}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
      {!loaded && <img src={r.cover.src} alt="" className={s.loading} aria-hidden="true" />}
    </div>
  );
}
