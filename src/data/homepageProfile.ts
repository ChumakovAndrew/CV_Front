import type { HomepageProfile, ProfileContacts } from './api'
import { translate, type Language } from './localization'
import { aboutHighlights } from './portfolioData'

function defaultProfileText(language: Language) {
  return {
    name: translate(language, 'Андрій Чумаков'),
    role: translate(language, 'Фронтенд-розробник'),
    status: translate(language, 'Відкритий до пропозицій'),
  }
}

export const defaultHomepageHighlights = {
  uk: aboutHighlights.map(item => translate('uk', item)),
  en: aboutHighlights.map(item => translate('en', item)),
}

export const defaultHomepageProfile: HomepageProfile = {
  text: { uk: defaultProfileText('uk'), en: defaultProfileText('en') },
  contacts: {
    email: 'andrew.chumakov.dev@gmail.com',
    telegram: 'https://t.me/andrew_chumakov',
    linkedin: '',
    github: '',
    gitlab: 'https://gitlab.com/ChumakovAndrew',
  },
}

export const contactLabels = {
  email: 'Email',
  telegram: 'Telegram',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  gitlab: 'GitLab',
} satisfies Record<keyof ProfileContacts, string>
