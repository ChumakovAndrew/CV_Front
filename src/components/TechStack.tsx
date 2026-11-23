import { useLanguage } from '../data/localization'
import { techCards } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function TechStack() {
  const { t } = useLanguage()
  return (
    <section id="skills" tabIndex={-1} className="space-y-3">
      <SectionTitle title={t('Технології')} />
      <div className="grid gap-1 sm:grid-cols-3">
        {techCards.map(({ title, icon: Icon, skills }) => (
          <div key={title} className="rounded-md bg-panel p-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Icon size={17} aria-hidden="true" className="text-link" />
              {t(title)}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-sm bg-skill px-2 py-0.5 text-sm text-skill-ink">{t(skill)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
