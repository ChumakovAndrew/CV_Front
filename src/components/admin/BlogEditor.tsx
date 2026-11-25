import { useState } from 'react'
import { ApiError, type Article, type ArticleTranslation, type CreatedArticle, type WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { readArticleFile } from './articleUpload'
import { Feedback, Field, MarkdownField, MarkdownFileField } from './EditorControls'
import { LanguageTabs } from './LanguageTabs'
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
  const action = useAction()
  const { t } = useLanguage()
  const canSave = slug ? drafts[locale].title.trim() : drafts.uk.title.trim() && drafts.en.title.trim()

  function updateDraft(language: Language, fields: Partial<Draft>) {
    setDrafts(current => ({ ...current, [language]: { ...current[language], ...fields } }))
  }

  function renderFields(language: Language) {
    const draft = drafts[language]
    return (
      <fieldset className="space-y-4 rounded-md border border-line p-3">
        {slug && <legend className="px-1 font-semibold">{t(languages[language])}</legend>}
        <MarkdownFileField onFile={(file) => void action.run(async () => {
          const imported = await readArticleFile(file).catch((error: unknown) => {
            throw new Error(t(error instanceof Error ? error.message : 'Не вдалося прочитати файл.'))
          })
          updateDraft(language, {
            title: imported.title || draft.title,
            summary: imported.summary || draft.summary,
            markdown: imported.markdown,
          })
        })} />
        <Field label={t('Назва')}>
          <input className={fieldClass} required value={draft.title} onChange={(event) => updateDraft(language, { title: event.target.value })} />
        </Field>
        <Field label={t('Короткий опис')}>
          <textarea className={fieldClass} value={draft.summary} onChange={(event) => updateDraft(language, { summary: event.target.value })} />
        </Field>
        <MarkdownField required={false} value={draft.markdown} onChange={(markdown) => updateDraft(language, { markdown })} />
      </fieldset>
    )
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
        {slug ? renderFields(locale) : (
          <>
            <p className="text-sm text-muted">{t('Заголовок потрібен для обох мов.')}</p>
            <LanguageTabs initialLocale={locale} label={t('Мови статті')}>{renderFields}</LanguageTabs>
          </>
        )}
        <button className={saveClass} type="submit" disabled={!canSave}>{t('Зберегти статтю')}</button>
      </fieldset>
      <Feedback {...action} pendingLabel={t('Виконується запит…')} />
    </form>
  )
}
