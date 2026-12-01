'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import { emit, hasFired } from '@/lib/signals';

const BOAT_PTS = '8,92 192,92 158,132 100,132 42,132 8,92';

/** "Folding the boat": a paper square morphs into the mascot, then the screen lifts with a wavy edge. */
export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(() => hasFired('done'));

  useGSAP(
    () => {
      if (gone) return;
      const reduce = prefersReduced();
      document.body.classList.add('is-loading');
      const countEl = ref.current!.querySelector('.num')!;
      const edge = ref.current!.querySelector('.edge')!;
      const counter = { v: 0 };
      const wave = { v: 0 };
      const tl = gsap.timeline();
      tl.to(counter, { v: 100, duration: reduce ? 0.2 : 2.1, ease: 'power2.inOut', onUpdate: () => { countEl.textContent = String(Math.round(counter.v)); } }, 0)
        .to('.paper', { rotation: 180, transformOrigin: '50% 50%', duration: 0.9, ease: 'power3.inOut' }, 0)
        .to('.paper', { rotation: 360, attr: { points: BOAT_PTS }, duration: 1, ease: 'expo.inOut' }, 0.8)
        .to('.paper-sail', { attr: { points: '100,8 100,88 46,88' }, duration: 0.8, ease: 'back.out(2)' }, 1.5)
        .to('.fold', { y: -10, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2)
        .to(wave, { v: 1, duration: 1.1, ease: 'power3.inOut', onUpdate: () => {
          edge.setAttribute('d', `M0,0 L1440,0 L1440,0 Q720,${Math.sin(wave.v * Math.PI) * 120} 0,0 Z`);
        } }, 2.6)
        .to(ref.current, { yPercent: -112, duration: 1.1, ease: 'power3.inOut' }, 2.6)
        .add(() => emit('reveal'), 2.9)
        .add(() => {
          document.body.classList.remove('is-loading');
          emit('done');
          setGone(true);
        }, 3.7);
    },
    { scope: ref },
  );

  if (gone) return null;
  return (
    <div id="loader" ref={ref} aria-hidden="true">
      <svg className="fold" viewBox="0 0 200 140">
        <polygon className="paper" points="40,10 160,10 160,130 100,130 40,130 40,70" fill="#FFB59A" stroke="#2B1E16" strokeWidth="3" strokeLinejoin="round" />
        <polygon className="paper-sail" points="100,70 100,70 100,70" fill="#FFD86B" stroke="#2B1E16" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <div className="cap">Folding a little paper boat for you…</div>
      <div className="count"><span className="num">0</span>%</div>
      <svg className="wave-edge" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path className="edge" d="M0,0 L1440,0 L1440,0 Q720,0 0,0 Z" fill="#FFFDF8" />
      </svg>
    </div>
  );
}
