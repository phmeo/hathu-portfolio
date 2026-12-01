'use client';

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';
import { Boat } from './SvgDefs';

type InkOptions = { label: ReactNode; x?: number; y?: number; midway: () => void | Promise<void> };
const InkContext = createContext<(o: InkOptions) => void>(() => {});
export const useInk = () => useContext(InkContext);

/** Three color layers bloom from the click point, show a label, then retract from the opposite corner. */
export function InkProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [label, setLabel] = useState<ReactNode>(null);

  const run = useCallback(({ label, x = innerWidth / 2, y = innerHeight / 2, midway }: InkOptions) => {
    if (prefersReduced()) {
      void midway();
      return;
    }
    if (busy.current) return;
    busy.current = true;
    setLabel(label);
    const root = ref.current!;
    const layers = [...root.querySelectorAll('i')];
    const lab = root.querySelector('.label')!;
    const at = `at ${x}px ${y}px`;
    const opp = `at ${innerWidth - x}px ${innerHeight - y}px`;
    root.style.pointerEvents = 'auto';
    const tl = gsap.timeline({ onComplete: () => { root.style.pointerEvents = 'none'; busy.current = false; } });
    tl.fromTo(layers, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(150% ${at})`, duration: 1, ease: 'expo.inOut', stagger: 0.1 })
      .fromTo(lab, { y: 40, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.65)
      .to(lab.querySelector('svg'), { rotate: 10, y: -8, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.9)
      .addPause(1.3, () => {
        Promise.resolve(midway()).then(() => tl.play());
      })
      .to(lab, { y: -30, opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.4)
      .to([...layers].reverse(), { clipPath: `circle(0% ${opp})`, duration: 0.9, ease: 'expo.inOut', stagger: 0.08 }, 1.5);
  }, []);

  return (
    <InkContext.Provider value={run}>
      {children}
      <div id="ink" ref={ref} aria-hidden="true">
        <i />
        <i />
        <i>
          <div className="label">
            <Boat />
            <span>{label}</span>
          </div>
        </i>
      </div>
    </InkContext.Provider>
  );
}
