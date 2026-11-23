import {
  BriefcaseBusiness,
  Code2,
  FolderGit2,
  Layers3,
  Mail,
  Rocket,
  Send,
  UserRound,
  GitCommitHorizontal,
} from 'lucide-react'

export const navLinks = [
  { label: 'Досвід', href: '#experience', icon: GitCommitHorizontal },
  { label: 'Проєкти', href: '#projects', icon: FolderGit2 },
  { label: 'Навички', href: '#skills', icon: Code2 },
  { label: 'Інформація', href: '#about', icon: UserRound },
  { label: 'Контакти', href: '#contact', icon: Mail },
]

export const portfolioMilestones = [
  {
    revision: 'd424e69',
    date: '2026-11-23',
    title: 'Профіль у стилі GitLab',
    description: 'Перебудував макет із бічною навігацією та окремою прокруткою панелі вмісту.',
  },
  {
    revision: 'f3d948b',
    date: '2026-11-23',
    title: 'Світла й темна теми',
    description: 'Додав перемикач тем із підтримкою системних налаштувань і збереженням вибору після перезавантаження.',
  },
  {
    revision: '83afe71',
    date: '2026-11-23',
    title: 'Запуск портфоліо',
    description: 'Створив портфоліо на React і TypeScript із розділами проєктів, навичок і контактів.',
  },
]

export const aboutHighlights = [
  'Розробляю інтерфейси на React',
  'Вивчаю TypeScript і поглиблюю знання архітектури фронтенду',
  'Розвиваю навички на власних проєктах',
  'Розглядаю вакансії фронтенд-розробника початкового рівня',
]

export const metadata = [
  { title: 'Місто', value: 'Київ' },
  { title: 'Країна', value: 'Україна' },
  { title: 'Статус', value: 'Відкритий до пропозицій' },
  { title: 'Формат роботи', value: 'Повна зайнятість / фриланс' },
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

export const contactLinks = [
  {
    label: 'Електронна пошта',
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
    value: 'Андрій Чумаков',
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
