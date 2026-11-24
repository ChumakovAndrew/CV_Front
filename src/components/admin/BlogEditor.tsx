import { useState } from 'react'
import { stringify } from 'yaml'
import type { Language } from '../../data/localization'
import { read, readOptional, type WriteContent, type Article, type ArticleSummary } from '../../data/api'
import { readArticleFile } from './articleUpload'
import { Feedback, Field, LocaleField, MarkdownField } from './EditorControls'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

const emptyDraft = { title: '', summary: '', markdown: '' }
const articlesPath = '/blog/articles'

export function BlogEditor({ write }: { write: WriteContent }) {
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null)
  const [locale, setLocale] = useState<Language>('uk')
  const [selected, setSelected] = useState<ArticleSummary | null>(null)
  const [draft, setDraft] = useState(emptyDraft)
  const [notice, setNotice] = useState('')
  const action = useAction()
  const articlePath = selected ? `${articlesPath}/${encodeURIComponent(selected.slug)}` : articlesPath
  const options = selected && !articles?.some(({ slug }) => slug === selected.slug)
    ? [selected, ...(articles ?? [])]
    : articles
  const canSave = Boolean(draft.title.trim() && draft.summary.trim() && draft.markdown.trim())

  function clearDraft() {
    setDraft(emptyDraft)
    setNotice('')
  }

  function loadTranslation() {
    void action.run(async () => {
      const article = await readOptional<Article>(`${articlePath}?locale=${locale}`)
      setDraft(article?.contentLocale === locale ? article : emptyDraft)
      setNotice(article
        ? article.contentLocale === locale ? '' : `Доступна лише версія ${article.contentLocale}. Можна завантажити версію ${locale}.`
        : 'Статтю не знайдено.')
    })
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      void action.run(async () => {
        const metadata = stringify({ title: draft.title.trim(), summary: draft.summary.trim() })
        const response = await write(`${articlePath}/${locale}`, selected ? 'PUT' : 'POST', `---\n${metadata}---\n${draft.markdown}`)
        const saved: Article = await response.json()
        setSelected(saved)
        setArticles(null)
        setNotice('')
      }, 'Статтю збережено.')
    }}>
      <fieldset disabled={action.pending} className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <LocaleField value={locale} onChange={(next) => {
            setLocale(next)
            clearDraft()
            setArticles(null)
          }} />
          <button className={buttonClass} type="button" onClick={() => void action.run(async () => {
            const { items } = await read<{ items: ArticleSummary[] }>(`${articlesPath}?locale=${locale}`)
            setArticles(items)
          })}>Завантажити список статей</button>
        </div>
        {articles?.length === 0 && <p className="text-sm text-muted">Ще немає статей.</p>}
        {!!options?.length && (
          <Field label="Стаття">
            <select className={fieldClass} value={selected?.slug ?? ''} onChange={(event) => {
              setSelected(options.find(({ slug }) => slug === event.target.value) ?? null)
              clearDraft()
            }}>
              <option value="">Нова стаття</option>
              {options.map((article) => <option key={article.slug} value={article.slug}>{article.title} · {article.date}</option>)}
            </select>
          </Field>
        )}
        {selected && <button className={buttonClass} type="button" onClick={loadTranslation}>Завантажити збережений переклад</button>}
        {notice && <p className="text-sm text-muted">{notice}</p>}
        <Field label="Файл Markdown">
          <input className={fieldClass} type="file" accept=".md" onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) void action.run(async () => {
              setDraft(await readArticleFile(file))
              setNotice('')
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
        {selected && <a className="ml-4 text-link hover:underline" href={`#blog/${encodeURIComponent(selected.slug)}`}>Відкрити статтю</a>}
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}
