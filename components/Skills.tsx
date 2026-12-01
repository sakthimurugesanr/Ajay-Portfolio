'use client';
import { useState } from 'react';
import Image from 'next/image';
import { skills } from '@/lib/data';

export default function Skills() {
  const [paused, setPaused] = useState(false);
  return <section id="skills" className="section skills">
    <div className="wrap">
      <div className="section-heading toolkit-head"><h2>The <em>toolkit.</em></h2><button type="button" className="action mono crawl-toggle" onClick={() => setPaused(value => !value)}>{paused ? 'Resume tool names' : 'Pause tool names'}</button></div>
      <ul className="skills-grid">{skills.map(([name, label, logo], index) => <li className="skill-card" key={name}>
        {index === 0 && <span className="tool-orbit" aria-hidden="true"><span className="tool-cube">
          <i /><i /><i /><i /><i /><i />
        </span></span>}
        <span className="tool-mark" aria-hidden="true">{logo ? <Image src={`/tools/${logo}.svg`} alt="" width={36} height={36} /> : 'DR'}</span><span><strong>{name}</strong><small>{label}</small></span>
      </li>)}</ul>
    </div>
    <div className="tool-crawl" aria-hidden="true" data-paused={paused}><div><span>{[...skills, ...skills].map(([name], i) => <span key={i}>{name}<i>✳</i></span>)}</span></div></div>
  </section>;
}
