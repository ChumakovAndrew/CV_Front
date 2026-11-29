import { ChevronRight } from 'lucide-react'
import { lazy, Suspense, useId, useState } from 'react'
import { useLanguage } from '../data/localization'
import { read, type Update, type WriteContent } from '../data/api'
import { useApiContent } from '../data/useApiContent'
import { Feedback } from './admin/EditorControls'
import { useAction } from './admin/editorState'
import { Modal } from './Modal'
import { PublicContentStatus } from './PublicContentStatus'
import { SectionTitle } from './SectionTitle'
import { timelineIcon } from './updateIcons'

const categoryLabels = {
  working: 'У роботі',
  news: 'Що нового',
}

const filters = ['all', 'working', 'news'] as const

const UpdatesEditor = lazy(() => import('./admin/UpdatesEditor'))

function UpdateActions({ details, href, linkLabel, inline }: {
  details?: string
  href?: string | null
  linkLabel?: string
  inline: boolean
}) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const link = href && <a href={href} className="inline-block text-sm text-link hover:underline">{linkLabel ?? t('Відкрити посилання')}</a>

  if (inline && details && href) {
    return (
      <div className="space-y-1 text-sm">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="inline-flex cursor-pointer items-center gap-1 text-link hover:underline"
            onClick={() => setExpanded(current => !current)}
          >
            <ChevronRight size={12} aria-hidden="true" className={expanded ? 'rotate-90' : undefined} />
            {t('Докладніше')}
          </button>
          {link}
        </div>
        <p id={detailsId} hidden={!expanded} className="text-muted">{details}</p>
      </div>
    )
  }

  return (
    <>
      {details && (
        <details className="text-sm">
          <summary className="w-fit cursor-pointer text-link hover:underline">{t('Докладніше')}</summary>
          <p className="mt-1 text-muted">{details}</p>
        </details>
      )}
      {link}
    </>
  )
}

export function Updates({ standalone = false, write }: { standalone?: boolean; write?: WriteContent }) {
  const { language, t } = useLanguage()
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  const [revision, setRevision] = useState(0)
  const [editor, setEditor] = useState<{ update: Update | null } | null>(null)
  const action = useAction()
  if (!write && editor) setEditor(null)
  const result = useApiContent<{ items: Update[] }>('/updates', read, revision)
  const updates = result.status === 'ready' ? result.data?.items ?? [] : []
  const entries = standalone
    ? (filter === 'all' ? updates : updates.filter(({ category }) => category === filter))
    : updates.slice(0, 2)
  const title = t('Оновлення')
  const description = t('Над чим працюю та що змінилося в моїх проєктах.')

  return (
    <section id={standalone ? 'updates' : undefined} tabIndex={standalone ? -1 : undefined}>
      {standalone ? (
        <header className="border-b border-line">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {write && (
              <button type="button" className="cv-button print:hidden" disabled={action.pending} onClick={() => setEditor({ update: null })}>
                {t('Додати оновлення')}
              </button>
            )}
          </div>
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
      {write && <Feedback {...action} pendingLabel={t('Виконується запит…')} />}
      <ol role="list" className="mt-5">
        {entries.map((entry) => {
          const { id, date, category, text, href, icon } = entry
          const { title, description, details, linkLabel } = text[language]
          const Icon = timelineIcon(category, icon)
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
                <div className={`space-y-1 text-xs text-muted sm:text-right ${standalone ? '' : 'sm:row-span-2 sm:self-start'}`}>
                  <time dateTime={date} className="block">{dateFormat.format(new Date(date))}</time>
                  {!standalone && <p>{t(categoryLabels[category])}</p>}
                </div>
                <div className="min-w-0 space-y-1 sm:col-start-1">
                  {(standalone || !(details || href)) && (
                    <p className={`text-sm leading-relaxed text-muted ${standalone ? '' : 'truncate'}`}>{description}</p>
                  )}
                  {standalone && <p className="text-xs text-muted">{t(categoryLabels[category])}</p>}
                  <UpdateActions details={details} href={href} linkLabel={linkLabel} inline={!standalone} />
                </div>
                {standalone && write && (
                  <div className="flex flex-wrap gap-x-4 gap-y-2 sm:col-span-2 print:hidden">
                    <button type="button" className="text-sm text-link hover:underline" disabled={action.pending} onClick={() => setEditor({ update: entry })}>
                      {t('Редагувати')}
                    </button>
                    <button type="button" className="text-sm text-link hover:underline" disabled={action.pending} onClick={() => {
                      if (!window.confirm(`${t('Видалити це оновлення?')}
${title}`)) return
                      void action.run(async () => {
                        try {
                          await write(`/updates/${encodeURIComponent(id)}`, 'DELETE')
                        } catch {
                          throw new Error(t('Не вдалося видалити оновлення.'))
                        }
                        setRevision(current => current + 1)
                      }, t('Оновлення видалено.'))
                    }}>{t('Видалити')}</button>
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ol>
      {standalone && write && editor && (
        <Modal wide title={t(editor.update ? 'Редагувати оновлення' : 'Додати оновлення')} onClose={() => setEditor(null)}>
          <Suspense fallback={<PublicContentStatus status="loading" />}>
            <UpdatesEditor selected={editor.update} write={write} onSave={(category) => {
              setEditor(null)
              if (filter !== 'all' && filter !== category) setFilter(category)
              setRevision(current => current + 1)
            }} />
          </Suspense>
        </Modal>
      )}
    </section>
  )
}
