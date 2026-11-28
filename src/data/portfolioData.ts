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
  { label: 'Про мене', href: '#about', icon: UserRound },
  { label: 'Оновлення', href: '#updates', icon: GitCommitHorizontal },
  { label: 'Проєкти', href: '#projects', icon: FolderGit2 },
  { label: 'Блог', href: '#blog', icon: BookOpen },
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
