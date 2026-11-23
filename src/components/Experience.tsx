import { useLanguage } from '../data/localization'
import { GitCommitHorizontal } from 'lucide-react'
import { portfolioMilestones } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function Experience() {
  const { language, t } = useLanguage()
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' })
  return (
    <section id="experience" tabIndex={-1}>
      <SectionTitle title={t('Досвід')} description={t('Основні етапи розробки цього портфоліо.')} />
      <ol className="mt-3 divide-y divide-line rounded-lg border border-line bg-panel">
        {portfolioMilestones.map(({ title, description, revision, date }) => (
          <li key={revision} className="flex gap-3 p-3 print:break-inside-avoid">
            <GitCommitHorizontal size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <div>
              <h3 className="font-semibold">{t(title)}</h3>
              <p className="mt-1 text-sm text-muted">{t(description)}</p>
              <p className="mt-2 flex flex-wrap gap-x-3 text-xs text-muted">
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                <code>{revision}</code>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
