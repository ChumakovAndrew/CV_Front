import { useLanguage } from '../data/localization'
import { contactLinks } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function ContactFooter() {
  const { t } = useLanguage()
  return (
    <footer id="contact" tabIndex={-1} className="rounded-lg border border-line p-4">
      <SectionTitle title={t('Співпраця')} />
      <p className="mt-1 text-sm text-muted">{t('Розглядаю пропозиції для фронтенд-розробників початкового рівня, фриланс і спільні проєкти.')}</p>
      <ul className="mt-3 grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
        {contactLinks.map(({ label, value, href, icon: Icon }) => (
          <li key={label} className="min-w-0">
            <a
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="flex h-full items-center gap-2 rounded-md px-2 py-2 hover:bg-topic"
            >
              <Icon size={18} aria-hidden="true" className="shrink-0 text-link" />
              <span className="min-w-0">
                <span className="block text-sm text-muted">{t(label)}</span>
                <span className="block break-words text-sm font-medium">{t(value)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-line pt-3 text-xs text-muted">© 2026 {t('Андрій Чумаков')}</p>
    </footer>
  )
}
