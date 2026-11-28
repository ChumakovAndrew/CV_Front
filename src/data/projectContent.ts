import { toString } from 'mdast-util-to-string'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import type { Project } from './api'
import type { Language } from './localization'

const builtInCovers = new Set(['project-microcycle.svg', 'project-devblog.svg', 'project-spotify.svg'])
const markdownParser = unified().use(remarkParse).use(remarkGfm)

export function projectCover(project: Project, revision?: number) {
  const { photoUrl, coverAsset } = project
  if (photoUrl) return revision ? `${photoUrl}?v=${revision}` : photoUrl
  return coverAsset && builtInCovers.has(coverAsset) ? `${import.meta.env.BASE_URL}${coverAsset}` : null
}

export function projectDescription({ descriptions }: Project, language: Language) {
  const locale = descriptions[language] ? language : language === 'uk' ? 'en' : 'uk'
  return { locale, markdown: descriptions[locale] ?? '' }
}

export function projectExcerpt(markdown: string) {
  for (const node of markdownParser.parse(markdown).children) {
    if (node.type !== 'paragraph') continue
    const text = toString(node, { includeHtml: false, includeImageAlt: false }).replace(/\s+/g, ' ').trim()
    if (!text) continue
    return text.length > 180 ? `${text.slice(0, 180).trimEnd()}…` : text
  }
  return ''
}
