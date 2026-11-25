import { useCallback, useState } from 'react'
import { ApiError, readOriginalProfilePhoto, write, type WriteContent } from './api'

type Session =
  | { status: 'signed-out' | 'login' | 'expired' }
  | { status: 'signed-in'; accessToken: string }

export function useOwnerSession() {
  const [session, setSession] = useState<Session>({ status: 'signed-out' })
  const withOwner = useCallback(async <T>(run: (token: string) => Promise<T>): Promise<T> => {
    if (session.status !== 'signed-in') throw new Error('Owner sign-in required')
    try {
      return await run(session.accessToken)
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setSession((current) => current === session ? { status: 'expired' } : current)
      }
      throw error
    }
  }, [session])

  const writeContent: WriteContent | undefined = session.status === 'signed-in'
    ? (path, method, payload) => withOwner(token => write(path, method, token, payload))
    : undefined
  const readOriginalPhoto = useCallback((_path: string, signal: AbortSignal) =>
    withOwner(token => readOriginalProfilePhoto(token, signal)), [withOwner])

  return {
    writeContent,
    readOriginalPhoto,
    loginOpen: session.status === 'login' || session.status === 'expired',
    expired: session.status === 'expired',
    openLogin: () => setSession({ status: 'login' }),
    signOut: () => setSession({ status: 'signed-out' }),
    signIn: (accessToken: string) => setSession((current) =>
      current.status === 'login' || current.status === 'expired' ? { status: 'signed-in', accessToken } : current),
  }
}
