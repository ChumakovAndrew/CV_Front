import type { WriteContent } from '../../data/api'
import { AboutEditor } from './AboutEditor'
import { buttonClass } from './editorState'
import { UpdatesEditor } from './UpdatesEditor'

const editors = [
  { label: 'Про мене', Editor: AboutEditor },
  { label: 'Оновлення', Editor: UpdatesEditor },
]

export default function AdminPage({ write, onLogin }: { write?: WriteContent; onLogin: () => void }) {
  return (
    <div lang="uk" className="space-y-5" id="admin" tabIndex={-1}>
      <h1 className="text-2xl font-bold">Керування портфоліо</h1>
      {write ? editors.map(({ label, Editor }) => (
        <details key={label} className="rounded-xl border border-line bg-panel">
          <summary className="cursor-pointer px-4 py-3 font-semibold">{label}</summary>
          <div className="border-t border-line p-4"><Editor write={write} /></div>
        </details>
      )) : <button type="button" className={buttonClass} onClick={onLogin}>Увійти</button>}
    </div>
  )
}
