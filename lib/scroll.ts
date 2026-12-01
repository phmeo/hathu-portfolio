import type Lenis from 'lenis';

let lenis: Lenis | null = null;
/** When true, route changes (e.g. the case-study overlay pushing a URL) must not move the scroll. */
let suppressRouteScroll = false;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;
export const setSuppressRouteScroll = (v: boolean) => {
  suppressRouteScroll = v;
};
export const isRouteScrollSuppressed = () => suppressRouteScroll;

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}

export function scrollToEl(el: Element) {
  scrollToY(el.getBoundingClientRect().top + window.scrollY);
}

export function lockScroll() {
  if (lenis) lenis.stop();
  else document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  document.documentElement.style.overflow = '';
  lenis?.start();
}
