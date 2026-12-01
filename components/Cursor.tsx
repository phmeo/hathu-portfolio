'use client';

import { useEffect, useRef } from 'react';
import { gsap, isTouch } from '@/lib/gsap';

/** Dot + lagging ring. Elements opt into states with data-cursor="view|drag|link". */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTouch()) return;
    const cursor = ref.current!;
    const dot = cursor.querySelector('.dot')!;
    const ring = cursor.querySelector('.ring')!;
    const label = ring.querySelector('span')!;
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
    const move = (e: PointerEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-cursor], a, button');
      cursor.classList.remove('is-view', 'is-drag', 'is-link');
      if (!t) return;
      const kind = t.dataset.cursor || 'link';
      cursor.classList.add('is-' + kind);
      label.textContent = kind === 'view' ? 'View ↗' : kind === 'drag' ? 'Drag' : '';
    };
    addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    return () => {
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <div className="dot" />
      <div className="ring"><span>View</span></div>
    </div>
  );
}
