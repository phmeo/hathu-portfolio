'use client';

import { useCallback, useRef, useState } from 'react';
import { gsap, useGSAP, isTouch } from '@/lib/gsap';
import { revealWords } from '@/lib/reveal';
import { SplitWords } from '@/lib/text';
import { lockScroll, unlockScroll, scrollToY, setSuppressRouteScroll } from '@/lib/scroll';
import { projects } from '@/data/projects';
import { useSectionNav } from './Nav';
import ProjectCover from './ProjectCover';
import CaseOverlay, { type Rect } from './CaseOverlay';
import { Boat } from './SvgDefs';

type Open = { i: number; rect: Rect; replace: boolean; n: number };

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const savedY = useRef(0);
  const [open, setOpen] = useState<Open | null>(null);
  const go = useSectionNav();

  useGSAP(
    () => {
      const root = ref.current!;
      const track = trackRef.current!;
      revealWords(root);
      const cards = [...root.querySelectorAll<HTMLElement>('.card')];
      const mm = gsap.matchMedia();

      mm.add('(min-width: 900px)', () => {
        const dist = () => track.scrollWidth - innerWidth;
        const hz = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: '.pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        gsap.to('.mini', { x: () => root.querySelector<HTMLElement>('.track-river')!.clientWidth - 54, ease: 'none', scrollTrigger: { trigger: '.pin', start: 'top top', end: () => '+=' + dist(), scrub: 1, invalidateOnRefresh: true } });
        gsap.to('.mini', { y: -5, rotate: 5, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        cards.forEach((card) => {
          card.querySelectorAll<HTMLElement>('.layer').forEach((l) => {
            const d = Number(l.dataset.d);
            gsap.fromTo(l, { xPercent: -8 * d }, { xPercent: 8 * d, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
          });
          gsap.from(card.querySelector('.inner'), { rotateY: -18, y: 60, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: card, containerAnimation: hz, start: 'left 95%', end: 'left 55%', scrub: true } });
        });
        if (isTouch()) return;
        const offs = cards.map((card) => {
          const inner = card.querySelector('.inner')!;
          const cover = card.querySelector<HTMLElement>('.cover')!;
          const rX = gsap.quickTo(inner, 'rotateX', { duration: 0.6, ease: 'power3' });
          const rY = gsap.quickTo(inner, 'rotateY', { duration: 0.6, ease: 'power3' });
          const move = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
            rY(px * 12); rX(-py * 10);
            cover.style.setProperty('--mx', (px + 0.5) * 100 + '%');
            cover.style.setProperty('--my', (py + 0.5) * 100 + '%');
          };
          const leave = () => { rX(0); rY(0); };
          card.addEventListener('pointermove', move);
          card.addEventListener('pointerleave', leave);
          return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
        });
        return () => offs.forEach((f) => f());
      });

      mm.add('(max-width: 899px)', () => {
        cards.forEach((card, i) => {
          gsap.from(card, { y: 80, scale: 0.92, rotate: i % 2 ? 3 : -3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } });
          card.querySelectorAll<HTMLElement>('.layer').forEach((l) => {
            const d = Number(l.dataset.d);
            gsap.fromTo(l, { yPercent: -6 * d }, { yPercent: 6 * d, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
          });
        });
      });
    },
    { scope: ref },
  );

  const openCase = (i: number, cover: HTMLElement) => {
    savedY.current = window.scrollY;
    setSuppressRouteScroll(true);
    lockScroll();
    setOpen({ i, rect: cover.getBoundingClientRect(), replace: false, n: 0 });
  };

  const getCardRect = useCallback((i: number) => {
    const el = ref.current?.querySelector(`.card[data-i="${i}"] .cover`);
    return el ? el.getBoundingClientRect() : null;
  }, []);

  const onClosed = useCallback(() => {
    const i = open?.i;
    setOpen(null);
    unlockScroll();
    scrollToY(savedY.current);
    requestAnimationFrame(() => setSuppressRouteScroll(false));
    if (i !== undefined) ref.current?.querySelector<HTMLElement>(`.card[data-i="${i}"]`)?.focus({ preventScroll: true });
  }, [open?.i]);

  return (
    <section className="projects" id="work" ref={ref}>
      <div className="wrap intro">
        <div>
          <span className="eyebrow">Chapter 03 — Selected work</span>
          <h2 className="h2 reveal-words" style={{ marginTop: 22 }}><SplitWords text="Little *harbours*" /></h2>
        </div>
        <p>Each project is a stop along the river. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
      <div className="pin">
        <div className="track" ref={trackRef}>
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className="card"
              data-i={i}
              data-cursor="view"
              tabIndex={0}
              role="button"
              aria-label={`Open ${p.title}`}
              onClick={(e) => openCase(i, e.currentTarget.querySelector('.cover')!)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCase(i, e.currentTarget.querySelector('.cover')!);
                }
              }}
            >
              <div className="inner">
                <div className="cover" style={{ background: p.colors[0] }}>
                  <ProjectCover project={p} />
                </div>
                <div className="meta">
                  <div>
                    <h3>{p.title}</h3>
                    <div className="type">{p.type}</div>
                  </div>
                  <span className="num">0{i + 1} / {p.year}</span>
                </div>
                <div className="chips">{p.chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
              </div>
            </article>
          ))}
          <div className="end">
            <span className="eyebrow">More soon</span>
            <h3 className="h2">Next stop: <em>your</em> project?</h3>
            <a href="/#contact" className="chip" data-cursor="link" style={{ alignSelf: 'flex-start', padding: '12px 20px', fontSize: 14 }} onClick={(e) => go(e, '#contact', 'Contact')}>
              Let&apos;s talk →
            </a>
          </div>
        </div>
        <div className="track-river" aria-hidden="true">
          <svg className="wv" viewBox="0 0 1200 40" preserveAspectRatio="none">
            <path d="M0 20 Q 50 5 100 20 T 200 20 T 300 20 T 400 20 T 500 20 T 600 20 T 700 20 T 800 20 T 900 20 T 1000 20 T 1100 20 T 1200 20" fill="none" stroke="#C9B6FF" strokeWidth="3" />
          </svg>
          <Boat className="mini" />
        </div>
      </div>

      {open && (
        <CaseOverlay
          key={`${open.i}-${open.n}`}
          index={open.i}
          fromRect={open.rect}
          replace={open.replace}
          getCardRect={getCardRect}
          onNext={(n) => setOpen((o) => ({ i: n, rect: { left: innerWidth / 2 - 100, top: innerHeight, width: 200, height: 150 }, replace: true, n: (o?.n ?? 0) + 1 }))}
          onClosed={onClosed}
        />
      )}
    </section>
  );
}
