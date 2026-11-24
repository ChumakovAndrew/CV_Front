import { useState } from 'react'
import { stringify } from 'yaml'
import type { Language } from '../../data/localization'
import { type WriteContent, type Article } from '../../data/api'
import { readArticleFile } from './articleUpload'
import { Feedback, Field, MarkdownField } from './EditorControls'
import { fieldClass, saveClass, useAction } from './editorState'

const emptyDraft = { title: '', summary: '', markdown: '' }
const articlesPath = '/blog/articles'

export function BlogEditor({ write, locale, slug, initial, onSave }: {
  write: WriteContent
  locale: Language
  slug?: string
  initial: Article | null
  onSave: (article: Article) => void
}) {
  const [draft, setDraft] = useState(initial?.contentLocale === locale ? initial : emptyDraft)
  const action = useAction()
  const articlePath = slug ? `${articlesPath}/${encodeURIComponent(slug)}` : articlesPath
  const canSave = Boolean(draft.title.trim() && draft.summary.trim() && draft.markdown.trim())

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      void action.run(async () => {
        const metadata = stringify({ title: draft.title.trim(), summary: draft.summary.trim() })
        const response = await write(`${articlePath}/${locale}`, slug ? 'PUT' : 'POST', `---
${metadata}---
${draft.markdown}`)
        onSave(await response.json())
      })
    }} lang="uk">
      <fieldset disabled={action.pending} className="space-y-4">
        <Field label="Файл Markdown">
          <input className={fieldClass} type="file" accept=".md" onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) void action.run(async () => {
              setDraft(await readArticleFile(file))
            })
          }} />
        </Field>
        <Field label="Назва">
          <input className={fieldClass} required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
        </Field>
        <Field label="Короткий опис">
          <textarea className={fieldClass} required value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} />
        </Field>
        <MarkdownField value={draft.markdown} onChange={(markdown) => setDraft({ ...draft, markdown })} />
        <button className={saveClass} type="submit" disabled={!canSave}>Зберегти статтю</button>
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}
