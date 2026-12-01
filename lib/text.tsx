import { Fragment } from 'react';

/** Parses "A little story *about me*" into words, marking the *starred* ones as emphasis. */
export function parseRich(text: string) {
  const out: { t: string; em: boolean }[] = [];
  let em = false;
  text.split(/(\*)/).forEach((part) => {
    if (part === '*') {
      em = !em;
      return;
    }
    part
      .split(/\s+/)
      .filter(Boolean)
      .forEach((t) => out.push({ t, em }));
  });
  return out;
}

/** Each word wrapped in a mask so it can slide up into view. */
export function SplitWords({ text }: { text: string }) {
  const words = parseRich(text);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span>{w.em ? <em>{w.t}</em> : w.t}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  );
}

/** Rich text with emphasis, no splitting. */
export function Rich({ text }: { text: string }) {
  const words = parseRich(text);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {w.em ? <em>{w.t}</em> : w.t}
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  );
}
