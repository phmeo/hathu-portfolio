'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import { projects } from '@/data/projects';
import ProjectCover from './ProjectCover';
import CaseStudyBody from './CaseStudyBody';

export type Rect = { left: number; top: number; width: number; height: number };

/**
 * Case study opened over the home page. The card cover flies into place (FLIP);
 * the URL becomes /projects/[slug] so it can be shared, and Back closes it.
 */
export default function CaseOverlay({
  index,
  fromRect,
  replace,
  getCardRect,
  onNext,
  onClosed,
}: {
  index: number;
  fromRect: Rect;
  replace: boolean;
  getCardRect: (i: number) => Rect | null;
  onNext: (i: number) => void;
  onClosed: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);
  const seenCasePath = useRef(false);
  const pathname = usePathname();
  const closing = useRef(false);
  const p = projects[index];
  const reduce = prefersReduced();

  // history entry (guarded against StrictMode double effects)
  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    const url = `/projects/${p.slug}`;
    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
  }, [p.slug, replace]);

  const { contextSafe } = useGSAP(
    () => {
      const cover = ref.current!.querySelector<HTMLElement>('.ccover')!;
      const to = cover.getBoundingClientRect();
      ref.current!.focus({ preventScroll: true });
      gsap.timeline()
        .to('.bgfill', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
        .fromTo(
          cover,
          { x: fromRect.left - to.left, y: fromRect.top - to.top, scaleX: fromRect.width / to.width, scaleY: fromRect.height / to.height },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: reduce ? 0 : 1.1, ease: 'expo.inOut' },
          0,
        )
        .fromTo(cover.querySelectorAll('.layer'), { scale: 1.25 }, { scale: 1, duration: 1.4, ease: 'expo.out', stagger: 0.05 }, 0.3)
        .fromTo('.case-close', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.8);
    },
    { scope: ref },
  );

  const close = contextSafe(() => {
    if (closing.current) return;
    closing.current = true;
    const root = ref.current!;
    const cover = root.querySelector<HTMLElement>('.ccover')!;
    const target = getCardRect(index);
    const now = cover.getBoundingClientRect();
    const tl = gsap.timeline({ onComplete: onClosed });
    tl.to(root.querySelectorAll('.reveal'), { opacity: 0, y: 20, duration: 0.3, ease: 'power2.in' }, 0)
      .to('.case-close', { scale: 0, duration: 0.3 }, 0);
    if (target)
      tl.to(cover, { x: `+=${target.left - now.left}`, y: `+=${target.top - now.top}`, scaleX: target.width / now.width, scaleY: target.height / now.height, duration: reduce ? 0 : 0.9, ease: 'expo.inOut' }, 0.1);
    else tl.to(cover, { opacity: 0, y: 40, duration: 0.5 }, 0.1);
    tl.to('.bgfill', { opacity: 0, duration: 0.5 }, 0.45);
  });

  // Back button / Escape / close button all go through history so the URL stays in sync.
  // Next.js syncs usePathname with history, so leaving /projects/* closes the overlay.
  useEffect(() => {
    if (pathname.startsWith('/projects/')) seenCasePath.current = true;
    else if (seenCasePath.current) close();
  }, [pathname, close]);

  useEffect(() => {
    const onPop = () => close();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') window.history.back(); };
    addEventListener('popstate', onPop);
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('popstate', onPop);
      removeEventListener('keydown', onKey);
    };
  }, [close]);

  const goNext = contextSafe((n: number) => {
    gsap.to(ref.current!.querySelector('.case-content'), { opacity: 0, y: -40, duration: 0.5, ease: 'power2.in', onComplete: () => onNext(n) });
  });

  return (
    <div className="case-overlay" ref={ref} role="dialog" aria-modal="true" aria-label={`${p.title} case study`} tabIndex={-1} data-lenis-prevent>
      <div className="bgfill" />
      <button className="case-close" aria-label="Close case study" onClick={() => window.history.back()}>✕</button>
      <div className="case-content">
        <div className="ccover" style={{ background: p.colors[0] }}>
          <ProjectCover project={p} />
        </div>
        <CaseStudyBody project={p} index={index} scrollRoot={ref} onNext={(n) => goNext(n)} />
      </div>
    </div>
  );
}
