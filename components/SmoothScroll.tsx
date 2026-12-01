'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/gsap';
import { setLenis, scrollToEl, scrollToY, isRouteScrollSuppressed } from '@/lib/scroll';
import { onSignal, hasFired } from '@/lib/signals';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (prefersReduced()) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (!hasFired('done')) lenis.stop();
    const off = onSignal('done', () => {
      lenis.start();
      ScrollTrigger.refresh();
    });
    return () => {
      off();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // On real route changes: jump to the hash target, or to the top.
  useEffect(() => {
    if (isRouteScrollSuppressed()) return;
    const jump = () => {
      const hash = window.location.hash;
      const el = hash ? document.querySelector(hash) : null;
      if (el) scrollToEl(el);
      else scrollToY(0);
    };
    // Jump once right away, then again after ScrollTrigger has measured the new page
    // (pin spacers change section offsets).
    const id = requestAnimationFrame(() => {
      jump();
      ScrollTrigger.refresh();
      jump();
    });
    const late = window.setTimeout(() => {
      if (window.location.hash) {
        ScrollTrigger.refresh();
        jump();
      }
    }, 350);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(late);
    };
  }, [pathname]);

  return null;
}
