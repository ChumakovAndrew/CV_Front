import { useEffect, useState } from 'react'
import { read } from './api'

type Result<T> =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: T | null }

export function useApiContent<T>(
  path: string | null,
  load: (path: string, signal: AbortSignal) => Promise<T | null> = read<T>,
  revision = 0,
): Result<T> {
  const [response, setResponse] = useState<{ path: string | null; revision: number; result: Result<T> }>({
    path,
    revision,
    result: { status: 'loading' },
  })
  const current = response.path === path && response.revision === revision
  if (!current) setResponse({ path, revision, result: { status: 'loading' } })
  useEffect(() => {
    if (path === null) return
    const controller = new AbortController()
    void load(path, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResponse({ path, revision, result: { status: 'ready', data } })
      },
      () => {
        if (!controller.signal.aborted) setResponse({ path, revision, result: { status: 'error' } })
      },
    )
    return () => controller.abort()
  }, [load, path, revision])

  return current ? response.result : { status: 'loading' }
}
