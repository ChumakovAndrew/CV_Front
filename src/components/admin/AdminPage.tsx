import type { WriteContent } from '../../data/api'
import { buttonClass } from './editorState'
import { UpdatesEditor } from './UpdatesEditor'

export default function AdminPage({ write, onLogin }: { write?: WriteContent; onLogin: () => void }) {
  return (
    <div lang="uk" className="space-y-5" id="admin" tabIndex={-1}>
      <h1 className="text-2xl font-bold">Керування портфоліо</h1>
      {write ? (
        <details className="rounded-xl border border-line bg-panel">
          <summary className="cursor-pointer px-4 py-3 font-semibold">Оновлення</summary>
          <div className="border-t border-line p-4"><UpdatesEditor write={write} /></div>
        </details>
      ) : <button type="button" className={buttonClass} onClick={onLogin}>Увійти</button>}
    </div>
  )
}
