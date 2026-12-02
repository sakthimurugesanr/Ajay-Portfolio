'use client';
import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const links = [['#about', 'About'], ['#experience', 'Experience'], ['#education', 'Education'], ['#work', 'Work'], ['#skills', 'Skills'], ['#showreel', 'Reels']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  return <header className="nav wrap">
    <a href="#top" className="wordmark" aria-label="Ajay Kumar home">AK<span>.</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([id, label]) => <a key={id} href={id}>{label}</a>)}</nav>
    <a className="nav-contact mono" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
    <button className="menu-toggle mono" type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu" onClick={() => { menu.current?.showModal(); setOpen(true); }}>Menu <span aria-hidden="true">+</span></button>
    <dialog id="site-menu" ref={menu} className="site-menu" aria-label="Site navigation" onClose={() => setOpen(false)} data-lenis-prevent>
      {open && <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <button className="menu-close mono" type="button" onClick={() => menu.current?.close()}>Close <span aria-hidden="true">×</span></button>
        <nav aria-label="Mobile navigation">{[...links, ['#contact', 'Contact']].map(([id, label]) => <a key={id} href={id} onClick={() => menu.current?.close()}>{label}</a>)}</nav>
      </motion.div>}
    </dialog>
  </header>;
}
