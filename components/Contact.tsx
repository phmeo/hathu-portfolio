'use client';

import { useRef } from 'react';
import { gsap, useGSAP, rand, isTouch, prefersReduced } from '@/lib/gsap';
import { revealWords } from '@/lib/reveal';
import { SplitWords } from '@/lib/text';
import { useSectionNav } from './Nav';
import { site } from '@/data/site';

const LEAF_COLORS = ['#FFB59A', '#FFD86B', '#C9B6FF', '#A8E6CF', '#FF8F6B'];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const go = useSectionNav();

  const { contextSafe } = useGSAP(
    () => {
      const root = ref.current!;
      revealWords(root);
      gsap.set('.toast', { xPercent: -50, yPercent: 200 });
      if (isTouch()) return;
      const mail = root.querySelector<HTMLElement>('.magnet')!;
      const lbl = mail.querySelector('.lbl')!;
      const mx = gsap.quickTo(mail, 'x', { duration: 0.6, ease: 'elastic.out(1,.4)' });
      const my = gsap.quickTo(mail, 'y', { duration: 0.6, ease: 'elastic.out(1,.4)' });
      const lx = gsap.quickTo(lbl, 'x', { duration: 0.6 });
      const ly = gsap.quickTo(lbl, 'y', { duration: 0.6 });
      const area = mail.parentElement!;
      const move = (e: PointerEvent) => {
        const r = mail.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(dx, dy) < r.width) { mx(dx * 0.35); my(dy * 0.35); lx(dx * 0.15); ly(dy * 0.15); }
        else { mx(0); my(0); lx(0); ly(0); }
      };
      const leave = () => { mx(0); my(0); lx(0); ly(0); };
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerleave', leave);
      return () => { area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); };
    },
    { scope: ref },
  );

  const sayHello = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard?.writeText(site.email).catch(() => {});
    const r = e.currentTarget.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (!prefersReduced()) {
      for (let i = 0; i < 36; i++) {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.classList.add('leaf-burst');
        s.style.color = LEAF_COLORS[i % LEAF_COLORS.length];
        s.innerHTML = '<use href="#leaf"/>';
        document.body.append(s);
        const a = rand(0, Math.PI * 2), v = rand(120, 380);
        gsap.set(s, { x: cx - 11, y: cy - 11, scale: rand(0.6, 1.4), rotate: rand(0, 360) });
        gsap.to(s, { x: `+=${Math.cos(a) * v}`, duration: rand(1.4, 2.2), ease: 'power2.out' });
        gsap.to(s, {
          y: `+=${Math.sin(a) * v - 60}`, duration: 0.7, ease: 'power2.out',
          onComplete: () => { gsap.to(s, { y: `+=${rand(200, 400)}`, rotate: `+=${rand(-360, 360)}`, opacity: 0, duration: rand(1, 1.6), ease: 'power1.in', onComplete: () => s.remove() }); },
        });
      }
    }
    gsap.timeline().to('.toast', { yPercent: 0, duration: 0.6, ease: 'back.out(2)' }).to('.toast', { yPercent: 200, duration: 0.5, ease: 'power2.in' }, '+=2');
  });

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="wrap">
        <span className="eyebrow">Chapter 04 — Docking</span>
        <h2 className="big reveal-words"><SplitWords text={site.contactHeading} /></h2>
        <div className="row">
          <button className="magnet" data-cursor="link" onClick={sayHello} aria-label={`Copy email ${site.email}`}>
            <span className="lbl">Say hello<br />✿</span>
          </button>
          <div className="socials">
            {site.socials.map((s) => <a key={s.label} href={s.href} data-cursor="link">{s.label}</a>)}
          </div>
        </div>
      </div>
      <div className="wrap foot">
        <span>© 2026 {site.name}</span>
        <span>Lorem ipsum dolor sit amet</span>
        <a href="/" onClick={(e) => go(e, '#top', 'Hello')}>Back to top ↑</a>
      </div>
      <div className="toast" role="status">Email copied — talk soon ✿</div>
    </section>
  );
}
