import { useLanguage } from '../data/localization'
import { aboutHighlights, techCards } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function About({ standalone = false }: { standalone?: boolean }) {
  const { t } = useLanguage()
  return (
    <section id={standalone ? 'about' : undefined} tabIndex={standalone ? -1 : undefined} className="space-y-3">
      {standalone ? (
        <h1 className="border-b border-line pb-3 text-2xl font-semibold tracking-tight">{t('Про мене')}</h1>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <SectionTitle title={t('Інформація')} />
          <a href="#about" className="text-sm text-link hover:underline print:hidden">{t('Докладніше')}</a>
        </div>
      )}
      {standalone ? (
        <div className="max-w-2xl space-y-5">
          <div className="space-y-3 leading-relaxed text-muted">
            <p>{t('Я Андрій Чумаков, фронтенд-розробник. Створюю інтерфейси на React і працюю з JavaScript та TypeScript.')}</p>
            <p>{t('На власних проєктах практикую адаптивну верстку, інтеграцію API та організацію компонентів. Розглядаю пропозиції для фронтенд-розробників початкового рівня.')}</p>
          </div>
        </div>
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
      <div className="border-t border-line pt-4">
        <h2 className="text-base font-semibold">{t('Контакти')}</h2>
        <ul role="list" className="mt-2 space-y-2 text-sm">
          <li><a className="break-all text-link hover:underline" href="mailto:andrew.chumakov.dev@gmail.com">andrew.chumakov.dev@gmail.com</a></li>
          <li><a className="text-link hover:underline" href="https://t.me/andrew_chumakov">Telegram @andrew_chumakov</a></li>
          <li><a className="text-link hover:underline" href="https://gitlab.com/ChumakovAndrew">GitLab @ChumakovAndrew</a></li>
        </ul>
      </div>
    </section>
  )
}
