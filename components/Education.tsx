import { education } from '@/lib/data';

export default function Education() {
  return <section id="education" className="section education">
    <div className="wrap education-grid">
      <div><h2>Education</h2><p>Degrees, courses and certifications.</p></div>
      {education.length ? <ul className="education-records">{education.map(entry => (
        <li key={`${entry.qualification}-${entry.institution}-${entry.period}`} className="education-card">
          <p className="mono">{entry.period}</p><h3>{entry.qualification}</h3><p>{entry.institution}</p>
          {entry.details && <p>{entry.details}</p>}
        </li>
      ))}</ul> : <div className="education-card">
        <svg className="education-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 24 32 11l27 13-27 13L5 24Zm11 6v15c8 8 24 8 32 0V30m11-6v20"/><path d="M54 50h10"/></svg>
        <p>Education details will be added here.</p>
      </div>}
    </div>
  </section>;
}
