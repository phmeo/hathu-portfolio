'use client';

import { useEffect, useRef } from 'react';
import { gsap, useGSAP, dr, rand, prefersReduced } from '@/lib/gsap';
import { revealWords } from '@/lib/reveal';
import { SplitWords, Rich } from '@/lib/text';
import { site } from '@/data/site';

type Body = { el: HTMLElement; r: number; x: number; y: number; vx: number; vy: number; a: number; drag: boolean };

/** Round stickers with simple circle physics: gravity, collisions, drag & throw. */
export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const pitRef = useRef<HTMLDivElement>(null);

  useGSAP(() => revealWords(ref.current!), { scope: ref });

  useEffect(() => {
    const pit = pitRef.current!;
    const els = [...pit.querySelectorAll<HTMLElement>('.sticker')];
    const reduce = prefersReduced();
    let W = pit.clientWidth, H = pit.clientHeight, running = false;
    const base = gsap.utils.clamp(42, 78, W / 13);
    const bodies: Body[] = els.map((el) => {
      const r = base * rand(0.85, 1.2);
      el.style.width = el.style.height = r * 2 + 'px';
      el.style.fontSize = r * 0.3 + 'px';
      return { el, r, x: rand(r, W - r), y: -rand(40, 520) - r, vx: rand(-2, 2), vy: 0, a: rand(-0.5, 0.5), drag: false };
    });
    const render = (b: Body) => { b.el.style.transform = `translate3d(${b.x - b.r}px,${b.y - b.r}px,0) rotate(${b.a}rad)`; };
    if (reduce) bodies.forEach((b, i) => { b.x = b.r + ((i % 6) * (W - 2 * b.r)) / 5; b.y = H - b.r - Math.floor(i / 6) * b.r * 2; });
    bodies.forEach(render);

    const step = () => {
      if (!running) return;
      const k = dr();
      bodies.forEach((b) => {
        if (b.drag) return;
        b.vy += 0.55 * k; b.vx *= 0.995; b.vy *= 0.995;
        b.x += b.vx * k; b.y += b.vy * k;
        if (b.y + b.r > H) { b.y = H - b.r; b.vy *= -0.42; b.vx *= 0.9; if (Math.abs(b.vy) < 1) b.vy = 0; }
        if (b.x - b.r < 0) { b.x = b.r; b.vx *= -0.6; }
        if (b.x + b.r > W) { b.x = W - b.r; b.vx *= -0.6; }
        b.a += (b.vx * k) / b.r;
      });
      for (let it = 0; it < 3; it++) {
        for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
          const A = bodies[i], B = bodies[j];
          const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 0.01, min = A.r + B.r;
          if (d >= min) continue;
          const nx = dx / d, ny = dy / d, ov = min - d;
          const wa = A.drag ? 0 : B.drag ? 1 : 0.5, wb = 1 - wa;
          A.x -= nx * ov * wa; A.y -= ny * ov * wa; B.x += nx * ov * wb; B.y += ny * ov * wb;
          const rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
          if (rv < 0) {
            const imp = (-1.4 * rv) / 2;
            if (!A.drag) { A.vx -= imp * nx; A.vy -= imp * ny; }
            if (!B.drag) { B.vx += imp * nx; B.vy += imp * ny; }
          }
        }
      }
      bodies.forEach((b) => {
        if (!b.drag) { b.y = Math.min(b.y, H - b.r); b.x = gsap.utils.clamp(b.r, W - b.r, b.x); }
        render(b);
      });
    };
    gsap.ticker.add(step);
    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting && !reduce; }, { threshold: 0.15 });
    io.observe(pit);
    const resize = () => { const ow = W; W = pit.clientWidth; H = pit.clientHeight; bodies.forEach((b) => { b.x = (b.x / ow) * W; }); };
    addEventListener('resize', resize);

    const cleanups = els.map((el, i) => {
      const down = (e: PointerEvent) => {
        const b = bodies[i];
        b.drag = true;
        el.setPointerCapture(e.pointerId);
        const r = pit.getBoundingClientRect();
        let lx = e.clientX, ly = e.clientY;
        const offx = e.clientX - r.left - b.x, offy = e.clientY - r.top - b.y;
        gsap.to(el, { scale: 1.08, duration: 0.3 });
        const move = (ev: PointerEvent) => {
          b.x = ev.clientX - r.left - offx; b.y = ev.clientY - r.top - offy;
          b.vx = ev.clientX - lx; b.vy = ev.clientY - ly;
          lx = ev.clientX; ly = ev.clientY;
          b.a += b.vx * 0.01;
          if (reduce) render(b);
        };
        const up = () => {
          b.drag = false;
          gsap.to(el, { scale: 1, duration: 0.4, ease: 'back.out(3)' });
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      };
      el.addEventListener('pointerdown', down);
      return () => el.removeEventListener('pointerdown', down);
    });

    return () => {
      gsap.ticker.remove(step);
      io.disconnect();
      removeEventListener('resize', resize);
      cleanups.forEach((f) => f());
    };
  }, []);

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">Chapter 02 — Toolbox</span>
            <h2 className="h2 reveal-words" style={{ marginTop: 22 }}><SplitWords text="The *sticker* box" /></h2>
          </div>
          <p>Lorem ipsum dolor sit amet — go ahead, grab a sticker and toss it around.</p>
        </div>
        <div className="pit" ref={pitRef} data-cursor="drag">
          <span className="hint">↳ drag &amp; throw</span>
          {site.skills.map(([label, bg], i) => (
            <div className="sticker" key={i} style={{ background: bg }}>
              <span><Rich text={label} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
