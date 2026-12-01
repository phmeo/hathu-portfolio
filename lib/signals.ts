/** Tiny one-shot signals used to sequence the loader with the rest of the page. */
type Signal = 'reveal' | 'done';

const fired = new Set<Signal>();
const subs = new Map<Signal, Set<() => void>>();

export function emit(s: Signal) {
  if (fired.has(s)) return;
  fired.add(s);
  subs.get(s)?.forEach((f) => f());
  subs.get(s)?.clear();
}

export function onSignal(s: Signal, f: () => void) {
  if (fired.has(s)) {
    f();
    return () => {};
  }
  if (!subs.has(s)) subs.set(s, new Set());
  subs.get(s)!.add(f);
  return () => {
    subs.get(s)?.delete(f);
  };
}

export const hasFired = (s: Signal) => fired.has(s);
