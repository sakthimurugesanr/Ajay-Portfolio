'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState<number | null>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || sessionStorage.getItem('ajay-intro')) return;
    sessionStorage.setItem('ajay-intro', '1');
    let frame = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const value = Math.min(100, Math.round((now - start) / 8));
      setProgress(value);
      if (value < 100) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <AnimatePresence>{progress !== null && progress < 100 && (
    <motion.div className="preloader" aria-hidden="true" exit={{ y: '-100%' }} transition={{ duration: .55, ease: [.76, 0, .24, 1] }}>
      <div><span className="mono">AJAY KUMAR</span><b>{String(progress).padStart(2, '0')}%</b>
      <div className="load-track"><i style={{ width: `${progress}%` }} /></div></div>
    </motion.div>
  )}</AnimatePresence>;
}
