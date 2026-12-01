'use client';

import { useEffect, useRef } from 'react';
import { gsap, dr, prefersReduced } from '@/lib/gsap';
import { getLenis } from '@/lib/scroll';
import { Rich } from '@/lib/text';
import { site } from '@/data/site';

const REPEAT = 4;

/** Two counter-running lines whose speed and skew follow scroll velocity. */
export default function Marquee() {
  const l1 = useRef<HTMLDivElement>(null);
  const l2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = prefersReduced();
    let x1 = 0, x2 = 0, skew = 0;
    const tick = () => {
      const a = l1.current, b = l2.current;
      if (!a || !b) return;
      const v = getLenis()?.velocity ?? 0;
      const speed = reduce ? 0 : 1 + Math.min(Math.abs(v) * 0.35, 14);
      const dir = v < 0 ? -1 : 1;
      const w1 = a.scrollWidth / REPEAT, w2 = b.scrollWidth / REPEAT;
      const k = dr();
      x1 -= speed * dir * k;
      x2 += speed * dir * k;
      if (x1 <= -w1) x1 += w1;
      if (x1 > 0) x1 -= w1;
      if (x2 >= 0) x2 -= w2;
      if (x2 < -w2) x2 += w2;
      skew += ((reduce ? 0 : gsap.utils.clamp(-12, 12, v * 0.6)) - skew) * 0.1;
      a.style.transform = `translate3d(${x1}px,0,0) skewX(${-skew}deg)`;
      b.style.transform = `translate3d(${x2}px,0,0) skewX(${skew}deg)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const line = (items: string[]) =>
    Array.from({ length: REPEAT }).flatMap((_, r) =>
      items.map((t, i) => (
        <span key={`${r}-${i}`}>
          <Rich text={t} />
          <svg viewBox="0 0 24 24"><use href="#leaf" style={{ color: '#FFB59A' }} /></svg>
        </span>
      )),
    );

  return (
    <section className="marquee" aria-hidden="true">
      <div className="line l1" ref={l1}>{line(site.marquee[0])}</div>
      <div className="line l2" ref={l2}>{line(site.marquee[1])}</div>
    </section>
  );
}
