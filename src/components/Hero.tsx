import { useLanguage } from '../data/localization'
import { Mail, Printer } from 'lucide-react'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section id="hero" tabIndex={-1} className="flex flex-wrap items-center justify-between gap-4 pt-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src="/profile-main.svg"
          alt=""
          width={80}
          height={80}
          className="size-14 shrink-0 rounded-full border border-line bg-panel object-cover sm:size-20"
        />
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{t('Андрій Чумаков')}</h1>
          <p className="text-sm text-muted">@ChumakovAndrew</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
            <p className="text-muted">{t('Фронтенд-розробник')}</p>
            <span className="rounded-full bg-topic px-2 py-0.5 font-medium text-success">{t('Відкритий до пропозицій')}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 print:hidden">
        <a href="#contact" className="cv-button cv-button-primary"><Mail size={16} aria-hidden="true" /> {t('Зв’язатися')}</a>
        <button type="button" onClick={() => window.print()} className="cv-button"><Printer size={16} aria-hidden="true" /> {t('Завантажити CV')}</button>
      </div>
    </section>
  )
}
