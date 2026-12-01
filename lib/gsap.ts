'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);
}

export { gsap, ScrollTrigger, MotionPathPlugin, useGSAP };

/** Frame delta relative to 60fps, so loops run at the same speed on 60/120Hz screens. */
export const dr = () => {
  const r = gsap.ticker.deltaRatio(60);
  return Number.isFinite(r) && r > 0 ? Math.min(r, 3) : 1;
};
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
export const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 900;
