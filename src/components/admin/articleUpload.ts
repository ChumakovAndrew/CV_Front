import { toString } from 'mdast-util-to-string'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { parseDocument } from 'yaml'
import { readMarkdownFile } from './markdownFile'

const parser = unified().use(remarkParse)
const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m
const textOptions = { includeImageAlt: false, includeHtml: false }

export async function readArticleFile(file: File) {
  const source = await readMarkdownFile(file)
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
