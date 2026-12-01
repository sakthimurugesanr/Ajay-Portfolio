'use client';
import { useMedia } from './useReducedMotion';

export function useIsTouch() {
  return useMedia('(hover: none), (pointer: coarse)');
}
