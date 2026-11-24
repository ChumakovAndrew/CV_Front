import { CircleDot, GitCommitHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../data/localization'
import type { Update } from '../data/api'
import { useApiContent } from '../data/useApiContent'
import { PublicContentStatus } from './PublicContentStatus'
import { SectionTitle } from './SectionTitle'

const categoryLabels = {
  working: 'У роботі',
  news: 'Що нового',
}

const filters = ['all', 'working', 'news'] as const

export function Updates({ standalone = false }: { standalone?: boolean }) {
  const { language, t } = useLanguage()
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  const result = useApiContent<{ items: Update[] }>('/updates')
  const updates = result.status === 'ready' ? result.data?.items ?? [] : []
  const entries = standalone && filter !== 'all'
    ? updates.filter(({ category }) => category === filter)
    : updates
  const title = t('Оновлення')
  const description = t('Над чим працюю та що змінилося в моїх проєктах.')

  return (
    <section id={standalone ? 'updates' : undefined} tabIndex={standalone ? -1 : undefined}>
      {standalone ? (
        <header className="border-b border-line">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted">{description}</p>
          <div role="group" aria-label={t('Фільтр оновлень')} className="mt-3 flex flex-wrap gap-x-4 gap-y-1 print:hidden">
            {filters.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                className="cursor-pointer py-1 text-sm text-link hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink"
                onClick={() => setFilter(value)}
              >
                {t(value === 'all' ? 'Усе' : categoryLabels[value])}
              </button>
            ))}
          </div>
        </header>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <SectionTitle title={title} description={description} />
          <a href="#updates" className="text-sm text-link hover:underline print:hidden">{t('Усі оновлення')}</a>
        </div>
      )}
      {result.status !== 'ready' && <PublicContentStatus status={result.status} />}
      {result.status === 'ready' && <p role="status" className={entries.length ? 'sr-only' : 'mt-4 text-sm text-muted'}>
        {entries.length
          ? `${t('Записів')}: ${entries.length}`
          : t(filter === 'all' ? 'Оновлень поки немає.' : 'У цій категорії ще немає записів.')}
      </p>}
      <ol role="list" className="mt-5">
        {entries.map(({ id, date, category, text, href }) => {
          const { title, description, details, linkLabel } = text[language]
          const Icon = category === 'working' ? CircleDot : GitCommitHorizontal
          return (
            <li
              key={id}
              className="relative grid grid-cols-[1.375rem_minmax(0,1fr)] gap-x-2.5 pb-5 before:absolute before:inset-y-0 before:left-[0.65625rem] before:w-px before:bg-line first:before:top-3 last:pb-0 last:before:bottom-auto last:before:h-3 only:before:hidden print:break-inside-avoid"
            >
              <span className="relative grid size-[1.375rem] place-items-center rounded-full bg-topic text-muted">
                <Icon size={14} aria-hidden="true" />
              </span>
              <article className="grid min-w-0 gap-x-5 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
                <h3 className="text-sm font-semibold">{title}</h3>
                <time dateTime={date} className="text-xs text-muted sm:text-right">{dateFormat.format(new Date(date))}</time>
                <div className="space-y-1 sm:col-start-1">
                  <p className="text-sm leading-relaxed text-muted">{description}</p>
                  <p className="text-xs text-muted">{t(categoryLabels[category])}</p>
                  {details && (
                    <details className="text-sm">
                      <summary className="w-fit cursor-pointer text-link hover:underline">{t('Докладніше')}</summary>
                      <p className="mt-1 text-muted">{details}</p>
                    </details>
                  )}
                  {href && <a href={href} className="inline-block text-sm text-link hover:underline">{linkLabel ?? t('Відкрити посилання')}</a>}
                </div>
              </article>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
