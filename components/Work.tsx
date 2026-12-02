'use client';
import Image from 'next/image';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { colourPsychologySlides, projects } from '@/lib/data';
import ArtworkDetails from './ArtworkDetails';
import ArtworkDialog from './ArtworkDialog';

type Project = (typeof projects)[number];
const categories = [...new Set(projects.map(item => item.kind))];

function ColourPreview({ onOpen }: { onOpen: (slide: number) => void }) {
  const frame = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start 0.8', 'end 0.4'] });
  useMotionValueEvent(scrollYProgress, 'change', progress => {
    if (!reduced) {
      const next = Math.max(0, Math.min(colourPsychologySlides.length - 1, Math.floor(progress * colourPsychologySlides.length)));
      setIndex(next);
    }
  });
  const active = reduced ? 0 : index;

  return <button type="button" className="project-card" data-cursor="VIEW" onClick={() => onOpen(active)}
    aria-haspopup="dialog" aria-label="View Colour Psychology gallery">
    <span ref={frame} className="project-visual">
      {colourPsychologySlides.map((slide, slideIndex) => (
        <Image key={slide.src} src={slide.src} alt={active === slideIndex ? slide.alt : ''} fill
          sizes="(max-width: 479px) 90vw, (max-width: 900px) 46vw, 30vw" className="featured-slide" data-active={active === slideIndex} />
      ))}
      <span className="project-open" aria-hidden="true">↗</span>
    </span>
    <span className="project-meta"><strong>Colour Psychology</strong><span className="mono">Carousel design</span></span>
  </button>;
}

export default function Work() {
  const [category, setCategory] = useState<string | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const visibleProjects = category ? projects.filter(item => item.kind === category) : projects;
  const slide = project?.id === 'colour-psychology' ? colourPsychologySlides[slideIndex] : undefined;
  const activeImage = slide?.src ?? project?.image;
  return <section id="concept-work" className="section work">
    <div className="wrap">
      <div className="section-heading"><h2>Featured Projects</h2></div>
      <div className="work-bento">
          {visibleProjects.map(item => <article className="project" key={item.id}>
            {item.id === 'colour-psychology' ? <ColourPreview onOpen={index => { setSlideIndex(index); setProject(item); }} /> :
            <button type="button" className="project-card" data-cursor="VIEW" onClick={() => setProject(item)} aria-haspopup="dialog" aria-label={`View ${item.title} case study`}>
              <span className="project-visual">
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 479px) 90vw, (max-width: 900px) 46vw, 30vw" />
                <span className="project-open" aria-hidden="true">↗</span>
              </span>
              <span className="project-meta"><strong>{item.title}</strong><span className="mono">{item.kind}</span></span>
            </button>}
          </article>)}
      </div>
      <div className="work-filters" role="group" aria-label="Project categories">
        {[null, ...categories].map(filter => <button key={filter ?? 'all'} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter ?? 'All work'}</button>)}
      </div>
      <div className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</div>
    </div>
    <ArtworkDialog open={Boolean(project)} label={project?.title ?? ''} onClose={() => setProject(null)}>
      {project && activeImage && <>
        <div className="case-image">
          <Image src={activeImage} alt={slide?.alt ?? project.alt} fill sizes="(max-width: 650px) 93vw, 1100px" />
        </div>
        {slide && <div className="featured-thumbnails" role="group" aria-label="Colour Psychology slides">
          {colourPsychologySlides.map((item, index) => (
            <button key={item.src} type="button" onClick={() => setSlideIndex(index)} aria-pressed={index === slideIndex}>
              <Image src={item.src} alt="" width={80} height={100} />
              <span>{item.color}</span>
            </button>
          ))}
        </div>}
        <div className="case-copy"><h2>{project.title}</h2><p>{project.description}</p><p><strong>Brand</strong> THE FOKXX COMPANY</p><ArtworkDetails key={activeImage} src={activeImage} /></div>
      </>}
    </ArtworkDialog>
  </section>;
}
