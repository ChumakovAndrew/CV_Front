import { parse } from 'yaml'
import { isLanguage, type Language } from './localization'

type ArticleText = {
  title: string
  summary: string
  markdown: string
}

export type BlogArticle = {
  slug: string
  date: string
  text: Partial<Record<Language, ArticleText>>
}

const files = import.meta.glob<string>('./blog/*/*.md', { eager: true, query: '?raw', import: 'default' })
const articles = new Map<string, BlogArticle>()

for (const [path, contents] of Object.entries(files)) {
  const [, , slug, filename] = path.split('/')
  const language = filename.slice(0, -'.md'.length)
  if (!isLanguage(language)) continue

  try {
    const match = contents.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
    if (!match) throw new Error('Missing YAML front matter')

    const metadata = parse(match[1]) as Record<string, unknown> | null
    const { title, summary, date } = metadata ?? {}
    if (typeof title !== 'string' || !title.trim() || typeof summary !== 'string' || !summary.trim()) {
      throw new Error('Expected a title and summary')
    }
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error('Expected a YYYY-MM-DD date')
    }
    const parsedDate = new Date(date)
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error('Invalid calendar date')
    }

    const article = articles.get(slug) ?? { slug, date, text: {} }
    if (article.date !== date) throw new Error('Translations must share the same date')
    article.text[language] = { title, summary, markdown: contents.slice(match[0].length) }
    articles.set(slug, article)
  } catch (error) {
    console.warn(`Could not load blog article ${path}:`, error)
  }
}

export const blogArticles = [...articles.values()].sort((first, second) => second.date.localeCompare(first.date))

export function getArticleText(article: BlogArticle, language: Language) {
  const contentLanguage = article.text[language] ? language : language === 'uk' ? 'en' : 'uk'
  return { language: contentLanguage, text: article.text[contentLanguage]! }
}
