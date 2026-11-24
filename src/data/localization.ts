import { createContext, useContext } from 'react'

export type Language = 'uk' | 'en'

export function isLanguage(value: string | null): value is Language {
  return value === 'uk' || value === 'en'
}

const translations: Record<string, string> = {
  'Перемкнути на англійську': 'Switch to English',
  'Перемкнути на українську': 'Switch to Ukrainian',
  'Андрій Чумаков': 'Andrew Chumakov',
  'Фронтенд-розробник': 'Frontend Developer',
  'Профіль користувача': 'User profile',
  'Профіль': 'Profile',
  'Огляд': 'Overview',
  'Оновлення': 'Updates',
  'Фільтр оновлень': 'Filter updates',
  'Усе': 'All',
  'Записів': 'Entries',
  'У цій категорії ще немає записів.': 'There are no updates in this category yet.',
  'Усі оновлення': 'All updates',
  'Над чим працюю та що змінилося в моїх проєктах.': 'What I am working on and what has changed in my projects.',
  'У роботі': 'In progress',
  'Що нового': 'What’s new',
  'Оновлень поки немає.': 'There are no updates yet.',
  'Докладніше': 'Details',
  'Відкрити посилання': 'Open link',
  'Проєкти': 'Projects',
  'Перейти до вмісту': 'Skip to content',
  'Розділи портфоліо': 'Portfolio sections',
  'Відкрити меню': 'Open menu',
  'Закрити меню': 'Close menu',
  'Увімкнути світлу тему': 'Switch to light theme',
  'Увімкнути темну тему': 'Switch to dark theme',
  'Відкритий до пропозицій': 'Open to Work',
  'Вибрані проєкти': 'Featured Projects',
  'Усі проєкти': 'All projects',
  'Демо': 'Demo',
  'Вихідний код': 'Source code',
  'Панель для відстеження завдань і звичок, планування щоденних справ та оцінки прогресу.': 'A dashboard for tracking tasks and habits, planning daily routines and measuring progress.',
  'Прототип платформи для розробників із попереднім переглядом статей, фільтрами за тегами та зручним режимом читання.': 'A developer publishing platform prototype with article previews, tag filters and a reading view.',
  'Інтерфейс музичної аналітики з історією прослуховувань і найпопулярнішими виконавцями у вигляді карток.': 'A music analytics interface with cards for listening history and top artists.',
  'Інтерфейси для графіків': 'Chart UI',
  'Основні технології': 'Core technologies',
  'Поглиблюю знання': 'Currently learning',
  'Знайомий із': 'Familiar with',
  'Адаптивний дизайн': 'Responsive design',
  'Інтеграція API': 'API integration',
  'Інформація': 'Info',
  'Про мене': 'About',
  'Блог': 'Blog',
  'Увійти': 'Sign in',
  'Вийти': 'Sign out',
  'Вхід власника': 'Owner sign-in',
  'Закрити': 'Close',
  'Додати статтю': 'Add article',
  'Редагувати': 'Edit',
  'Працюю над перекладом статті.': 'I’m working on the translation.',
  'Додати переклад': 'Add translation',
  'Інший переклад': 'Other translation',
  'Видалити статтю': 'Delete article',
  'Видалити статтю з усіма перекладами?': 'Delete this article and all its translations?',
  'Усі статті': 'All articles',
  'Завантаження…': 'Loading…',
  'Не вдалося завантажити вміст.': 'Could not load content.',
  'Сторінку ще не створено.': 'This page has not been created yet.',
  'Статей поки немає.': 'No articles yet.',
  'Статтю не знайдено': 'Article not found',
  'Контакти': 'Contact',
  'Розробляю інтерфейси на React': 'I build interfaces with React',
  'Вивчаю TypeScript і поглиблюю знання архітектури фронтенду': 'I study TypeScript and deepen my frontend architecture skills',
  'Розвиваю навички на власних проєктах': 'I build skills through personal projects',
  'Розглядаю вакансії фронтенд-розробника початкового рівня': 'I am open to junior frontend roles',
}

export function translate(language: Language, text: string): string {
  return language === 'uk' ? text : translations[text] ?? text
}

export const LanguageContext = createContext<Language>('uk')

export function useLanguage() {
  const language = useContext(LanguageContext)
  return { language, t: (text: string) => translate(language, text) }
}
