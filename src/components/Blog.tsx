import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { blogArticles, getArticleText, type BlogArticle } from '../data/blog'
import { useLanguage } from '../data/localization'

export function Blog({ article, articleRequested }: { article?: BlogArticle; articleRequested: boolean }) {
  const { language, t } = useLanguage()
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  const content = article && getArticleText(article, language)
  const title = content?.text.title ?? t(articleRequested ? 'Статтю не знайдено' : 'Блог')

  return (
    <section id="blog" tabIndex={-1} className="space-y-5">
      <header className="space-y-2 border-b border-line pb-3">
        {articleRequested && <a href="#blog" className="text-sm text-link hover:underline">{t('Усі статті')}</a>}
        <h1 lang={content?.language} className="text-2xl font-semibold tracking-tight">{title}</h1>
        {article && (
          <time dateTime={article.date} className="block text-sm text-muted">
            {dateFormat.format(new Date(article.date))}
          </time>
        )}
      </header>
      {content && (
        <article lang={content.language} className="blog-markdown max-w-3xl">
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
            {content.text.markdown}
          </Markdown>
        </article>
      )}
      {!articleRequested && (blogArticles.length ? (
        <ul role="list" className="max-w-3xl divide-y divide-line">
          {blogArticles.map((entry) => {
            const localized = getArticleText(entry, language)
            return (
              <li key={entry.slug} className="space-y-1 py-4 first:pt-0">
                <h2 lang={localized.language} className="font-semibold">
                  <a href={`#blog/${encodeURIComponent(entry.slug)}`} className="text-link hover:underline">{localized.text.title}</a>
                </h2>
                <time dateTime={entry.date} className="block text-xs text-muted">{dateFormat.format(new Date(entry.date))}</time>
                <p lang={localized.language} className="text-sm text-muted">{localized.text.summary}</p>
              </li>
            )
          })}
        </ul>
      ) : <p className="text-sm text-muted">{t('Статей поки немає.')}</p>)}
    </section>
  )
}
