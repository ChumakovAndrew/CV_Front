import { read, type Article, type ArticleSummary, type WriteContent } from '../data/api'
import { useLanguage } from '../data/localization'
import { useApiContent } from '../data/useApiContent'
import { BlogOwnerControls } from './BlogOwnerControls'
import { ContentMarkdown } from './ContentMarkdown'
import { PublicContentStatus } from './PublicContentStatus'

type BlogProps =
  | { articleRequested: true; article: Article | null; status: 'loading' | 'error' | 'ready' }
  | { articleRequested: false }

type BlogActions = {
  revision: number
  write?: WriteContent
  onArticleChange: (article: Article | null) => void
}

export function Blog(props: BlogProps & BlogActions) {
  const { language, t } = useLanguage()
  const list = useApiContent<{ items: ArticleSummary[] }>(props.articleRequested ? null : `/blog/articles?locale=${language}`, read, props.revision)
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  const article = props.articleRequested ? props.article : null
  const status = props.articleRequested ? props.status : list.status
  const entries = !props.articleRequested && list.status === 'ready' ? list.data?.items ?? [] : []
  const translationPending = t('Працюю над перекладом статті.')
  const title = article?.title ?? t(props.articleRequested && status === 'ready' ? 'Статтю не знайдено' : 'Блог')

  return (
    <section id="blog" tabIndex={-1} className="space-y-5">
      <header className="space-y-2 border-b border-line pb-3">
        {props.articleRequested && <a href="#blog" className="text-sm text-link hover:underline">{t('Усі статті')}</a>}
        <h1 lang={article?.contentLocale} className="text-2xl font-semibold tracking-tight">{title}</h1>
        {article && (
          <time dateTime={article.date} className="block text-sm text-muted">
            {dateFormat.format(new Date(article.date))}
          </time>
        )}
        {props.write && (!props.articleRequested || article) && (
          <BlogOwnerControls key={article?.slug} article={article} write={props.write} onChange={props.onArticleChange} />
        )}
      </header>
      {status !== 'ready' && <PublicContentStatus status={status} />}
      {article && (
        article.contentLocale === language && !article.isPlaceholder ? (
          <article lang={article.contentLocale} className="blog-markdown">
            <ContentMarkdown omitLeadingTitle={article.title}>{article.markdown}</ContentMarkdown>
          </article>
        ) : <p className="text-sm text-muted">{translationPending}</p>
      )}
      {!props.articleRequested && status === 'ready' && (entries.length ? (
        <ul role="list" className="max-w-3xl divide-y divide-line">
          {entries.map(({ slug, title, date, summary, contentLocale, isPlaceholder }) => (
            <li key={slug} className="space-y-1 py-4 first:pt-0">
              <h2 lang={contentLocale} className="font-semibold">
                <a href={`#blog/${encodeURIComponent(slug)}`} className="text-link hover:underline">{title}</a>
              </h2>
              <time dateTime={date} className="block text-xs text-muted">{dateFormat.format(new Date(date))}</time>
              <p className="text-sm text-muted">
                {contentLocale === language && !isPlaceholder ? summary : translationPending}
              </p>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-muted">{t('Статей поки немає.')}</p>)}
    </section>
  )
}
