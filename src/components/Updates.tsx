import { CircleDot, GitCommitHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../data/localization'
import { updates, type UpdateCategory } from '../data/updates'
import { SectionTitle } from './SectionTitle'

const categories = [
  { value: 'all', label: 'Усе' },
  { value: 'working', label: 'У роботі' },
  { value: 'news', label: 'Що нового' },
] as const

const categoryLabels = {
  working: 'У роботі',
  news: 'Що нового',
}

const sortedUpdates = [...updates].sort((first, second) => second.date.localeCompare(first.date))

export function Updates() {
  const { language, t } = useLanguage()
  const [filter, setFilter] = useState<'all' | UpdateCategory>('all')
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  const visibleUpdates = sortedUpdates.filter(({ category }) => filter === 'all' || category === filter)

  return (
    <section id="updates" tabIndex={-1} className="relative">
      <span id="experience" className="absolute top-0" tabIndex={-1} />
      <SectionTitle title={t('Оновлення')} description={t('Над чим працюю та що змінилося в моїх проєктах.')} />
      <div role="group" aria-label={t('Фільтр оновлень')} className="mt-4 flex flex-wrap gap-2 border-b border-line pb-3 print:hidden">
        {categories.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            className="cv-button aria-pressed:border-accent aria-pressed:bg-topic"
            onClick={() => setFilter(value)}
          >
            {t(label)}
          </button>
        ))}
      </div>
      <p role="status" className={visibleUpdates.length ? 'sr-only' : 'py-5 text-sm text-muted'}>
        {visibleUpdates.length
          ? `${t('Записів')}: ${visibleUpdates.length}`
          : t('У цій категорії ще немає записів.')}
      </p>
      <ol className="relative mt-4 space-y-4 before:absolute before:inset-y-3 before:left-3 before:w-px before:bg-line">
        {visibleUpdates.map(({ id, date, category, text, href }) => {
          const { title, description, details, linkLabel } = text[language]
          const Icon = category === 'working' ? CircleDot : GitCommitHorizontal
          return (
            <li key={id} className="relative flex items-start gap-3 print:break-inside-avoid">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-topic text-accent">
                <Icon size={15} aria-hidden="true" />
              </span>
              <article className="min-w-0 flex-1 pb-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <time dateTime={date} className="shrink-0 text-xs text-muted">{dateFormat.format(new Date(date))}</time>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                <p className="mt-1 text-xs font-medium text-muted">{t(categoryLabels[category])}</p>
                {details && (
                  <details className="mt-2 text-sm">
                    <summary className="w-fit cursor-pointer text-link hover:underline">{t('Докладніше')}</summary>
                    <p className="mt-1 text-muted">{details}</p>
                  </details>
                )}
                {href && <a href={href} className="mt-2 inline-block text-sm text-link hover:underline">{linkLabel ?? t('Відкрити посилання')}</a>}
              </article>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
