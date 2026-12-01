'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { clips } from '@/lib/data';
import { gsap, useGSAP } from '@/lib/gsap-register';

const format = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export default function Showreel() {
  const root = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const clip = clips[selected];

  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.reel-title-word', { yPercent: 108, stagger: .09, duration: .85, ease: 'power4.out',
        scrollTrigger: { trigger: '.reel-editorial', start: 'top 84%', once: true } });
    });
    return () => match.revert();
  }, { scope: root });
  async function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) { player.pause(); return; }
    try { await player.play(); setError(''); } catch { setError('Playback is unavailable. Choose another clip.'); }
  }
  async function fullscreen() {
    const player = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.fullscreenEnabled && screen.current?.requestFullscreen) await screen.current.requestFullscreen();
      else if (player?.webkitEnterFullscreen) player.webkitEnterFullscreen();
      else setError('Fullscreen is unavailable on this device.');
    } catch { setError('Fullscreen is unavailable on this device.'); }
  }
  return <section className="section showreel" id="showreel" ref={root}>
    <div className="wrap">
      <div className="section-heading reel-editorial">
        <div><h2 aria-label="Video editing"><span className="reel-title-line" aria-hidden="true"><span className="reel-title-word">Video</span></span><span className="reel-title-line" aria-hidden="true"><span className="reel-title-word">editing.</span></span></h2></div>
      </div>
      <div className="reel-light" aria-hidden="true" />
      <div ref={screen} className="player-stage"><div className="player">
        <div className="video-viewport">
          <video key={clip.src} ref={video} src={clip.src} poster={clip.image} muted={muted} playsInline preload="metadata"
            aria-label={clip.title} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
            onTimeUpdate={event => setTime(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
            onError={() => setError('This clip could not be loaded.')} />
          {!playing && <button type="button" className="video-play" onClick={togglePlayback} data-cursor="PLAY" aria-label={`Play ${clip.title}`}>▶</button>}
        </div>
        <div className="player-controls">
          <button type="button" onClick={togglePlayback} aria-label={playing ? 'Pause' : 'Play'}>{playing ? 'Ⅱ' : '▶'}</button>
          <span className="mono">{format(time)} / {format(duration)}</span>
          <label className="mono" htmlFor="reel-seek">Seek</label>
          <input type="range" id="reel-seek" min={0} max={duration || 1} step=".1" value={time} onChange={event => { if (video.current) { video.current.currentTime = Number(event.target.value); setTime(video.current.currentTime); } }} />
          <button type="button" className="mono" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? 'Muted' : 'Sound'}</button>
          <button type="button" onClick={fullscreen} aria-label="Toggle fullscreen">⛶</button>
        </div>
        {error && <p className="video-error" role="status">{error}</p>}
      </div></div>
      <div className="timeline" aria-label="Video clips">
        <span className="track-label mono">V1</span>
        {clips.map((item, index) => <button type="button" key={item.src} aria-pressed={selected === index}
          onClick={() => { if (index !== selected) { setSelected(index); setPlaying(false); setTime(0); setDuration(0); setError(''); } }}>
          <Image src={item.image} alt="" width={96} height={56} />
          <video src={item.src} muted playsInline loop preload="none" aria-hidden="true" onPointerEnter={event => { if (event.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) void event.currentTarget.play().catch(() => {}); }} onPointerLeave={event => event.currentTarget.pause()} />
          <span className="mono">{item.title}</span>
        </button>)}
        <div className="timeline-playhead" aria-hidden="true" style={{ '--clip': selected, '--time': duration ? time / duration : 0 } as React.CSSProperties} />
      </div>
    </div>
  </section>;
}
