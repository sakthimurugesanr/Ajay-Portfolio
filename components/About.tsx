'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';
import { metrics } from '@/lib/data';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const signature = useRef<HTMLParagraphElement>(null);
  const signatureLine = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      if (!signature.current || !signatureLine.current) return;
      gsap.timeline({ scrollTrigger: { trigger: signature.current, start: 'top 92%', once: true } })
        .from(signature.current, { autoAlpha: 0, y: 10, duration: .45, ease: 'power2.out' })
        .from(signatureLine.current, { scaleX: 0, duration: .4, ease: 'power2.out' }, '-=.16');
    });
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
        <h2>About me</h2>
        <p><mark className="about-highlight">I’m Ajay Kumar.V, a graphic designer and video editor.</mark> As a <strong className="about-freelancer">freelancer</strong>, I create branding, social media content, motion graphics, and clean video edits for digital platforms.</p>
        <p>I use Adobe Creative Suite to take projects from the first idea to the final export. I follow current design trends and pay close attention to detail, quality, and deadlines.</p>
        <p ref={signature} className="about-signature" aria-hidden="true">
          Ajay Kumar
          <span ref={signatureLine} className="about-signature-line" />
        </p>
        {metrics.some(metric => metric.value !== null) && <dl className="metrics">{metrics.filter(metric => metric.value !== null).map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd data-count={metric.value}>{metric.value}</dd></div>)}</dl>}
      </div></div>
      <div className="about-frame"><figure className="about-image" data-visual><Image src="/media/ajay-kumar-black-and-white.webp" fill alt="Black-and-white portrait of Ajay Kumar" sizes="(max-width: 650px) min(70vw, 280px), 340px" /></figure></div>
    </div>
  </section>;
}
