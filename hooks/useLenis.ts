'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap-register';
import { useReducedMotion } from './useReducedMotion';

export function useLenis() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ anchors: true, syncTouch: false });
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    const update = () => ScrollTrigger.update();
    lenis.on('scroll', update);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', update);
      lenis.destroy();
    };
  }, [reduced]);
}
