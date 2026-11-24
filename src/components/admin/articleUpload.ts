import { toString } from 'mdast-util-to-string'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { parseDocument } from 'yaml'
import { markdownLimit } from '../../data/api'

const parser = unified().use(remarkParse)
const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m
const textOptions = { includeImageAlt: false, includeHtml: false }

export async function readArticleFile(file: File) {
  if (!/\.md$/i.test(file.name)) throw new Error('Виберіть файл .md.')
  if (file.size > markdownLimit) throw new Error('Розмір Markdown перевищує 256 КіБ.')

  let source: string
  try {
    source = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())
  } catch {
    throw new Error('Не вдалося прочитати файл. Перевірте кодування UTF-8.')
  }
  const match = frontmatter.exec(source)
  let markdown = source
  let metadata: { title?: unknown; summary?: unknown } | null = null
  if (match?.index === 0) {
    try {
      const document = parseDocument(match[1])
      if (document.errors.length || document.warnings.length) throw new Error()
      metadata = document.toJS({ maxAliasCount: 0 })
    } catch {
      throw new Error('Перевірте YAML-шапку файла.')
    }
    markdown = source.slice(match[0].length)
  }
  const nodes = parser.parse(markdown).children
  const heading = nodes.find(node => node.type === 'heading' && node.depth === 1)
  const firstParagraph = nodes
    .filter(node => node.type === 'paragraph')
    .map(node => toString(node, textOptions).trim())
    .find(Boolean)

  return {
    title: (typeof metadata?.title === 'string' && metadata.title.trim()) || (heading ? toString(heading, textOptions).trim() : ''),
    summary: (typeof metadata?.summary === 'string' && metadata.summary.trim()) || firstParagraph || '',
    markdown,
  }
}
