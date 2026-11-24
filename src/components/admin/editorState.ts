import { useState } from 'react'

export function useAction() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  async function run(action: () => Promise<void>, success = '') {
    setPending(true)
    setError('')
    setStatus('')
    try {
      await action()
      setStatus(success)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Сталася помилка.')
    } finally {
      setPending(false)
    }
  }
  return { pending, error, status, run }
}

export const fieldClass = 'w-full rounded-md border border-line bg-canvas px-3 py-2 text-ink'
export const buttonClass = 'rounded-md border border-line px-4 py-2 font-semibold hover:bg-control-hover disabled:opacity-50'
export const saveClass = 'rounded-md bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-hover disabled:opacity-50'
