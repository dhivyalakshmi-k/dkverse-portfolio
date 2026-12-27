import {
  FeaturedProject,
  NavLink,
  SkillGroup,
  SocialLink,
  WorldCard,
} from '../models/portfolio.model';

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'About', targetId: 'about' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Skills', targetId: 'skills' },
  { label: 'Contact', targetId: 'contact' },
];

export const UNIVERSE_WORLDS: readonly WorldCard[] = [
  {
    index: '01',
    title: 'Origin',
    subtitle: 'Journey & Philosophy',
    description: 'My background, professional journey, and design philosophy.',
    accent: 'lavender',
    emblem: 'origin',
  },
  {
    index: '02',
    title: 'LegalTech',
    subtitle: 'LexiZ Ecosystem',
    description: 'My work on the LexiZ ecosystem and legal technology products.',
    accent: 'violet',
    emblem: 'legal',
  },
  {
    index: '03',
    title: 'HealthTech',
    subtitle: 'VitaGist Platform',
    description: 'My contributions to VitaGist and digital healthcare experiences.',
    accent: 'blue',
    emblem: 'health',
  },
  {
    index: '04',
    title: 'Digital Studio',
    subtitle: 'Selected Works',
    description: 'Selected UI/UX and front-end development work.',
    accent: 'cyan',
    emblem: 'studio',
  },
  {
    index: '05',
    title: 'Design Laboratory',
    subtitle: 'Craft & Systems',
    description: 'My skills, tools, design systems, and development approach.',
    accent: 'indigo',
    emblem: 'lab',
  },
  {
    index: '06',
    title: 'Next Chapter',
    subtitle: 'Connect & Resume',
    description: 'My resume, professional links, and contact information.',
    accent: 'starlight',
    emblem: 'next',
  },
];

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: 'lexiz',
    index: '01',
    title: 'LexiZ',
    domain: 'LegalTech',
    description:
      'A legal technology ecosystem focused on simplifying legal workflows and improving digital experiences for lawyers and clients.',
    accent: 'violet',
    focus: ['Legal Workflows', 'UI/UX Design', 'Front-End Development'],
  },
  {
    id: 'vitagist',
    index: '02',
    title: 'VitaGist',
    domain: 'HealthTech',
    description:
      'A digital healthcare platform designed to bring health information, documents, and connected services into a unified experience.',
    accent: 'blue',
    focus: ['Digital Healthcare', 'Unified Experience', 'Responsive UI'],
  },
  {
    id: 'digicoffer',
    index: '03',
    title: 'Digicoffer',
    domain: 'Corporate Digital Experience',
    description: 'Corporate digital experiences and frontend development contributions.',
    accent: 'lavender',
    focus: ['Corporate Web', 'Front-End Development', 'UI Craft'],
  },
];

export const ABOUT_HIGHLIGHTS: readonly string[] = [
  'User-centered design and problem-solving.',
  'Wireframing, prototyping, and design systems.',
  'Responsive and accessible interface development.',
  'Component-based frontend architecture.',
  'Continuous learning and experimentation.',
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: 'Design',
    items: ['Figma', 'FigJam', 'Wireframing & Prototyping', 'Design Systems'],
  },
  {
    category: 'Development',
    items: [
      'Angular',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SCSS',
      'REST API Integration',
    ],
  },
  {
    category: '3D & Animation',
    items: ['Three.js', 'GSAP'],
  },
  {
    category: 'Tools',
    items: ['Git & GitHub', 'Postman', 'Google Antigravity'],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'LinkedIn',
    handle: 'Dhivyalakshmi Karthikeyan',
    url: 'https://www.linkedin.com/in/dhivyalakshmi-karthikeyan-229b2b20b/',
  },
  {
    label: 'GitHub',
    handle: 'dhivyalakshmi-k',
    url: 'https://github.com/dhivyalakshmi-k',
  },
];
