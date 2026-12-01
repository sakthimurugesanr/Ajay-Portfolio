'use client';
import { useRef, useState } from 'react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [step, setStep] = useState(0);
  const start = useRef<number | null>(null);
  if (!testimonials.length) return null;
  const active = ((step % testimonials.length) + testimonials.length) % testimonials.length;
  const angle = 360 / testimonials.length;
  return <section id="testimonials" className="section testimonials">
    <div className="wrap">
      <div className="section-heading notes-head"><h2>Client <em>notes.</em></h2><span className="section-aside mono">Sample testimonials</span></div>
      <div className="quote-view" onPointerDown={event => { start.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (start.current === null) return;
          const delta = event.clientX - start.current;
          if (Math.abs(delta) > 36) setStep(value => value + (delta < 0 ? 1 : -1));
          start.current = null;
        }}>
        <div className="quote-cylinder" style={{ '--rotation': `${step * -angle}deg` } as React.CSSProperties}>
          {testimonials.map(({ quote, name, role }, index) => <figure className="quote" key={quote} aria-hidden={index !== active} style={{ '--angle': `${index * angle}deg` } as React.CSSProperties}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>{quote}</blockquote><figcaption className="mono">{name ? `${name} / ` : ''}{role}</figcaption>
          </figure>)}
        </div>
      </div>
      <div className="quote-controls"><button className="action" type="button" aria-label="Previous testimonial" onClick={() => setStep(value => value - 1)}>←</button><span className="mono" aria-live="polite">{active + 1} / {testimonials.length}</span><button className="action" type="button" aria-label="Next testimonial" onClick={() => setStep(value => value + 1)}>→</button></div>
    </div>
  </section>;
}
