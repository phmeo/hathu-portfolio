'use client';

import { Fragment, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, dr, rand, prefersReduced } from '@/lib/gsap';
import { revealWords } from '@/lib/reveal';
import { SplitWords, parseRich } from '@/lib/text';
import { Boat } from './SvgDefs';
import { site } from '@/data/site';

const RIVER = 'M480,0 C480,160 880,200 860,380 C840,560 160,520 140,720 C120,900 860,900 860,1080 C860,1200 600,1260 500,1300';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { about, timeline } = site;
  const lead = parseRich(about.lead);

  useGSAP(
    () => {
      const root = ref.current!;
      revealWords(root);
      gsap.to('.lead .word', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.lead', start: 'top 80%', end: 'bottom 45%', scrub: true } });
      gsap.from('.cols p', { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.cols', start: 'top 85%' } });
      gsap.from('.portrait .tag', { scale: 0, rotate: () => rand(-25, 25), duration: 0.9, ease: 'back.out(2)', stagger: 0.15, scrollTrigger: { trigger: '.portrait', start: 'top 70%' } });
      gsap.from('.portrait svg', { scale: 0.7, rotate: -8, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.portrait', start: 'top 80%' } });

      // morphing blob frame
      const path = root.querySelector('.blob')!;
      const N = 8, cx = 200, cy = 250;
      let t = 0;
      const seeds = Array.from({ length: N }, () => [rand(0, 6.28), rand(0.6, 1.2)]);
      const blobTick = () => {
        t += 0.012 * dr();
        const pts = seeds.map(([ph, sp], i) => {
          const a = (i / N) * Math.PI * 2;
          const rr = 1 + Math.sin(t * sp + ph) * 0.07;
          return [cx + Math.cos(a) * 185 * rr, cy + Math.sin(a) * 235 * rr];
        });
        let d = '';
        for (let i = 0; i < N; i++) {
          const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
          if (i === 0) d += `M${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
          const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
          const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
          d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
        }
        path.setAttribute('d', d + 'Z');
      };
      blobTick();
      if (!prefersReduced()) gsap.ticker.add(blobTick);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const line = root.querySelector<SVGPathElement>('.river-line')!;
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.timeline({ scrollTrigger: { trigger: '.river', start: 'top 70%', end: 'bottom 60%', scrub: 1 } })
          .to(line, { strokeDashoffset: 0, ease: 'none' }, 0)
          .to('.boat-on-path', { motionPath: { path: line, align: line, alignOrigin: [0.5, 0.7] }, ease: 'none' }, 0);
        root.querySelectorAll('.stop').forEach((s) =>
          gsap.from(s, { y: 80, opacity: 0, rotate: rand(-6, 6), duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 80%' } }),
        );
      });
      mm.add('(max-width: 899px)', () => {
        root.querySelectorAll('.stop').forEach((s) =>
          gsap.from(s, { x: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 88%' } }),
        );
      });
      ScrollTrigger.refresh();
      return () => gsap.ticker.remove(blobTick);
    },
    { scope: ref },
  );

  return (
    <section className="about" id="about" ref={ref}>
      <div className="wrap">
        <div className="grid">
          <div className="portrait">
            <svg viewBox="0 0 400 500" role="img" aria-label={`Portrait of ${site.name}`}>
              <defs>
                <clipPath id="blobClip"><path className="blob" /></clipPath>
                <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FFD86B" />
                  <stop offset=".5" stopColor="#FFB59A" />
                  <stop offset="1" stopColor="#C9B6FF" />
                </linearGradient>
              </defs>
              <g clipPath="url(#blobClip)">
                <rect width="400" height="500" fill="url(#pg)" />
                {about.portrait ? (
                  <image href={about.portrait} width="400" height="500" preserveAspectRatio="xMidYMid slice" />
                ) : (
                  <>
                    <circle cx="200" cy="200" r="70" fill="#FFF8EE" opacity=".9" />
                    <path d="M70 500 q130 -230 260 0z" fill="#FFF8EE" opacity=".9" />
                    <text x="200" y="215" textAnchor="middle" style={{ fontFamily: 'var(--serif)', fontStyle: 'italic' }} fontSize="56" fill="#2B1E16">{about.initials}</text>
                  </>
                )}
              </g>
            </svg>
            {about.tags.map((t, i) => <span key={i} className={`tag t${i + 1}`}>{t}</span>)}
          </div>
          <div>
            <span className="eyebrow">Chapter 01 — About</span>
            <h2 className="h2 reveal-words" style={{ marginTop: 22 }}><SplitWords text={about.heading} /></h2>
            <p className="lead">
              {lead.map((w, i) => (
                <Fragment key={i}>
                  <span className="word">{w.em ? <em>{w.t}</em> : w.t}</span>{i < lead.length - 1 ? ' ' : ''}
                </Fragment>
              ))}
            </p>
            <div className="cols">{about.columns.map((c, i) => <p key={i}>{c}</p>)}</div>
          </div>
        </div>

        <div className="river">
          <svg className="path" viewBox="0 0 1000 1300" preserveAspectRatio="none" aria-hidden="true">
            <path d={RIVER} fill="none" stroke="rgba(201,182,255,.35)" strokeWidth="46" strokeLinecap="round" />
            <path className="river-line" d={RIVER} fill="none" stroke="#FFB59A" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <Boat className="boat-on-path" />
          {timeline.map((s) => (
            <article className="stop" key={s.year}>
              <div className="yr">{s.year}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
