import {
  BriefcaseBusiness,
  Code2,
  Layers3,
  Mail,
  Rocket,
  Send,
  UserRound,
} from 'lucide-react'

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const heroBadges = ['React', 'JavaScript', 'TypeScript', 'CSS / SCSS', 'Git']

export const aboutHighlights = [
  'Focused on React UI Development',
  'Learning TypeScript and advanced frontend patterns',
  'Building pet projects to improve skills',
  'Open to junior frontend opportunities',
]

export const metadata = [
  { title: 'Location', value: 'Kyiv' },
  { title: 'Country', value: 'Ukraine' },
  { title: 'Availability', value: 'Open to Work' },
  { title: 'Employment', value: 'Full-time / Freelance' },
]

export const techCards = [
  {
    title: 'Core',
    icon: Code2,
    skills: ['HTML / CSS', 'JavaScript', 'React', 'Git'],
  },
  {
    title: 'Currently Improving',
    icon: Rocket,
    skills: ['TypeScript', 'Redux', 'Responsive Design', 'API Integration'],
  },
  {
    title: 'Familiar With',
    icon: Layers3,
    skills: ['SCSS', 'Bootstrap', 'Vite', 'Figma'],
  },
]

export const projects = [
  {
    title: 'MicroCycle Tracker',
    description:
      'Task and habit tracking dashboard with a focused UI for daily routines and measurable progress.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    image: '/project-microcycle.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'DevBlog Hub',
    description:
      'Developer-focused content platform prototype with article previews, tag filters, and clean reading layout.',
    stack: ['React', 'Vite', 'REST API'],
    image: '/project-devblog.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Spotify Stats',
    description:
      'Music analytics interface visualizing listening history and top artists with polished card-driven components.',
    stack: ['React', 'Chart UI', 'SCSS'],
    image: '/project-spotify.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
]

export const contactLinks = [
  {
    label: 'Email',
    value: 'andrew.chumakov.dev@gmail.com',
    href: 'mailto:andrew.chumakov.dev@gmail.com',
    icon: Mail,
  },
  {
    label: 'Telegram',
    value: '@andrew_chumakov',
    href: 'https://t.me/andrew_chumakov',
    icon: Send,
  },
  {
    label: 'LinkedIn',
    value: 'Andrew Chumakov',
    href: 'https://www.linkedin.com/',
    icon: BriefcaseBusiness,
  },
  {
    label: 'GitHub',
    value: 'github.com/chumakov-andrew',
    href: 'https://github.com/',
    icon: UserRound,
  },
]
