'use client';

import { useRef } from 'react';
import { gsap, useGSAP, dr, rand, prefersReduced, isMobile } from '@/lib/gsap';
import { onSignal } from '@/lib/signals';
import { site } from '@/data/site';

function Tagline({ text }: { text: string }) {
  // **bold** and *italic* only
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith('*') ? <em key={i}>{p.slice(1, -1)}</em> : p,
      )}
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = ref.current!;
      const reduce = prefersReduced();
      const chars = root.querySelectorAll<HTMLElement>('h1 .ch > span');

      // intro, triggered when the loader starts lifting
      const intro = gsap.timeline({ paused: true });
      intro
        .from(chars, { yPercent: 115, rotate: 12, duration: 1.3, ease: 'expo.out', stagger: 0.045 })
        .from('.hero-fade', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08 }, 0.35)
        .from('.hero-boat', { x: 160, y: 40, rotate: 18, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.2)
        .from('.badge', { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.6)' }, 0.6)
        .from('.hero-wave', { yPercent: 100, duration: 1.4, ease: 'expo.out' }, 0);
      const off = onSignal('reveal', contextSafe!(() => intro.play()));

      gsap.to('.hero-boat .bob', { y: -10, rotate: 4, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.badge .spin', { rotation: 360, transformOrigin: '60px 60px', duration: 16, repeat: -1, ease: 'none' });
      gsap.to('h1', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-boat', { x: () => -innerWidth * 0.25, y: 200, rotate: -14, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });

      // letters swap to italic serif and hop on hover
      const timers: number[] = [];
      const hovers = [...chars].map((s) => {
        let busy = false;
        const on = contextSafe!(() => {
          if (busy) return;
          busy = true;
          s.classList.add('serif-on');
          gsap.fromTo(s, { y: 0 }, { y: '-18%', duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 });
          timers.push(window.setTimeout(() => { s.classList.remove('serif-on'); busy = false; }, 1400));
        });
        s.addEventListener('pointerenter', on);
        return () => s.removeEventListener('pointerenter', on);
      });

      // animated waves
      const w1 = root.querySelector('.wave1')!, w2 = root.querySelector('.wave2')!;
      let t = 0;
      const wave = (amp: number, len: number, phase: number, base: number) => {
        let d = `M0,110 L0,${base}`;
        for (let x = 0; x <= 1440; x += 40) d += ` L${x},${(base + Math.sin(x / len + phase) * amp).toFixed(1)}`;
        return d + ' L1440,110 Z';
      };
      const waveTick = () => {
        t += 0.02 * dr();
        w1.setAttribute('d', wave(12, 130, t, 50));
        w2.setAttribute('d', wave(9, 95, -t * 1.3, 70));
      };
      waveTick();
      if (!reduce) gsap.ticker.add(waveTick);

      // falling leaves that dodge the pointer
      const stopLeaves = reduce ? () => {} : leaves(root, root.querySelector('#leaves')!);

      return () => {
        off();
        hovers.forEach((f) => f());
        timers.forEach(clearTimeout);
        gsap.ticker.remove(waveTick);
        stopLeaves();
      };
    },
    { scope: ref },
  );

  return (
    <section className="hero" id="hero" ref={ref}>
      <canvas id="leaves" aria-hidden="true" />
      <div className="top">
        <span className="eyebrow hero-fade">Portfolio — Vol. 01</span>
        <span className="eyebrow hero-fade">{site.role}</span>
      </div>
      <h1 aria-label={site.name}>
        {site.nameRows.map((row, ri) => (
          <span className="row" key={ri} aria-hidden="true">
            {[...row].map((c, ci) => (c === ' ' ? ' ' : <span className="ch" key={ci}><span>{c}</span></span>))}
            {ri === site.nameRows.length - 1 && <span className="ch"><span style={{ color: 'var(--peach-deep)' }}>.</span></span>}
          </span>
        ))}
      </h1>
      <div className="sub">
        <p className="hero-fade"><Tagline text={site.tagline} /></p>
        <div className="scroll-hint hero-fade"><span className="pill" />Scroll to set sail</div>
      </div>
      <svg className="hero-boat" viewBox="0 0 200 140" aria-hidden="true"><g className="bob"><use href="#boat" /></g></svg>
      <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#FFD86B" />
        <g className="spin"><text><textPath href="#circ">Selected work · 2024 — 2026 ·</textPath></text></g>
        <use href="#leaf" x="46" y="46" width="28" height="28" style={{ color: '#FF8F6B' }} />
      </svg>
      <svg className="hero-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path className="wave1" fill="#C9B6FF" opacity=".35" />
        <path className="wave2" fill="#A8E6CF" opacity=".45" />
      </svg>
    </section>
  );
}

function leaves(hero: HTMLElement, c: HTMLCanvasElement) {
  const ctx = c.getContext('2d')!;
  const dpr = Math.min(devicePixelRatio, 2);
  const colors = ['#FFB59A', '#FFD86B', '#FF8F6B', '#C9B6FF', '#A8E6CF'];
  const N = isMobile() ? 14 : 30;
  const mouse = { x: -999, y: -999 };
  let W = 0, H = 0, running = true, t = 0;
  const resize = () => {
    W = hero.clientWidth; H = hero.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  type Leaf = { x: number; y: number; s: number; vy: number; sw: number; ph: number; rot: number; vr: number; vx: number; col: string };
  const mk = (top: boolean): Leaf => ({ x: rand(0, W), y: top ? rand(-H, 0) : rand(0, H), s: rand(7, 16), vy: rand(0.35, 0.9), sw: rand(0.6, 1.6), ph: rand(0, 6.28), rot: rand(0, 6.28), vr: rand(-0.02, 0.02), vx: 0, col: colors[(Math.random() * colors.length) | 0] });
  const L = Array.from({ length: N }, () => mk(false));
  const move = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  const leave = () => { mouse.x = mouse.y = -999; };
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; });
  io.observe(hero);
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', leave);
  addEventListener('resize', resize);
  const tick = () => {
    if (!running) return;
    const k = dr();
    t += 0.016 * k;
    ctx.clearRect(0, 0, W, H);
    L.forEach((l, i) => {
      const dx = l.x - mouse.x, dy = l.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14000) { const f = (14000 - d2) / 14000; l.vx += dx * f * 0.012; l.y += dy * f * 0.02; l.vr += 0.01 * f; }
      l.vx *= 0.94;
      l.x += (Math.sin(t * l.sw + l.ph) * 0.7 + l.vx) * k;
      l.y += l.vy * k;
      l.rot += (l.vr + Math.sin(t + l.ph) * 0.01) * k;
      if (l.y > H + 20 || l.x < -40 || l.x > W + 40) L[i] = mk(true);
      ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot);
      ctx.fillStyle = l.col; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(0, -l.s); ctx.quadraticCurveTo(l.s * 0.9, 0, 0, l.s); ctx.quadraticCurveTo(-l.s * 0.9, 0, 0, -l.s); ctx.fill();
      ctx.strokeStyle = 'rgba(43,30,22,.25)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -l.s * 0.8); ctx.lineTo(0, l.s * 0.9); ctx.stroke();
      ctx.restore();
    });
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    io.disconnect();
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', leave);
    removeEventListener('resize', resize);
  };
}
