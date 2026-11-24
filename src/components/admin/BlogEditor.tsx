import { useId, useState } from 'react'
import { ApiError, type Article, type ArticleTranslation, type CreatedArticle, type WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { readArticleFile } from './articleUpload'
import { Feedback, Field, MarkdownField } from './EditorControls'
import { fieldClass, saveClass, useAction } from './editorState'

type Draft = Pick<ArticleTranslation, 'title' | 'summary' | 'markdown'>
const emptyDraft: Draft = { title: '', summary: '', markdown: '' }
const articlesPath = '/blog/articles'
const languages = { uk: 'Українська (UK)', en: 'Англійська (EN)' }

function draftFrom({ title, summary, markdown }: Draft): Draft {
  return { title, summary, markdown }
}

export function BlogEditor({ write, locale, slug, initial, onSave }: {
  write: WriteContent
  locale: Language
  slug?: string
  initial: Article | null
  onSave: (article: Article) => void
}) {
  const [drafts, setDrafts] = useState<Record<Language, Draft>>(() => ({
    uk: emptyDraft,
    en: emptyDraft,
    [locale]: initial?.contentLocale === locale ? draftFrom(initial) : emptyDraft,
  }))
  const [activeLocale, setActiveLocale] = useState(locale)
  const tabsId = useId()
  const action = useAction()
  const { t } = useLanguage()
  const otherLocale = locale === 'uk' ? 'en' : 'uk'
  const activeLocales: Language[] = slug ? [locale] : [locale, otherLocale]
  const canSave = activeLocales.every(language => drafts[language].title.trim())

  function updateDraft(language: Language, fields: Partial<Draft>) {
    setDrafts(current => ({ ...current, [language]: { ...current[language], ...fields } }))
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      void action.run(async () => {
        try {
          if (slug) {
            const response = await write(`${articlesPath}/${encodeURIComponent(slug)}/${locale}`, 'PUT', drafts[locale])
            onSave(await response.json())
            return
          }
          const response = await write(articlesPath, 'POST', { translations: drafts })
          const saved: CreatedArticle = await response.json()
          onSave({ slug: saved.slug, date: saved.date, contentLocale: locale, ...saved.translations[locale] })
        } catch (error) {
          if (error instanceof ApiError && error.status === 413) throw new Error(t('Розмір перекладу перевищує 256 КіБ.'))
          throw new Error(t('Не вдалося зберегти статтю.'))
        }
      })
    }}>
      <p className="text-sm text-muted">{t('Якщо залишити Markdown порожнім, у блозі з’явиться повідомлення про переклад.')}</p>
      <fieldset disabled={action.pending} className="space-y-4">
        {!slug && (
          <>
            <p className="text-sm text-muted">{t('Заголовок потрібен для обох мов.')}</p>
            <div role="tablist" aria-label={t('Мови статті')} className="flex flex-wrap gap-2 border-b border-line pb-2">
              {activeLocales.map(language => (
                <button
                  key={language}
                  id={`${tabsId}-tab-${language}`}
                  type="button"
                  role="tab"
                  aria-selected={language === activeLocale}
                  aria-controls={`${tabsId}-panel-${language}`}
                  tabIndex={language === activeLocale ? 0 : -1}
                  className="rounded-md border border-transparent px-3 py-2 text-sm text-muted hover:bg-control-hover aria-selected:border-line aria-selected:bg-canvas aria-selected:font-semibold aria-selected:text-ink"
                  onClick={() => setActiveLocale(language)}
                  onKeyDown={(event) => {
                    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                    event.preventDefault()
                    const next = event.key === 'Home' ? locale : event.key === 'End' ? otherLocale : language === 'uk' ? 'en' : 'uk'
                    setActiveLocale(next)
                    document.getElementById(`${tabsId}-tab-${next}`)?.focus()
                  }}
                >
                  {t(languages[language])}
                </button>
              ))}
            </div>
          </>
        )}
        {activeLocales.map(language => {
          const draft = drafts[language]
          return (
            <div
              key={language}
              id={slug ? undefined : `${tabsId}-panel-${language}`}
              role={slug ? undefined : 'tabpanel'}
              aria-labelledby={slug ? undefined : `${tabsId}-tab-${language}`}
              hidden={language !== activeLocale}
            >
              <fieldset className="space-y-4 rounded-md border border-line p-3">
                {slug && <legend className="px-1 font-semibold">{t(languages[language])}</legend>}
                <Field label={t('Файл Markdown')}>
                  <input className={fieldClass} type="file" accept=".md" onChange={(event) => {
                    const file = event.target.files?.[0]
                    event.target.value = ''
                    if (file) void action.run(async () => {
                      const imported = await readArticleFile(file).catch((error: unknown) => {
                        throw new Error(t(error instanceof Error ? error.message : 'Не вдалося прочитати файл.'))
                      })
                      updateDraft(language, {
                        title: imported.title || draft.title,
                        summary: imported.summary || draft.summary,
                        markdown: imported.markdown,
                      })
                    })
                  }} />
                </Field>
                <Field label={t('Назва')}>
                  <input className={fieldClass} required value={draft.title} onChange={(event) => updateDraft(language, { title: event.target.value })} />
                </Field>
                <Field label={t('Короткий опис')}>
                  <textarea className={fieldClass} value={draft.summary} onChange={(event) => updateDraft(language, { summary: event.target.value })} />
                </Field>
                <MarkdownField required={false} value={draft.markdown} onChange={(markdown) => updateDraft(language, { markdown })} />
              </fieldset>
            </div>
          )
        })}
        <button className={saveClass} type="submit" disabled={!canSave}>{t('Зберегти статтю')}</button>
      </fieldset>
      <Feedback {...action} pendingLabel={t('Виконується запит…')} />
    </form>
  )
}
