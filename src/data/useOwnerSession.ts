import { useState } from 'react'
import { ApiError, write, type WriteContent } from './api'

type Session =
  | { status: 'signed-out' | 'login' | 'expired' }
  | { status: 'signed-in'; accessToken: string }

export function useOwnerSession() {
  const [session, setSession] = useState<Session>({ status: 'signed-out' })
  const writeContent: WriteContent | undefined = session.status === 'signed-in'
    ? async (path, method, payload) => {
      try {
        return await write(path, method, session.accessToken, payload)
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          setSession((current) => current === session ? { status: 'expired' } : current)
        }
        throw error
      }
    }
    : undefined

  return {
    writeContent,
    loginOpen: session.status === 'login' || session.status === 'expired',
    expired: session.status === 'expired',
    openLogin: () => setSession({ status: 'login' }),
    signOut: () => setSession({ status: 'signed-out' }),
    signIn: (accessToken: string) => setSession((current) =>
      current.status === 'login' || current.status === 'expired' ? { status: 'signed-in', accessToken } : current),
  }
}
