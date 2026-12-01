'use client';

import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { gsap, useGSAP } from '@/lib/gsap';
import { onSignal } from '@/lib/signals';
import { projects } from '@/data/projects';
import { useInk } from './InkTransition';
import { useSectionNav } from './Nav';
import ProjectCover from './ProjectCover';
import CaseStudyBody from './CaseStudyBody';

/** Standalone case-study route (direct visits, shared links, "next project"). */
export default function CaseStudyPage({ index }: { index: number }) {
  const ref = useRef<HTMLElement>(null);
  const p = projects[index];
  const ink = useInk();
  const router = useRouter();
  const go = useSectionNav();

  useGSAP(
    (_ctx, contextSafe) => {
      const intro = gsap.timeline({ paused: true });
      intro
        .fromTo('.ccover', { clipPath: 'inset(100% 0% 0% 0% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.3, ease: 'expo.inOut' })
        .fromTo('.ccover .layer', { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out', stagger: 0.06 }, 0.3);
      const off = onSignal('reveal', contextSafe!(() => intro.play()));
      return off;
    },
    { scope: ref, dependencies: [index] },
  );

  return (
    <main className="case-page" ref={ref}>
      <div className="case-content">
        <a href="/#work" className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex' }} onClick={(e) => go(e, '#work', 'Work')}>
          All projects
        </a>
        <div className="ccover" style={{ background: p.colors[0] }}>
          <ProjectCover project={p} />
        </div>
        <CaseStudyBody
          key={p.slug}
          project={p}
          index={index}
          scrollRoot={null}
          headDelay={0.9}
          onNext={(n, e) =>
            ink({
              label: <em>{projects[n].title}</em>,
              x: e.clientX,
              y: e.clientY,
              midway: () => {
                router.push(`/projects/${projects[n].slug}`);
                return new Promise((r) => setTimeout(r, 500));
              },
            })
          }
        />
      </div>
    </main>
  );
}
