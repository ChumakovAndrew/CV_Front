import { markdownLimit } from '../../data/api'

export async function readMarkdownFile(file: File): Promise<string> {
  if (!/\.md$/i.test(file.name)) throw new Error('Виберіть файл .md.')
  if (file.size > markdownLimit) throw new Error('Розмір Markdown перевищує 256 КіБ.')

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())
  } catch {
    throw new Error('Не вдалося прочитати файл. Перевірте кодування UTF-8.')
  }
}
