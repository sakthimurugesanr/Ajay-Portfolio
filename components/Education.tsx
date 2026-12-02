import { education, experience } from '@/lib/data';

export default function Education() {
  return <section className="section education">
    <div className="wrap background-layout">
      <div id="experience">
        <h2>Experience</h2>
        <ul className="education-records">{experience.map(entry => (
          <li key={entry.company} className="education-card">
            <p className="mono">{entry.period}</p>
            <h3>{entry.role}</h3>
            <p>{entry.company}, Coimbatore</p>
            <p>{entry.description}</p>
          </li>
        ))}</ul>
      </div>
      <div id="education">
        <h2>Education</h2>
        <ul className="education-records">{education.map(entry => (
          <li key={entry.qualification} className="education-card">
            <p className="mono">{entry.period}</p>
            <h3>{entry.qualification}</h3>
            <p>{entry.institution}, Coimbatore</p>
          </li>
        ))}</ul>
      </div>
    </div>
  </section>;
}
