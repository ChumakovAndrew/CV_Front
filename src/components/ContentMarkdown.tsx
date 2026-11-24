import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function ContentMarkdown({ children }: { children: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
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
