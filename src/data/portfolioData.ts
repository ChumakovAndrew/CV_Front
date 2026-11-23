import {
  Code2,
  FolderGit2,
  BookOpen,
  Layers3,
  Rocket,
  UserRound,
  GitCommitHorizontal,
} from 'lucide-react'

export const navLinks = [
  { label: 'Оновлення', href: '#updates', icon: GitCommitHorizontal },
  { label: 'Проєкти', href: '#projects', icon: FolderGit2 },
  { label: 'Блог', href: '#blog', icon: BookOpen },
  { label: 'Про мене', href: '#about', icon: UserRound },
]

export const aboutHighlights = [
  'Розробляю інтерфейси на React',
  'Вивчаю TypeScript і поглиблюю знання архітектури фронтенду',
  'Розвиваю навички на власних проєктах',
  'Розглядаю вакансії фронтенд-розробника початкового рівня',
]

export const techCards = [
  {
    learning: false,
    title: 'Основні технології',
    icon: Code2,
    skills: ['HTML / CSS', 'JavaScript', 'React', 'Git'],
  },
  {
    learning: true,
    title: 'Поглиблюю знання',
    icon: Rocket,
    skills: ['TypeScript', 'Redux', 'Адаптивний дизайн', 'Інтеграція API'],
  },
  {
    learning: false,
    title: 'Знайомий із',
    icon: Layers3,
    skills: ['SCSS', 'Bootstrap', 'Vite', 'Figma'],
  },
]

export const projects = [
  {
    title: 'MicroCycle Tracker',
    description:
      'Панель для відстеження завдань і звичок, планування щоденних справ та оцінки прогресу.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    image: '/project-microcycle.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'DevBlog Hub',
    description:
      'Прототип платформи для розробників із попереднім переглядом статей, фільтрами за тегами та зручним режимом читання.',
    stack: ['React', 'Vite', 'REST API'],
    image: '/project-devblog.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Spotify Stats',
    description:
      'Інтерфейс музичної аналітики з історією прослуховувань і найпопулярнішими виконавцями у вигляді карток.',
    stack: ['React', 'Інтерфейси для графіків', 'SCSS'],
    image: '/project-spotify.svg',
    demoUrl: '#',
    githubUrl: '#',
  },
]
