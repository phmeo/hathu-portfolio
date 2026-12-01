/**
 * Projects shown on the home page and at /projects/[slug].
 * All content is placeholder — replace with real projects.
 * `colors` = [main, accent, light, ink]; `variant` picks the illustrated cover (0–3)
 * until a real `image` is provided.
 */
export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  role: string;
  tools: string;
  chips: string[];
  colors: [string, string, string, string];
  variant: 0 | 1 | 2 | 3;
  image?: string;
  challenge: string;
  processIntro: string;
  process: { title: string; text: string }[];
  outcome: { value: number; label: string }[];
};

const lorem = {
  challenge:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  processIntro: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  process: [
    { title: 'Discover', text: 'Lorem ipsum dolor sit amet consectetur.' },
    { title: 'Define', text: 'Sed do eiusmod tempor incididunt ut labore.' },
    { title: 'Deliver', text: 'Ut enim ad minim veniam quis nostrud.' },
  ],
  outcome: [
    { value: 128, label: '% lorem ipsum' },
    { value: 42, label: 'k dolor sit amet' },
    { value: 9, label: 'awards consectetur' },
  ],
};

export const projects: Project[] = [
  { slug: 'project-one', title: 'Project One', type: 'Brand identity', year: '2026', role: 'Lead designer', tools: 'Figma · Illustrator', chips: ['Branding', 'Packaging'], colors: ['#FFB59A', '#FFD86B', '#FFF8EE', '#2B1E16'], variant: 0, ...lorem },
  { slug: 'project-two', title: 'Project Two', type: 'Mobile app — UI/UX', year: '2025', role: 'Product designer', tools: 'Figma · Protopie', chips: ['UI/UX', 'Motion'], colors: ['#C9B6FF', '#A8E6CF', '#FFFDF8', '#2B1E16'], variant: 1, ...lorem },
  { slug: 'project-three', title: 'Project Three', type: 'Campaign & key visual', year: '2025', role: 'Art director', tools: 'Photoshop · After Effects', chips: ['Campaign', 'Illustration'], colors: ['#FFD86B', '#FF8F6B', '#FFF8EE', '#2B1E16'], variant: 2, ...lorem },
  { slug: 'project-four', title: 'Project Four', type: 'Editorial design', year: '2024', role: 'Designer', tools: 'InDesign · Figma', chips: ['Editorial', 'Print'], colors: ['#A8E6CF', '#C9B6FF', '#FFFDF8', '#2B1E16'], variant: 3, ...lorem },
];

export const getProject = (slug: string) => projects.findIndex((p) => p.slug === slug);
