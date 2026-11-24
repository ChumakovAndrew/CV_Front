import { useEffect, useState } from 'react'
import { ApiError, login } from '../../data/api'
import { Feedback, Field } from './EditorControls'
import { fieldClass, saveClass, useAction } from './editorState'

export function LoginForm({ expired, onLogin }: { expired: boolean; onLogin: (accessToken: string) => void }) {
  const [password, setPassword] = useState('')
  const action = useAction()
  const [request, setRequest] = useState<AbortController | null>(null)
  useEffect(() => () => request?.abort(), [request])

  return (
    <form className="max-w-md space-y-4" onSubmit={(event) => {
      event.preventDefault()
      void action.run(async () => {
        const controller = new AbortController()
        setRequest(controller)
        try {
          const token = await login(password, controller.signal)
          if (!controller.signal.aborted) onLogin(token)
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
