'use client';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { Component, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { projects } from '@/lib/data';

type Project = (typeof projects)[number];
const categories = [...new Set(projects.map(item => item.kind))];
const ProjectRipple = dynamic(() => import('./ProjectRipple'), { ssr: false });
class RippleBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Work() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pointer = useRef({ x: .5, y: .5 });
  const [category, setCategory] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const reduced = useReducedMotion();
  const titleId = useId();
  useEffect(() => {
    if (project && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      dialog.current.querySelector('button')?.focus();
    }
  }, [project]);
  function updatePointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || reduced) return;
    const box = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: (event.clientX - box.left) / box.width, y: 1 - (event.clientY - box.top) / box.height };
  }
  const visibleProjects = category ? projects.filter(item => item.kind === category) : projects;
  return <section id="work" className="section work">
    <div className="wrap">
      <div className="section-heading"><h2>Selected work</h2><span className="section-aside mono">Concept projects</span></div>
      <div className="work-filters" role="group" aria-label="Project categories">
        {[null, ...categories].map(filter => <button key={filter ?? 'all'} type="button" aria-pressed={category === filter} onClick={() => { setCategory(filter); setHovered(null); }}>{filter ?? 'All work'}</button>)}
      </div>
      <div className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</div>
      <div className="work-bento" data-filtered={category !== null}>
          {visibleProjects.map(item => <article className="project" key={item.id}>
            <button type="button" className="project-card" onPointerEnter={event => { if (event.pointerType === 'mouse' && !reduced && !dialog.current?.open) setHovered(item.id); }} onPointerMove={updatePointer} onPointerLeave={() => setHovered(null)} data-cursor="VIEW" onClick={() => { setHovered(null); setProject(item); }} aria-haspopup="dialog" aria-label={`View ${item.title} case study`}>
              <motion.span className="project-visual" layoutId={reduced ? undefined : item.id}>
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 720px) 93vw, 58vw" />
                {hovered === item.id && !reduced && <motion.span className="project-ripple" aria-hidden="true"><RippleBoundary><ProjectRipple image={item.image} pointer={pointer} /></RippleBoundary></motion.span>}
                <span className="project-open" aria-hidden="true">↗</span>
              </motion.span>
              <span className="project-meta"><strong>{item.title}</strong><span className="mono">{item.kind}</span></span>
            </button>
          </article>)}
      </div>
    </div>
    <dialog ref={dialog} className="case-dialog" aria-labelledby={titleId} onClose={() => setProject(null)} data-lenis-prevent>
      {project && <motion.article initial={reduced ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .35 }}>
        <div className="case-bar"><span className="mono">Concept project / {project.kind}</span><button type="button" className="action" onClick={() => dialog.current?.close()}>Close case study <span aria-hidden="true">×</span></button></div>
        <motion.div className="case-image" layoutId={reduced ? undefined : project.id}><Image src={project.image} alt={project.alt} fill sizes="100vw" /></motion.div>
        <div className="case-copy"><h2 id={titleId}>{project.title}</h2><p>{project.description}</p></div>
      </motion.article>}
    </dialog>
  </section>;
}
