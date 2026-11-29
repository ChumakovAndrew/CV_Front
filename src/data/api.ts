import type { Language } from './localization'

export type AboutDocument = { markdown: string; contentLocale: Language }
export type ProfileText = { name: string; role: string; status: string }
export type ProfileContacts = Record<'email' | 'telegram' | 'linkedin' | 'github' | 'gitlab', string>
export type HomepageProfile = { text: Record<Language, ProfileText>; contacts: ProfileContacts; highlights?: Record<Language, string[]> }
export const homepageProfilePath = '/profile'

export type ArticleTranslation = { title: string; summary: string; markdown: string; isPlaceholder?: boolean }
export type ArticleSummary = Omit<ArticleTranslation, 'markdown'> & {
  slug: string
  date: string
  contentLocale: Language
}
export type Article = ArticleSummary & Pick<ArticleTranslation, 'markdown'>
export type CreatedArticle = { slug: string; date: string; translations: Record<Language, ArticleTranslation> }
export type UpdateTranslation = {
  title: string
  description: string
  details?: string
  linkLabel?: string
}
export type UpdateIcon = 'branch' | 'commit' | 'release' | 'task' | 'fix' | 'improvement'
export type UpdateFields = {
  date: string
  category: 'working' | 'news'
  text: Record<Language, UpdateTranslation>
  href?: string | null
  icon?: UpdateIcon | null
}
export type Update = UpdateFields & { id: string }

export const projectsPath = '/projects'
export type ProjectFields = {
  title: string
  descriptions: Partial<Record<Language, string>>
  stack: string[]
  repositoryUrl: string | null
  demoUrl: string | null
}
export type Project = ProjectFields & { id: number; photoUrl: string | null; coverAsset: string | null }
export type ProjectsResponse = { items: Project[] }

export const markdownLimit = 256 * 1024

const errorMessages: Record<number, string> = {
  404: 'Запис не знайдено.',
  409: 'Дата має збігатися з датою наявної статті.',
  413: 'Розмір запиту перевищує допустимий ліміт.',
  415: 'API не підтримує цей тип вмісту.',
  422: 'Перевірте значення полів.',
}

export class ApiError extends Error {
  readonly status: number

  readonly retryAfter: number | null

  constructor(status: number, detail: string, retryAfter: string | null) {
    super([errorMessages[status] ?? 'Помилка API.', detail, `(HTTP ${status})`].filter(Boolean).join(' '))
    this.status = status
    this.retryAfter = retryAfter && /^\d+$/.test(retryAfter) ? Number(retryAfter) : null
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
    throw new ApiError(response.status, detail, response.headers.get('Retry-After'))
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

export const profilePhotoPath = '/profile/photo'
export const defaultPhotoSrc = '/profile-main.svg'
export type PhotoCrop = { x: number; y: number; size: number }
export type OriginalProfilePhoto = { image: string; contentType: string; crop: PhotoCrop }

export async function readProfilePhoto(signal: AbortSignal): Promise<Blob | null> {
  try {
    const response = await request(profilePhotoPath, { signal })
    return response.blob()
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function readOriginalProfilePhoto(token: string, signal: AbortSignal): Promise<OriginalProfilePhoto | null> {
  try {
    const response = await request(`/admin${profilePhotoPath}`, {
      signal,
      headers: { Authorization: `Bearer ${token}` },
    })
    return response.json()
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function login(password: string, signal?: AbortSignal): Promise<string> {
  const response = await request('/auth/login', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  const { accessToken } = await response.json()
  if (typeof accessToken !== 'string' || !accessToken.trim()) {
    throw new Error('API не повернув токен доступу.')
  }
  return accessToken
}

type WriteMethod = 'PUT' | 'POST' | 'PATCH' | 'DELETE'

export type WriteContent = (path: string, method: WriteMethod, payload?: string | object) => Promise<Response>

export async function write(
  path: string,
  method: WriteMethod,
  token: string,
  payload?: string | object,
) {
  const headers = new Headers({ Authorization: `Bearer ${token}` })
  let body: string | undefined
  if (typeof payload === 'string') {
    if (new TextEncoder().encode(payload).length > markdownLimit) {
      throw new Error('Розмір Markdown перевищує 256 КіБ.')
    }
    headers.set('Content-Type', 'text/markdown; charset=utf-8')
    body = payload
  } else if (payload) {
    headers.set('Content-Type', 'application/json')
    body = JSON.stringify(payload)
  }
  return request(`/admin${path}`, { method, headers, body })
}
