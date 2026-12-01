'use client';
import { useEffect, useRef } from 'react';
import { useIsTouch } from '@/hooks/useIsTouch';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();
  useEffect(() => {
    const cursor = ref.current;
    if (!cursor || touch || reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null;
      cursor.dataset.active = 'true';
      cursor.dataset.label = target?.dataset.cursor || '';
      cursor.style.translate = `${event.clientX}px ${event.clientY}px`;
    };
    const hide = () => { cursor.dataset.active = 'false'; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, [touch, reduced]);
  return <div ref={ref} aria-hidden="true" className="cursor" />;
}
