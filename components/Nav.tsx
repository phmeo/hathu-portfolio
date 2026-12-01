'use client';

import type { MouseEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useInk } from './InkTransition';
import { Boat } from './SvgDefs';
import { scrollToEl, scrollToY } from '@/lib/scroll';
import { site } from '@/data/site';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Navigate to a home-page section (or top) through the ink transition, from any route. */
export function useSectionNav() {
  const ink = useInk();
  const pathname = usePathname();
  const router = useRouter();
  return (e: MouseEvent, hash: string, label: string) => {
    e.preventDefault();
    ink({
      label: label === 'Hello' ? <>Hello <em>again</em></> : <em>{label}</em>,
      x: e.clientX || undefined,
      y: e.clientY || undefined,
      midway: () => {
        if (pathname === '/') {
          const el = hash === '#top' ? null : document.querySelector(hash);
          if (el) scrollToEl(el);
          else scrollToY(0);
          return;
        }
        router.push(hash === '#top' ? '/' : '/' + hash);
        return wait(500);
      },
    });
  };
}

const LINKS = [
  { hash: '#about', label: 'About' },
  { hash: '#work', label: 'Work' },
  { hash: '#contact', label: 'Contact' },
];

export default function Nav() {
  const go = useSectionNav();
  return (
    <header className="nav">
      <a href="/" className="logo" onClick={(e) => go(e, '#top', 'Hello')}>
        <Boat />
        <span>Ha Thu</span>
      </a>
      <nav aria-label="Main">
        <ul>
          {LINKS.map((l) => (
            <li key={l.hash}>
              <a className="link" href={'/' + l.hash} onClick={(e) => go(e, l.hash, l.label)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="avail"><i />{site.availability}</div>
    </header>
  );
}
