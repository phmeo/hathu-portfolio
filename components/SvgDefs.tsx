/** Reusable SVG symbols: the paper boat mascot and a leaf. */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="boat" viewBox="0 0 200 140">
          <polygon points="96,6 96,92 38,92" fill="#FFD86B" />
          <polygon points="104,22 104,92 158,92" fill="#C9B6FF" />
          <line x1="96" y1="6" x2="96" y2="92" stroke="#2B1E16" strokeWidth="3" strokeLinecap="round" />
          <polygon points="8,92 192,92 158,132 42,132" fill="#FFB59A" />
          <polygon points="8,92 100,92 100,132 42,132" fill="#FF8F6B" opacity=".55" />
          <polyline points="8,92 192,92 158,132 42,132 8,92" fill="none" stroke="#2B1E16" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="70" cy="111" r="3.5" fill="#2B1E16" />
          <circle cx="130" cy="111" r="3.5" fill="#2B1E16" />
          <path d="M90 116 q10 8 20 0" fill="none" stroke="#2B1E16" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="58" cy="120" rx="7" ry="4" fill="#FF6F61" opacity=".5" />
          <ellipse cx="142" cy="120" rx="7" ry="4" fill="#FF6F61" opacity=".5" />
        </symbol>
        <symbol id="leaf" viewBox="0 0 24 24">
          <path d="M12 2c5 4 7 9 4 15-2 3-6 4-8 2-3-3-2-11 4-17z" fill="currentColor" />
          <path d="M12 3c-1 6-2 11-3 16" stroke="rgba(43,30,22,.35)" strokeWidth="1" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}

export const Boat = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 140" aria-hidden="true" {...props}>
    <use href="#boat" />
  </svg>
);
