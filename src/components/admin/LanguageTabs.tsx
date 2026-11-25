import { useId, useState, type ReactNode } from 'react'
import { useLanguage, type Language } from '../../data/localization'

const languageLabels = { uk: 'Українська (UK)', en: 'Англійська (EN)' }

export function LanguageTabs({ initialLocale, label, children }: {
  initialLocale: Language
  label: string
  children: (locale: Language) => ReactNode
}) {
  const [activeLocale, setActiveLocale] = useState(initialLocale)
  const tabsId = useId()
  const { t } = useLanguage()
  const otherLocale = initialLocale === 'uk' ? 'en' : 'uk'
  const locales = [initialLocale, otherLocale] as const

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 border-b border-line pb-2">
        {locales.map(locale => (
          <button
            key={locale}
            id={`${tabsId}-tab-${locale}`}
            type="button"
            role="tab"
            aria-selected={locale === activeLocale}
            aria-controls={`${tabsId}-panel-${locale}`}
            tabIndex={locale === activeLocale ? 0 : -1}
            className="rounded-md border border-transparent px-3 py-2 text-sm text-muted hover:bg-control-hover aria-selected:border-line aria-selected:bg-canvas aria-selected:font-semibold aria-selected:text-ink"
            onClick={() => setActiveLocale(locale)}
            onKeyDown={(event) => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              const next = event.key === 'Home' ? initialLocale : event.key === 'End' ? otherLocale : locale === 'uk' ? 'en' : 'uk'
              setActiveLocale(next)
              document.getElementById(`${tabsId}-tab-${next}`)?.focus()
            }}
          >
            {t(languageLabels[locale])}
          </button>
        ))}
      </div>
      {locales.map(locale => (
        <div
          key={locale}
          id={`${tabsId}-panel-${locale}`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${locale}`}
          hidden={locale !== activeLocale}
        >
          {children(locale)}
        </div>
      ))}
    </div>
  )
}
