import { lazy, Suspense, useState } from 'react'
import { useLanguage } from '../data/localization'
import { aboutHighlights, techCards } from '../data/portfolioData'
import { readOptional, type AboutDocument, type WriteContent } from '../data/api'
import { useApiContent } from '../data/useApiContent'
import { ContentMarkdown } from './ContentMarkdown'
import { PublicContentStatus } from './PublicContentStatus'
import { Modal } from './Modal'
import { SectionTitle } from './SectionTitle'

const AboutEditor = lazy(() => import('./admin/AboutEditor'))

function AboutEditButton({ write, onSave }: { write: WriteContent; onSave: () => void }) {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <>
      <button type="button" className="cv-button print:hidden" onClick={() => setOpen(true)}>{t('Редагувати')}</button>
      {open && (
        <Modal wide title={t('Редагувати сторінку «Про мене»')} onClose={() => setOpen(false)}>
          <Suspense fallback={<PublicContentStatus status="loading" />}>
            <AboutEditor write={write} onSave={onSave} />
          </Suspense>
        </Modal>
      )}
    </>
  )
}

export function About({ standalone = false, write }: { standalone?: boolean; write?: WriteContent }) {
  const { language, t } = useLanguage()
  const [revision, setRevision] = useState(0)
  const content = useApiContent<AboutDocument>(standalone ? `/about?locale=${language}` : null, readOptional, revision)
  return (
    <section id={standalone ? 'about' : undefined} tabIndex={standalone ? -1 : undefined} className="space-y-3">
      {standalone ? (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <h1 className="text-2xl font-semibold tracking-tight">{t('Про мене')}</h1>
          {write && <AboutEditButton write={write} onSave={() => setRevision(current => current + 1)} />}
        </header>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <SectionTitle title={t('Інформація')} />
          <a href="#about" className="text-sm text-link hover:underline print:hidden">{t('Докладніше')}</a>
        </div>
      )}
      {standalone ? (
        content.status !== 'ready' ? <PublicContentStatus status={content.status} /> : content.data ? (
          <div lang={content.data.contentLocale} className="blog-markdown">
            <ContentMarkdown>{content.data.markdown}</ContentMarkdown>
          </div>
        ) : <p className="text-sm text-muted">{t('Сторінку ще не створено.')}</p>
      ) : (
        <div className="space-y-3 text-sm">
          <ul role="list" className="space-y-2 text-muted">
            {aboutHighlights.map((item) => <li key={item}>{t(item)}</li>)}
          </ul>
          <div className="border-t border-line pt-3">
            <ul className="flex flex-wrap gap-2">
              {techCards.filter(({ learning }) => !learning).flatMap(({ skills }) => skills).map((skill) => (
                <li key={skill} className="rounded-md bg-topic px-2 py-1">{t(skill)}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {!standalone && (
        <div className="border-t border-line pt-4">
          <h2 className="text-base font-semibold">{t('Контакти')}</h2>
          <ul role="list" className="mt-2 space-y-2 text-sm">
            <li><a className="break-all text-link hover:underline" href="mailto:andrew.chumakov.dev@gmail.com">andrew.chumakov.dev@gmail.com</a></li>
            <li><a className="text-link hover:underline" href="https://t.me/andrew_chumakov">Telegram @andrew_chumakov</a></li>
            <li><a className="text-link hover:underline" href="https://gitlab.com/ChumakovAndrew">GitLab @ChumakovAndrew</a></li>
          </ul>
        </div>
      )}
    </section>
  )
}
