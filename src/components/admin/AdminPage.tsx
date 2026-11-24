import { useState } from 'react'
import { AboutEditor } from './AboutEditor'
import { BlogEditor } from './BlogEditor'
import { Field } from './EditorControls'
import { fieldClass } from './editorState'
import { UpdatesEditor } from './UpdatesEditor'

export default function AdminPage() {
  const [token, setToken] = useState('')

  return (
    <div lang="uk" className="space-y-5" id="admin" tabIndex={-1}>
      <h1 className="text-2xl font-bold">Керування портфоліо</h1>
      <Field label="Токен власника">
        <input className={fieldClass} type="password" autoComplete="off" value={token} onChange={(event) => setToken(event.target.value)} />
      </Field>
      {[
        { label: 'Про мене', Editor: AboutEditor },
        { label: 'Блог', Editor: BlogEditor },
        { label: 'Оновлення', Editor: UpdatesEditor },
      ].map(({ label, Editor }) => (
        <details key={label} className="rounded-xl border border-line bg-panel">
          <summary className="cursor-pointer px-4 py-3 font-semibold">{label}</summary>
          <div className="border-t border-line p-4"><Editor token={token} /></div>
        </details>
      ))}
    </div>
  )
}
