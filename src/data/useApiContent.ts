import { useEffect, useState } from 'react'
import { read } from './api'

type Result<T> =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: T | null }

export function useApiContent<T>(
  path: string | null,
  load: (path: string, signal: AbortSignal) => Promise<T | null> = read<T>,
): Result<T> {
  const [response, setResponse] = useState<{ path: string | null; result: Result<T> }>({
    path,
    result: { status: 'loading' },
  })
  if (response.path !== path) setResponse({ path, result: { status: 'loading' } })
  useEffect(() => {
    if (path === null) return
    const controller = new AbortController()
    void load(path, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResponse({ path, result: { status: 'ready', data } })
      },
      () => {
        if (!controller.signal.aborted) setResponse({ path, result: { status: 'error' } })
      },
    )
    return () => controller.abort()
  }, [load, path])

  return response.path === path ? response.result : { status: 'loading' }
}
