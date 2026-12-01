'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';
import { metrics } from '@/lib/data';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach(node => {
        const value = Number(node.dataset.count);
        const counter = { amount: 0 };
        gsap.to(counter, { amount: value, duration: 1.3, scrollTrigger: { trigger: node, once: true }, onUpdate: () => { node.textContent = String(Math.round(counter.amount)); } });
      });
    });
    return () => match.revert();
  }, { scope: ref });
  return <section id="about" ref={ref} className="section about">
    <div className="wrap about-grid">
      <div className="about-copy"><div data-reveal>
        <h2>Still frames.<br />Moving pictures.</h2>
        <p>I’m Ajay Kumar, a graphic designer and video editor. My work spans editorial design, campaign artwork and short-form video.</p>
        <p>I work across the frame and the timeline, from the first visual direction to the final export.</p>
        {metrics.some(metric => metric.value !== null) && <dl className="metrics">{metrics.filter(metric => metric.value !== null).map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd data-count={metric.value}>{metric.value}</dd></div>)}</dl>}
      </div></div>
      <div className="about-frame"><figure className="about-image" data-visual data-moment="picture-develops"><Image src="/media/portrait.webp" fill alt="Illustrative editing workspace with a silhouetted figure" sizes="(max-width: 760px) 100vw, 45vw" /></figure></div>
    </div>
  </section>;
}
