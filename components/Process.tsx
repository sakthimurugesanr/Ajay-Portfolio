'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';
import { processSteps } from '@/lib/data';

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.process-line path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.process-list', start: 'top 85%', end: 'bottom 65%', scrub: .35 } });
    });
    return () => match.revert();
  }, { scope: ref });
  return <section id="process" className="section process" ref={ref}>
    <div className="wrap process-grid"><div className="process-head"><h2>From brief<br /><em>to export.</em></h2></div>
      <ol className="process-list"><svg className="process-line" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1 0V100" pathLength="1" /></svg>
        {processSteps.map(([name, copy], index) => <li key={name}><span className="mono">0{index + 1}</span><div><h3>{name}</h3><p>{copy}</p></div></li>)}
      </ol>
    </div>
  </section>;
}
