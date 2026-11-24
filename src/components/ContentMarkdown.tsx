import type { Root } from 'mdast'
import { toString } from 'mdast-util-to-string'
import type { Plugin } from 'unified'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function normalizeTitle(value: string) {
  return value.normalize('NFC').trim().replace(/\s+/g, ' ')
}

const omitMatchingTitle: Plugin<[string], Root> = (title) => (tree) => {
  const [first] = tree.children
  if (first?.type === 'heading' && first.depth === 1
    && normalizeTitle(toString(first, { includeHtml: false })) === normalizeTitle(title)) {
    tree.children.shift()
  }
}

export function ContentMarkdown({ children, omitLeadingTitle }: { children: string; omitLeadingTitle?: string }) {
  return (
    <Markdown
      remarkPlugins={omitLeadingTitle ? [remarkGfm, [omitMatchingTitle, omitLeadingTitle]] : [remarkGfm]}
      skipHtml
      components={{
        table: ({ children }) => (
          <div className="overflow-x-auto" tabIndex={0}>
            <table>{children}</table>
          </div>
        ),
        pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
      }}
    >
      {children}
    </Markdown>
  )
}
