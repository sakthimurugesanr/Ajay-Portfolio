'use client';
import { useRef } from 'react';
import { ScrollTrigger, useGSAP } from '@/lib/gsap-register';

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: ({ progress }) => { if (bar.current) bar.current.style.scale = `${progress} 1`; },
    });
    return () => trigger.kill();
  });
  return <div className="scroll-progress" aria-hidden="true"><div ref={bar} /></div>;
}
