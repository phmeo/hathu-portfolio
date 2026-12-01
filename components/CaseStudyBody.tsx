'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { projects, type Project } from '@/data/projects';

const lastWordEm = (t: string) => {
  const i = t.lastIndexOf(' ');
  return i < 0 ? <em>{t}</em> : <>{t.slice(0, i)} <em>{t.slice(i + 1)}</em></>;
};

/**
 * Case-study content shared by the overlay and the /projects/[slug] page.
 * Head reveals after `headDelay`; the rest reveals on scroll inside `scrollRoot` (null = viewport).
 */
export default function CaseStudyBody({
  project: p,
  index,
  scrollRoot,
  headDelay = 0.75,
  onNext,
}: {
  project: Project;
  index: number;
  scrollRoot: RefObject<HTMLElement | null> | null;
  headDelay?: number;
  onNext: (nextIndex: number, e: React.MouseEvent) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const nextIndex = (index + 1) % projects.length;
  const next = projects[nextIndex];

  useEffect(() => {
    const root = ref.current!;
    const head = gsap.to(root.querySelectorAll('.chead .reveal'), { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: headDelay });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          gsap.to(en.target, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' });
          en.target.querySelectorAll<HTMLElement>('[data-count]').forEach((b) => {
            const o = { v: 0 };
            gsap.to(o, { v: Number(b.dataset.count), duration: 1.8, ease: 'power3.out', onUpdate: () => { b.textContent = String(Math.round(o.v)); } });
          });
        }),
      { root: scrollRoot?.current ?? null, threshold: 0.15 },
    );
    root.querySelectorAll('.reveal').forEach((r) => { if (!r.closest('.chead')) io.observe(r); });
    return () => { head.kill(); io.disconnect(); };
  }, [scrollRoot, headDelay]);

  return (
    <div ref={ref}>
      <div className="chead">
        <div>
          <span className="eyebrow reveal">Case study 0{index + 1} — {p.type}</span>
          <h2 className="title reveal" style={{ marginTop: 18 }}>{lastWordEm(p.title)}</h2>
        </div>
        <div className="metas reveal">
          <div><b>Role</b>{p.role}</div>
          <div><b>Year</b>{p.year}</div>
          <div><b>Tools</b>{p.tools}</div>
        </div>
      </div>
      <div className="block reveal">
        <h3>The <em>challenge</em></h3>
        <p>{p.challenge}</p>
      </div>
      <div className="block reveal">
        <h3>The <em>process</em></h3>
        <div>
          <p>{p.processIntro}</p>
          <div className="steps">
            {p.process.map((s, i) => (
              <div className="step" key={i}><span>0{i + 1}</span><h4>{s.title}</h4><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </div>
      <div className="block reveal">
        <h3>The <em>outcome</em></h3>
        <div className="stats">
          {p.outcome.map((o, i) => (
            <div className="stat" key={i}><b data-count={o.value}>0</b><span>{o.label}</span></div>
          ))}
        </div>
      </div>
      <div className="gallery">
        <div className="reveal" style={{ background: `linear-gradient(135deg,${p.colors[0]},${p.colors[1]})` }} />
        <div className="reveal" style={{ background: p.colors[1] }} />
        <div className="reveal" style={{ background: p.colors[2], border: '1px solid var(--line)' }} />
      </div>
      <button className="next reveal" data-cursor="view" onClick={(e) => onNext(nextIndex, e)}>
        <div>
          <span className="eyebrow">Next stop</span>
          <h3 className="h2" style={{ marginTop: 14 }}>{lastWordEm(next.title)}</h3>
        </div>
        <span className="arrow">→</span>
      </button>
    </div>
  );
}
