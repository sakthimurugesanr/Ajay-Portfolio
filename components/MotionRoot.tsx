'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';
import { useLenis } from '@/hooks/useLenis';

export default function MotionRoot({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useLenis();
  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('main > section').forEach(section => {
        // A local progress value drives different visual layers without moving controls or layout.
        gsap.to(section, { '--section-progress': 1, ease: 'none', scrollTrigger: {
          trigger: section, start: section.id === 'top' ? 'top top' : 'top 85%', end: 'bottom 38%', scrub: .16,
        } });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(node => {
        gsap.from(node, { y: 24, clipPath: 'inset(0 0 14% 0)', duration: .7, ease: 'power3.out', clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: node, start: 'top 91%', once: true } });
      });
    });
    return () => match.revert();
  }, { scope: root });
  return <div ref={root}>{children}</div>;
}
