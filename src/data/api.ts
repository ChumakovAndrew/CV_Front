import type { Language } from './localization'

export type AboutDocument = { markdown: string; contentLocale: Language }
export type ArticleSummary = {
  slug: string
  date: string
  title: string
  summary: string
  contentLocale: Language
}
export type Article = ArticleSummary & { markdown: string }
export type UpdateTranslation = {
  title: string
  description: string
  details?: string
  linkLabel?: string
}
export type UpdateFields = {
  date: string
  category: 'working' | 'news'
  text: Record<Language, UpdateTranslation>
  href?: string | null
}
export type Update = UpdateFields & { id: string }

const errorMessages: Record<number, string> = {
  401: 'Перевірте токен власника.',
  404: 'Запис не знайдено.',
  409: 'Дата має збігатися з датою наявної статті.',
  413: 'Розмір Markdown перевищує 256 КіБ.',
  415: 'API не підтримує цей тип вмісту.',
  422: 'Перевірте значення полів.',
}

class ApiError extends Error {
  readonly status: number

  constructor(status: number, detail: string) {
    super([errorMessages[status] ?? 'Помилка API.', detail, `(HTTP ${status})`].filter(Boolean).join(' '))
    this.status = status
  }
}

async function request(path: string, options?: RequestInit) {
  let response: Response
  try {
    response = await fetch(`/api/v1${path}`, { cache: 'no-store', ...options })
  } catch {
    throw new Error('Не вдалося підключитися до API.')
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const detail = typeof body?.error === 'string' ? body.error : ''
    throw new ApiError(response.status, detail)
  }
  return response
}

export async function read<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await request(path, { signal })
  return response.json()
}

export async function readOptional<T>(path: string, signal?: AbortSignal): Promise<T | null> {
  try {
    return await read<T>(path, signal)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function write(
  path: string,
  method: 'PUT' | 'POST' | 'PATCH' | 'DELETE',
  token: string,
  payload?: string | object,
) {
  if (!token.trim()) throw new Error('Введіть токен власника.')
  const headers = new Headers({ Authorization: `Bearer ${token.trim()}` })
  let body: string | undefined
  if (typeof payload === 'string') {
    if (new TextEncoder().encode(payload).length > 256 * 1024) {
      throw new Error(errorMessages[413])
    }
    headers.set('Content-Type', 'text/markdown; charset=utf-8')
    body = payload
  } else if (payload) {
    headers.set('Content-Type', 'application/json')
    body = JSON.stringify(payload)
  }
  await request(`/admin${path}`, { method, headers, body })
}
