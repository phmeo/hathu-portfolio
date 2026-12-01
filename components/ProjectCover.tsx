import type { CSSProperties } from 'react';
import type { Project } from '@/data/projects';

type Layer = { d: number; style: CSSProperties; content?: React.ReactNode };

/** Illustrated, layered cover. Each layer has a depth `d` used for parallax. */
function layers(p: Project): Layer[] {
  const [a, b, bg, ink] = p.colors;
  if (p.image)
    return [{ d: 0.4, style: { inset: '-8%', background: `url(${p.image}) center/cover no-repeat` } }];
  switch (p.variant) {
    case 0:
      return [
        { d: 0.2, style: { inset: '-10%', background: a } },
        { d: 0.6, style: { width: '62%', aspectRatio: '1', borderRadius: '50%', background: b, left: '-8%', top: '30%' } },
        { d: 1, style: { width: '34%', aspectRatio: '1', borderRadius: '50%', background: bg, right: '12%', top: '14%' } },
        { d: 1.4, style: { right: '8%', bottom: '10%', font: '400 clamp(40px,6vw,90px)/1 var(--serif)', fontStyle: 'italic', color: ink }, content: 'bake.' },
      ];
    case 1:
      return [
        { d: 0.2, style: { inset: '-10%', background: `linear-gradient(135deg,${a},${b})` } },
        { d: 0.8, style: { width: '30%', height: '78%', left: '35%', top: '16%', borderRadius: 28, background: bg, boxShadow: '0 30px 60px -20px rgba(43,30,22,.4)' } },
        { d: 1.2, style: { width: '22%', height: '12%', left: '39%', top: '26%', borderRadius: 12, background: a } },
        { d: 1.5, style: { width: '16%', aspectRatio: '1', borderRadius: '50%', left: '12%', top: '18%', background: bg, opacity: 0.7 } },
      ];
    case 2:
      return [
        { d: 0.2, style: { inset: '-10%', background: a } },
        { d: 0.7, style: { width: '40%', aspectRatio: '.8', left: '30%', top: '14%', borderRadius: '45% 45% 40% 40%', background: b } },
        { d: 1, style: { width: '40%', height: '4%', left: '30%', top: '52%', background: ink, opacity: 0.15 } },
        { d: 1.4, style: { left: '8%', bottom: '10%', font: '800 clamp(30px,4vw,60px)/.9 var(--sans)', letterSpacing: '-.05em', color: ink }, content: <>LOREM<br />FEST</> },
      ];
    default:
      return [
        { d: 0.2, style: { inset: '-10%', background: a } },
        { d: 0.6, style: { width: '34%', height: '70%', left: '18%', top: '15%', background: bg, rotate: '-8deg', borderRadius: 8, boxShadow: '0 20px 40px -20px rgba(43,30,22,.35)' } },
        { d: 1, style: { width: '34%', height: '70%', left: '44%', top: '12%', background: b, rotate: '6deg', borderRadius: 8, boxShadow: '0 20px 40px -20px rgba(43,30,22,.35)' } },
        { d: 1.4, style: { left: '50%', top: '30%', font: '400 clamp(28px,3.5vw,54px)/1 var(--serif)', fontStyle: 'italic', color: ink }, content: <>Vol.<br />04</> },
      ];
  }
}

export default function ProjectCover({ project }: { project: Project }) {
  return (
    <>
      {layers(project).map((l, i) => (
        <div key={i} className="layer" data-d={l.d} style={l.style}>
          {l.content}
        </div>
      ))}
      <div className="shine" />
    </>
  );
}
