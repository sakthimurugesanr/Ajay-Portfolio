const collaboration = [
  {
    title: 'A direction we can agree on',
    copy: 'I share references and early concepts so we can agree on the visual direction before production starts.',
  },
  {
    title: 'Feedback with a purpose',
    copy: 'At each review, I explain the choices behind the work and flag the decisions that need your input.',
  },
  {
    title: 'Files ready to use',
    copy: 'You receive the agreed formats for each channel, along with any source files included in the brief.',
  },
];

export default function Testimonials() {
  return <section id="testimonials" className="section collaboration" aria-labelledby="collaboration-title">
    <div className="wrap">
      <div className="section-heading"><h2 id="collaboration-title">Working together</h2></div>
      <ul className="collaboration-grid">
        {collaboration.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
      </ul>
    </div>
  </section>;
}
