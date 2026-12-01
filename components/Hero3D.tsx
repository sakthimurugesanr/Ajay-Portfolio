'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';

export default function Hero3D() {
  const hero = useRef<HTMLElement>(null);
  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-letter', { yPercent: 110, duration: .9, stagger: .035, ease: 'power4.out', delay: .6 });
    });
    return () => match.revert();
  }, { scope: hero });

  return <section id="top" className="hero" ref={hero} data-enter>
    <div className="hero-art" data-visual aria-hidden="true">
      <Image src="/media/hero.webp" alt="" fill priority sizes="100vw" className="hero-poster" />
    </div>
    <div className="wrap hero-inner">
      <div className="hero-top mono"><span><i /> Independent portfolio</span><span>Design / Motion</span></div>
      <div className="hero-main">
        <figure className="hero-portrait">
          <Image src="/media/ajay-kumar.png" alt="Portrait of Ajay Kumar" width={425} height={502} priority />
        </figure>
        <h1 className="hero-title" aria-label="Ajay Kumar">{['AJAY', 'KUMAR'].map(word => <span className="hero-word" aria-hidden="true" key={word}>{[...word].map((letter, index) => <span className="hero-letter" key={index}>{letter}</span>)}</span>)}</h1>
      </div>
      <div className="hero-bottom">
        <p>Graphic Designer <span>&</span><br />Video Editor</p>
        <a href="#showreel" className="reel-link mono" data-cursor="PLAY"><span className="play-disc" aria-hidden="true">▶</span> Watch showreel</a>
        <a href="#work" className="hero-next mono"><span aria-hidden="true">↓</span> Scroll to work</a>
      </div>
    </div>
  </section>;
}
