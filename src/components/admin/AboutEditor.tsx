import { useState } from 'react'
import type { Language } from '../../data/localization'
import { readOptional, type WriteContent, type AboutDocument } from '../../data/api'
import { Feedback, LocaleField, MarkdownField } from './EditorControls'
import { buttonClass, saveClass, useAction } from './editorState'

export function AboutEditor({ write }: { write: WriteContent }) {
  const [locale, setLocale] = useState<Language>('uk')
  const [markdown, setMarkdown] = useState('')
  const [notice, setNotice] = useState('')
  const action = useAction()

  function load() {
    void action.run(async () => {
      const document = await readOptional<AboutDocument>(`/about?locale=${locale}`)
      setMarkdown(document?.contentLocale === locale ? document.markdown : '')
      setNotice(document
        ? document.contentLocale === locale ? '' : `Доступна лише версія ${document.contentLocale}. Можна створити версію ${locale}.`
        : 'Сторінка ще не створена.')
    })
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      void action.run(async () => {
        await write(`/about/${locale}`, 'PUT', markdown)
        setNotice('')
      }, 'Сторінку збережено.')
    }}>
      <fieldset disabled={action.pending} className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <LocaleField value={locale} onChange={(next) => { setLocale(next); setMarkdown(''); setNotice('') }} />
          <button className={buttonClass} type="button" onClick={load}>Завантажити About</button>
        </div>
        {notice && <p className="text-sm text-muted">{notice}</p>}
        <MarkdownField value={markdown} onChange={setMarkdown} />
        <button className={saveClass} type="submit">Зберегти About</button>
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}
