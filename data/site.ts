/**
 * Site-wide content. Everything here is placeholder (lorem ipsum) —
 * replace with real copy when it is ready.
 */
export const site = {
  name: 'Luong Ha Thu',
  nameRows: ['Luong', 'Ha Thu'],
  role: 'Designer · Storyteller',
  tagline: 'Lorem ipsum dolor sit amet, **consectetur adipiscing** elit. Sed do eiusmod tempor incididunt ut labore — *et dolore magna* aliqua.',
  availability: 'Open for projects · 2026',
  email: 'hello@example.com',
  location: 'Based in Vietnam',
  socials: [
    { label: 'Behance', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Resume', href: '#' },
  ],
  about: {
    heading: 'A little story *about me*',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. I turn *quiet ideas* into bright, thoughtful experiences — sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, with a sprinkle of *joy* in every pixel.',
    columns: [
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus.',
    ],
    tags: ["👋 Hi, I'm Thu", '✦ Lorem ipsum', '☁ Based in Vietnam'],
    initials: 'HT',
    /** Put a portrait in /public and set its path here, e.g. '/portrait.jpg'. */
    portrait: null as string | null,
  },
  timeline: [
    { year: '2022', title: 'Lorem ipsum dolor', text: 'Sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
    { year: '2024', title: 'Consectetur adipiscing', text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.' },
    { year: '2026', title: 'Sed do eiusmod', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.' },
  ],
  skills: [
    ['Figma', '#FFB59A'], ['*Branding*', '#FFD86B'], ['UI / UX', '#C9B6FF'], ['Motion', '#A8E6CF'],
    ['*Storytelling*', '#FFF8EE'], ['Illustrator', '#FFD86B'], ['Photoshop', '#C9B6FF'], ['After Effects', '#FFB59A'],
    ['*Typography*', '#A8E6CF'], ['Research', '#FFFDF8'], ['Lorem', '#FFD86B'], ['*Ipsum*', '#FFB59A'],
  ] as [string, string][],
  marquee: [
    ['Design', '*Storytelling*', 'Detail', '*Joy*'],
    ['Lorem *ipsum*', 'Dolor sit', '*Amet*'],
  ],
  contactHeading: "Let's make something *lovely* together.",
};
