import { useLanguage } from '../data/localization'
import { aboutHighlights, metadata, techCards } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function About() {
  const { t } = useLanguage()
  return (
    <section id="about" tabIndex={-1} className="space-y-3">
      <SectionTitle title={t('Інформація')} />
      <div className="space-y-3 text-sm">
        <p>{t('Створюю адаптивні інтерфейси на React із сучасними інструментами фронтенд-розробки.')}</p>
        <ul className="list-disc space-y-2 pl-5 text-muted">
          {aboutHighlights.map((item) => <li key={item}>{t(item)}</li>)}
        </ul>
        <dl className="grid grid-cols-2 gap-3 border-t border-line pt-3 lg:grid-cols-1">
          {[...metadata, { title: 'Англійська', value: 'A2 (нижче середнього)' }].map(({ title, value }) => (
            <div key={title}>
              <dt className="text-sm text-muted">{t(title)}</dt>
              <dd className="mt-1 text-sm font-medium">{t(value)}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-line pt-3">
          <h3 className="font-semibold">{t('Інструменти й навички')}</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {techCards.filter(({ learning }) => !learning).flatMap(({ skills }) => skills).map((skill) => (
              <li key={skill} className="rounded-md bg-topic px-2 py-1">{t(skill)}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
