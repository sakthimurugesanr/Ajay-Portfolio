import { pastWork } from '@/lib/data';

export default function PastWork() {
  const categories = [...new Set(pastWork.map(entry => entry.category))];
  return <section id="past-work" className="section past-work">
    <div className="wrap archive-layout">
      <div className="archive-head"><h2>Past <em>work.</em></h2></div>
      <div className="archive-drawer">
        {categories.length ? categories.map(category => (
          <div className="archive-folder" key={category}>
            <h3>{category}</h3>
            {pastWork.filter(entry => entry.category === category).map(entry => (
              <article key={`${entry.title}-${entry.year ?? ''}`}>
                <h4>{entry.href ? <a href={entry.href}>{entry.title}</a> : entry.title}</h4>
                {entry.year && <p className="mono">{entry.year}</p>}
                <p>{entry.details}</p>
              </article>
            ))}
          </div>
        )) : <div className="archive-folder"><p>Past projects will be added here.</p><a href="#work">See concept work</a></div>}
      </div>
    </div>
  </section>;
}
