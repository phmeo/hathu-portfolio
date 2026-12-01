'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, useGSAP } from '@/lib/gsap';
import { Boat } from './SvgDefs';

/** Vertical scroll-progress rail with a tiny boat. */
export default function Rail() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useGSAP(
    () => {
      gsap.to('.fill', { scaleY: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      gsap.to('svg', { top: '100%', ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );
  return (
    <div className="rail" ref={ref} aria-hidden="true">
      <div className="fill" />
      <Boat />
    </div>
  );
}
