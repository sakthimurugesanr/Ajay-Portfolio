'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

type Clip = { title: string; src: string; brand?: string; poster?: string };

export default function Showreel({ clips }: { clips: Clip[] }) {
  const [selectedSrc, setSelectedSrc] = useState(clips[0]?.src);
  const [failedSrc, setFailedSrc] = useState<string>();
  const player = useRef<HTMLDivElement>(null);
  const clip = clips.find(item => item.src === selectedSrc) ?? clips[0];
  if (!clip) return null;

  const groups = new Map<string, Clip[]>();
  for (const item of clips) {
    const brand = item.brand ?? 'Other reels';
    const group = groups.get(brand);
    if (group) group.push(item);
    else groups.set(brand, [item]);
  }

  function selectReel(src: string) {
    if (src !== clip.src) {
      setSelectedSrc(src);
      setFailedSrc(undefined);
    }
    if (window.matchMedia('(max-width: 760px)').matches) {
      player.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  return <section className="section showreel" id="showreel" aria-labelledby="reels-heading">
    <div className="wrap">
      <div className="section-heading"><h2 id="reels-heading">Edited Reels</h2></div>
      <div className="reel-layout">
        <div ref={player} className="reel-stage" id="reel-player">
          <div className="reel-screen">
            <video key={clip.src} src={clip.src} poster={clip.poster} controls playsInline preload="none"
              aria-label={clip.title} onError={() => setFailedSrc(clip.src)} />
          </div>
          <div className="reel-current" aria-live="polite">
            {clip.brand && <p className="mono">{clip.brand}</p>}
            <h3>{clip.title}</h3>
            {failedSrc === clip.src && <p role="status">This reel couldn’t play here. <a href={clip.src}>Open the video file</a>.</p>}
          </div>
        </div>
        <div className="reel-library" aria-labelledby="reel-library-heading">
          <h3 id="reel-library-heading">Browse reels</h3>
          <div className="reel-list" data-lenis-prevent>
            {[...groups].map(([brand, items]) => <section className="reel-group" key={brand}>
              <h4 className="mono">{brand}</h4>
              <ul>
                {items.map(item => <li key={item.src}>
                  <button type="button" aria-pressed={clip.src === item.src} aria-controls="reel-player"
                    onClick={() => selectReel(item.src)}>
                    {item.poster && <Image src={item.poster} alt="" width={40} height={60} />}
                    <span>{item.title}</span>
                    <span className="reel-list-icon" aria-hidden="true">▶</span>
                  </button>
                </li>)}
              </ul>
            </section>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
