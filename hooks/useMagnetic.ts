'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-register';
import { useIsTouch } from './useIsTouch';
import { useReducedMotion } from './useReducedMotion';

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const disabled = useIsTouch();
  const reduced = useReducedMotion();
  useGSAP(() => {
    const node = ref.current;
    if (!node || disabled || reduced || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const x = gsap.quickTo(node, 'x', { duration: .35, ease: 'power3.out' });
    const y = gsap.quickTo(node, 'y', { duration: .35, ease: 'power3.out' });
    const move = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      x((event.clientX - rect.left - rect.width / 2) * .18);
      y((event.clientY - rect.top - rect.height / 2) * .18);
    };
    const reset = () => { x(0); y(0); };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', reset);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', reset);
      x.tween.kill();
      y.tween.kill();
      gsap.set(node, { clearProps: 'transform' });
    };
  }, { scope: ref, dependencies: [disabled, reduced], revertOnUpdate: true });
  return ref;
}
