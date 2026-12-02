import { processSteps } from '@/lib/data';

export default function Process() {
  return <section id="process" className="section process" aria-labelledby="process-title">
    <div className="wrap process-grid">
      <div className="process-head">
        <h2 id="process-title">How I <span>work</span></h2>
        <p>I start with what the audience needs to understand, then shape the design or edit around that message.</p>
      </div>
      <ol className="process-list" role="list">
        {processSteps.map(([name, copy], index) => (
          <li key={name}>
            <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{name}</h3><p>{copy}</p></div>
          </li>
        ))}
      </ol>
    </div>
  </section>;
}
