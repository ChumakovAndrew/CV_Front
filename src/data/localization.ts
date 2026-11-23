import { createContext, useContext } from 'react'

export const languageOptions = [
  { code: 'uk', label: 'Українська' },
  { code: 'en', label: 'English' },
] as const

export type Language = (typeof languageOptions)[number]['code']

export function isLanguage(value: string | null): value is Language {
  return languageOptions.some(({ code }) => code === value)
}

const translations: Record<string, string> = {
  'Мова': 'Language',
  'Андрій Чумаков': 'Andrew Chumakov',
  'Фронтенд-розробник': 'Frontend Developer',
  'Профіль користувача': 'User profile',
  'Профіль': 'Profile',
  'Огляд': 'Overview',
  'Досвід': 'Experience',
  'Проєкти': 'Projects',
  'Навички': 'Skills',
  'Перейти до вмісту': 'Skip to content',
  'Розділи портфоліо': 'Portfolio sections',
  'Відкрити меню': 'Open menu',
  'Закрити меню': 'Close menu',
  'Увімкнути світлу тему': 'Switch to light theme',
  'Увімкнути темну тему': 'Switch to dark theme',
  'Відкритий до пропозицій': 'Open to Work',
  'Зв’язатися': 'Contact',
  'Контакти': 'Contact details',
  'Завантажити CV': 'Download CV',
  'Основні етапи розробки цього портфоліо.': 'Development milestones from this portfolio.',
  'Профіль у стилі GitLab': 'GitLab-inspired profile',
  'Перебудував макет із бічною навігацією та окремою прокруткою панелі вмісту.': 'Reworked the layout with sidebar navigation and an independently scrolling content panel.',
  'Світла й темна теми': 'Light and dark themes',
  'Додав перемикач тем із підтримкою системних налаштувань і збереженням вибору після перезавантаження.': 'Added a theme switcher that respects system settings and remembers the choice after reload.',
  'Запуск портфоліо': 'Portfolio launch',
  'Створив портфоліо на React і TypeScript із розділами проєктів, навичок і контактів.': 'Built a React and TypeScript portfolio with project, skills and contact sections.',
  'Вибрані проєкти': 'Featured Projects',
  'Демо': 'Demo',
  'Вихідний код': 'Source code',
  'Панель для відстеження завдань і звичок, планування щоденних справ та оцінки прогресу.': 'A dashboard for tracking tasks and habits, planning daily routines and measuring progress.',
  'Прототип платформи для розробників із попереднім переглядом статей, фільтрами за тегами та зручним режимом читання.': 'A developer publishing platform prototype with article previews, tag filters and a reading view.',
  'Інтерфейс музичної аналітики з історією прослуховувань і найпопулярнішими виконавцями у вигляді карток.': 'A music analytics interface with cards for listening history and top artists.',
  'Інтерфейси для графіків': 'Chart UI',
  'Технології': 'Tech Stack',
  'Основні технології': 'Core technologies',
  'Поглиблюю знання': 'Currently learning',
  'Знайомий із': 'Familiar with',
  'Адаптивний дизайн': 'Responsive design',
  'Інтеграція API': 'API integration',
  'Інформація': 'Info',
  'Інструменти й навички': 'Tools and skills',
  'Створюю адаптивні інтерфейси на React із сучасними інструментами фронтенд-розробки.': 'I build responsive interfaces with React and modern frontend tools.',
  'Розробляю інтерфейси на React': 'I build interfaces with React',
  'Вивчаю TypeScript і поглиблюю знання архітектури фронтенду': 'I study TypeScript and deepen my frontend architecture skills',
  'Розвиваю навички на власних проєктах': 'I build skills through personal projects',
  'Розглядаю вакансії фронтенд-розробника початкового рівня': 'I am open to junior frontend roles',
  'Місто': 'City',
  'Київ': 'Kyiv',
  'Країна': 'Country',
  'Україна': 'Ukraine',
  'Статус': 'Status',
  'Формат роботи': 'Employment type',
  'Повна зайнятість / фриланс': 'Full-time / freelance',
  'Англійська': 'English',
  'A2 (нижче середнього)': 'A2 (pre-intermediate)',
  'Співпраця': 'Let’s work together',
  'Розглядаю пропозиції для фронтенд-розробників початкового рівня, фриланс і спільні проєкти.': 'I am open to junior frontend roles, freelance work and collaboration.',
  'Електронна пошта': 'Email',
}

export function translate(language: Language, text: string): string {
  return language === 'uk' ? text : translations[text] ?? text
}

export const LanguageContext = createContext<Language>('uk')

export function useLanguage() {
  const language = useContext(LanguageContext)
  return { language, t: (text: string) => translate(language, text) }
}
