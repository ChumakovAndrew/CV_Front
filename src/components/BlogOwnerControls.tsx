import { lazy, Suspense, useState } from 'react'
import { readOptional, type Article, type WriteContent } from '../data/api'
import { useLanguage, type Language } from '../data/localization'
import { useApiContent } from '../data/useApiContent'
import { Feedback } from './admin/EditorControls'
import { buttonClass, useAction } from './admin/editorState'
import { Modal } from './Modal'
import { PublicContentStatus } from './PublicContentStatus'

const BlogEditor = lazy(() => import('./admin/BlogEditor').then(({ BlogEditor }) => ({ default: BlogEditor })))

function ArticleEditor({ article, locale, write, onSave }: {
  article: Article | null
  locale: Language
  write: WriteContent
  onSave: (article: Article) => void
}) {
  const needsTranslation = article && article.contentLocale !== locale
  const translation = useApiContent<Article>(
    needsTranslation ? `/blog/articles/${encodeURIComponent(article.slug)}?locale=${locale}` : null,
    readOptional,
  )
  if (needsTranslation && translation.status !== 'ready') return <PublicContentStatus status={translation.status} />

  return (
    <Suspense fallback={<PublicContentStatus status="loading" />}>
      <BlogEditor
        write={write}
        locale={locale}
        slug={article?.slug}
        initial={needsTranslation && translation.status === 'ready' ? translation.data : article}
        onSave={onSave}
      />
    </Suspense>
  )
}

export function BlogOwnerControls({ article, write, onChange }: {
  article: Article | null
  write: WriteContent
  onChange: (article: Article | null) => void
}) {
  const { language, t } = useLanguage()
  const [editorLocale, setEditorLocale] = useState<Language | null>(null)
  const action = useAction()
  const otherLocale = language === 'uk' ? 'en' : 'uk'
  const editLabel = article?.contentLocale === language ? 'Редагувати' : 'Додати переклад'
  const editorLabel = !article ? 'Додати статтю' : editorLocale === language ? editLabel : 'Інший переклад'

  return (
    <>
      <div className="flex flex-wrap gap-2 print:hidden">
        <button type="button" className={buttonClass} disabled={action.pending} onClick={() => setEditorLocale(language)}>
          {t(article ? editLabel : 'Додати статтю')}
        </button>
        {article && (
          <>
            {article.contentLocale === language && (
              <button type="button" className={buttonClass} disabled={action.pending} onClick={() => setEditorLocale(otherLocale)}>
                {t('Інший переклад')} ({otherLocale.toUpperCase()})
              </button>
            )}
            <button type="button" className={buttonClass} disabled={action.pending} onClick={() => {
              if (!window.confirm(`${t('Видалити статтю з усіма перекладами?')}\n${article.title}`)) return
              void action.run(async () => {
                await write(`/blog/articles/${encodeURIComponent(article.slug)}`, 'DELETE')
                onChange(null)
              })
            }}>{t('Видалити статтю')}</button>
          </>
        )}
      </div>
      <Feedback {...action} />
      {editorLocale && (
        <Modal wide title={article ? `${t(editorLabel)} (${editorLocale.toUpperCase()})` : t(editorLabel)} onClose={() => setEditorLocale(null)}>
          <ArticleEditor article={article} locale={editorLocale} write={write} onSave={(saved) => {
            setEditorLocale(null)
            onChange(saved)
          }} />
        </Modal>
      )}
    </>
  )
}
