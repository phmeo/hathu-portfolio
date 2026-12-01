'use client';

import { gsap } from './gsap';

/** Slide-up word reveal for every `.reveal-words` heading inside `scope`. */
export function revealWords(scope: Element) {
  scope.querySelectorAll('.reveal-words').forEach((el) => {
    gsap.from(el.querySelectorAll('.w > span'), {
      yPercent: 110,
      rotate: 6,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
  scope.querySelectorAll('.eyebrow').forEach((el) => {
    gsap.from(el, { opacity: 0, x: -20, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
}
