import { useState } from 'react'
import { ApiError, login, write, type WriteContent } from '../../data/api'
import { AboutEditor } from './AboutEditor'
import { BlogEditor } from './BlogEditor'
import { Feedback, Field } from './EditorControls'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'
import { UpdatesEditor } from './UpdatesEditor'

type Session =
  | { status: 'signed-out' | 'expired' }
  | { status: 'signed-in'; accessToken: string }

const editors = [
  { label: 'Про мене', Editor: AboutEditor },
  { label: 'Блог', Editor: BlogEditor },
  { label: 'Оновлення', Editor: UpdatesEditor },
]

function LoginForm({ expired, onLogin }: { expired: boolean; onLogin: (accessToken: string) => void }) {
  const [password, setPassword] = useState('')
  const action = useAction()

  return (
    <form className="max-w-md space-y-4" onSubmit={(event) => {
      event.preventDefault()
      void action.run(async () => {
        try {
          onLogin(await login(password))
        } catch (error) {
          if (error instanceof ApiError && error.status === 401) {
            throw new Error('Неправильний пароль')
          }
          if (error instanceof ApiError && error.status === 429) {
            const wait = error.retryAfter === null ? '' : `. Час очікування — ${error.retryAfter} с.`
            throw new Error(`Забагато спроб. Спробуйте пізніше${wait}`)
          }
          throw error
        }
      })
    }}>
      {expired && <p role="status" className="text-sm text-muted">Сесію завершено. Увійдіть повторно.</p>}
      <fieldset disabled={action.pending} className="space-y-4">
        <Field label="Пароль власника">
          <input className={fieldClass} type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
        </Field>
        <button type="submit" className={saveClass}>Увійти</button>
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}

export default function AdminPage() {
  const [session, setSession] = useState<Session>({ status: 'signed-out' })

  const writeContent: WriteContent = async (path, method, payload) => {
    if (session.status !== 'signed-in') throw new Error('Увійдіть, щоб зберегти зміни.')
    try {
      return await write(path, method, session.accessToken, payload)
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setSession((current) => current === session ? { status: 'expired' } : current)
      }
      throw error
    }
  }

  return (
    <div lang="uk" className="space-y-5" id="admin" tabIndex={-1}>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Керування портфоліо</h1>
        {session.status === 'signed-in' && (
          <button type="button" className={buttonClass} onClick={() => setSession({ status: 'signed-out' })}>Вийти</button>
        )}
      </header>
      {session.status === 'signed-in' ? editors.map(({ label, Editor }) => (
        <details key={label} className="rounded-xl border border-line bg-panel">
          <summary className="cursor-pointer px-4 py-3 font-semibold">{label}</summary>
          <div className="border-t border-line p-4"><Editor write={writeContent} /></div>
        </details>
      )) : <LoginForm expired={session.status === 'expired'} onLogin={(accessToken) => setSession({ status: 'signed-in', accessToken })} />}
    </div>
  )
}
