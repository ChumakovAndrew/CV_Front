import type { Language } from './localization'

type UpdateText = {
  title: string
  description: string
  details?: string
  linkLabel?: string
}

export type UpdateCategory = 'working' | 'news'

type PortfolioUpdate = {
  id: string
  date: string
  category: UpdateCategory
  text: Record<Language, UpdateText>
  href?: string
}

export const updates: PortfolioUpdate[] = [
  {
    id: 'developer-dashboard',
    date: '2026-11-23',
    category: 'news',
    text: {
      uk: {
        title: 'Оновив профіль портфоліо',
        linkLabel: 'Переглянути проєкти',
        description: 'Додав перемикач мов, картки проєктів і версію CV для друку.',
        details: 'Тепер CV доступне українською й англійською, а вибрана мова зберігається після перезавантаження.',
      },
      en: {
        title: 'Updated the portfolio profile',
        linkLabel: 'View projects',
        description: 'Added a language selector, project cards, and a print layout for the CV.',
        details: 'The CV is now available in Ukrainian and English and remembers the selected language.',
      },
    },
    href: '#projects',
  },
  {
    id: 'profile-layout',
    date: '2026-11-23',
    category: 'news',
    text: {
      uk: {
        title: 'Переробив навігацію профілю',
        description: 'Додав бічне меню та прокрутку всередині панелі вмісту.',
      },
      en: {
        title: 'Redesigned profile navigation',
        description: 'Added a sidebar and an independently scrolling content panel.',
      },
    },
  },
]
