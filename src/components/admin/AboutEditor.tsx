import { useState } from 'react'
import { ApiError, readOptional, type AboutDocument, type WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { useApiContent } from '../../data/useApiContent'
import { PublicContentStatus } from '../PublicContentStatus'
import { Feedback, MarkdownField, MarkdownFileField } from './EditorControls'
import { LanguageTabs } from './LanguageTabs'
import { readMarkdownFile } from './markdownFile'
import { saveClass, useAction } from './editorState'

type SaveProps = { write: WriteContent; onSave: () => void }
type TranslationProps = SaveProps & { locale: Language }

function AboutForm({ locale, initial, write, onSave }: TranslationProps & { initial: string }) {
  const [markdown, setMarkdown] = useState(initial)
  const [savedMarkdown, setSavedMarkdown] = useState(initial)
  const action = useAction()
  const { t } = useLanguage()
  const canSave = Boolean(markdown.trim()) && markdown !== savedMarkdown

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      void action.run(async () => {
        try {
          await write(`/about/${locale}`, 'PUT', markdown)
        } catch (error) {
          const tooLarge = error instanceof ApiError ? error.status === 413
            : error instanceof Error && error.message === 'Розмір Markdown перевищує 256 КіБ.'
          throw new Error(t(tooLarge ? 'Розмір Markdown перевищує 256 КіБ.' : 'Не вдалося зберегти сторінку.'))
        }
        setSavedMarkdown(markdown)
        onSave()
      }, t('Сторінку збережено.'))
    }}>
      {!savedMarkdown && <p className="text-sm text-muted">{t('Цієї мовної версії ще немає.')}</p>}
      <fieldset disabled={action.pending} className="space-y-4">
        <MarkdownFileField onFile={(file) => void action.run(async () => {
          const imported = await readMarkdownFile(file).catch((error: unknown) => {
            throw new Error(t(error instanceof Error ? error.message : 'Не вдалося прочитати файл.'))
          })
          setMarkdown(imported)
        })} />
        <MarkdownField value={markdown} onChange={setMarkdown} />
        <button className={saveClass} type="submit" disabled={!canSave}>{t('Зберегти')} ({locale.toUpperCase()})</button>
      </fieldset>
      <Feedback {...action} pendingLabel={t('Виконується запит…')} />
    </form>
  )
}

function AboutTranslation({ locale, write, onSave }: TranslationProps) {
  const content = useApiContent<AboutDocument>(`/about?locale=${locale}`, readOptional)
  if (content.status !== 'ready') return <PublicContentStatus status={content.status} />

  return <AboutForm locale={locale} initial={content.data?.contentLocale === locale ? content.data.markdown : ''} write={write} onSave={onSave} />
}

export default function AboutEditor({ write, onSave }: SaveProps) {
  const { language, t } = useLanguage()
  return (
    <LanguageTabs initialLocale={language} label={t('Мови сторінки')}>
      {locale => <AboutTranslation locale={locale} write={write} onSave={onSave} />}
    </LanguageTabs>
  )
}
