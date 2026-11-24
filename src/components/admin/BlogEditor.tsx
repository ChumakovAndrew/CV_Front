import { useState } from 'react'
import { stringify } from 'yaml'
import type { Language } from '../../data/localization'
import { read, readOptional, type WriteContent, type Article, type ArticleSummary } from '../../data/api'
import { Feedback, Field, LocaleField, MarkdownField } from './EditorControls'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

const emptyDraft = { title: '', summary: '', date: '', markdown: '' }

export function BlogEditor({ write }: { write: WriteContent }) {
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null)
  const [locale, setLocale] = useState<Language>('uk')
  const [slug, setSlug] = useState('')
  const [draft, setDraft] = useState(emptyDraft)
  const [notice, setNotice] = useState('')
  const [savedDate, setSavedDate] = useState('')
  const action = useAction()
  const validSlug = /^[a-z0-9-]{1,120}$/.test(slug)
  const articlePath = `/blog/articles/${encodeURIComponent(slug)}`

  function selectSlug(nextSlug: string) {
    setSlug(nextSlug)
    setSavedDate(articles?.find((article) => article.slug === nextSlug)?.date ?? '')
    setDraft(emptyDraft)
    setNotice('')
  }

  function load() {
    void action.run(async () => {
      const article = await readOptional<Article>(`${articlePath}?locale=${locale}`)
      setSavedDate(article?.date ?? '')
      setDraft(article?.contentLocale === locale ? article : emptyDraft)
      setNotice(article
        ? article.contentLocale === locale ? '' : `Доступна лише версія ${article.contentLocale}. Можна створити версію ${locale}.`
        : 'Стаття з таким slug ще не створена.')
    })
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      void action.run(async () => {
        const date = savedDate || draft.date
        const frontmatter = stringify({ title: draft.title, summary: draft.summary, date })
        await write(`${articlePath}/${locale}`, 'PUT', `---\n${frontmatter}---\n${draft.markdown}`)
        setSavedDate(date)
        setNotice('')
      }, 'Статтю збережено.')
    }}>
      <fieldset disabled={action.pending} className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <LocaleField value={locale} onChange={(next) => {
            setLocale(next)
            setDraft(emptyDraft)
            setNotice('')
            setArticles(null)
          }} />
          <button className={buttonClass} type="button" onClick={() => void action.run(async () => {
            const { items } = await read<{ items: ArticleSummary[] }>(`/blog/articles?locale=${locale}`)
            setArticles(items)
          })}>Завантажити список статей</button>
        </div>
        {articles?.length === 0 && <p className="text-sm text-muted">Ще немає статей.</p>}
        {!!articles?.length && (
          <Field label="Наявні статті">
            <select className={fieldClass} value={articles.some((article) => article.slug === slug) ? slug : ''} onChange={(event) => selectSlug(event.target.value)}>
              <option value="">Виберіть статтю</option>
              {articles.map((article) => <option key={article.slug} value={article.slug}>{article.title} ({article.slug})</option>)}
            </select>
          </Field>
        )}
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Slug (a–z, 0–9, дефіс)">
            <input className={fieldClass} required maxLength={120} pattern={"[a-z0-9\\-]+"} value={slug} onChange={(event) => selectSlug(event.target.value)} />
          </Field>
          <button className={buttonClass} type="button" disabled={!validSlug} onClick={load}>Завантажити статтю</button>
        </div>
        {notice && <p className="text-sm text-muted">{notice}</p>}
        <Field label="Назва">
          <input className={fieldClass} required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
        </Field>
        <Field label="Короткий опис">
          <textarea className={fieldClass} required value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} />
        </Field>
        <Field label="Дата">
          <input className={fieldClass} type="date" required readOnly={Boolean(savedDate)} value={savedDate || draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} />
        </Field>
        <MarkdownField value={draft.markdown} onChange={(markdown) => setDraft({ ...draft, markdown })} />
        <button className={saveClass} type="submit" disabled={!validSlug}>Зберегти статтю</button>
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}
