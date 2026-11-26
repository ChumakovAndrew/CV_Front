import { useId, useState } from 'react'
import { homepageProfilePath, type HomepageProfile, type WriteContent } from '../../data/api'
import { contactLabels, defaultHomepageHighlights } from '../../data/homepageProfile'
import { useLanguage } from '../../data/localization'
import { fieldClass, saveClass, useAction } from './editorState'

const tabs = { profile: 'Профіль', contacts: 'Контакти' } as const
type EditorTab = keyof typeof tabs
const tabKeys = Object.keys(tabs) as EditorTab[]

const textFields = { name: 'Ім’я', role: 'Посада', status: 'Статус' } as const
const textKeys = Object.keys(textFields) as (keyof typeof textFields)[]
const contactKeys = Object.keys(contactLabels) as (keyof typeof contactLabels)[]

export default function HomepageProfileEditor({ profile, write, onSave }: {
  profile: HomepageProfile
  write: WriteContent
  onSave: (profile: HomepageProfile) => void
}) {
  const { t } = useLanguage()
  const { pending, error, run } = useAction()
  const [activeTab, setActiveTab] = useState<EditorTab>('profile')
  const tabsId = useId()
  const tabId = (tab: EditorTab) => `${tabsId}-tab-${tab}`
  const panelId = (tab: EditorTab) => `${tabsId}-panel-${tab}`
  const highlights = profile.highlights ?? defaultHomepageHighlights

  return (
    <form className="space-y-4" onInvalid={event => {
      const field = event.target
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return
      const panel = field.closest('[role="tabpanel"]')
      if (!panel?.hasAttribute('hidden')) return
      event.preventDefault()
      const firstInvalid = event.currentTarget.querySelector('input:invalid, textarea:invalid')
      if (firstInvalid !== field) return
      setActiveTab(panel.id === panelId('profile') ? 'profile' : 'contacts')
      requestAnimationFrame(() => {
        field.focus()
        field.reportValidity()
      })
    }} onSubmit={event => {
      event.preventDefault()
      if (pending) return
      const form = new FormData(event.currentTarget)
      const read = (key: string) => String(form.get(key) ?? '').trim()
      const textFor = (locale: 'uk' | 'en') => ({
        name: read(`${locale}-name`),
        role: read(`${locale}-role`),
        status: read(`${locale}-status`),
      })
      const highlightsFor = (locale: 'uk' | 'en') =>
        read(`${locale}-highlights`).split(/\r?\n/).map(item => item.trim()).filter(Boolean)
      const draft = {
        text: { uk: textFor('uk'), en: textFor('en') },
        highlights: { uk: highlightsFor('uk'), en: highlightsFor('en') },
        contacts: Object.fromEntries(contactKeys.map(key => [key, read(key)])),
      }
      void run(async () => {
        const response = await write(homepageProfilePath, 'PUT', draft)
        onSave(await response.json() as HomepageProfile)
      })
    }}>
      <div role="tablist" aria-label={t('Редагувати профіль і контакти')} className="flex flex-wrap gap-2 border-b border-line pb-2">
        {tabKeys.map(tab => (
          <button
            key={tab}
            id={tabId(tab)}
            type="button"
            role="tab"
            aria-selected={tab === activeTab}
            aria-controls={panelId(tab)}
            tabIndex={tab === activeTab ? 0 : -1}
            className="rounded-md border border-transparent px-3 py-2 text-sm text-muted hover:bg-control-hover aria-selected:border-line aria-selected:bg-canvas aria-selected:font-semibold aria-selected:text-ink"
            onClick={() => setActiveTab(tab)}
            onKeyDown={event => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              const nextTab = event.key === 'Home' ? 'profile'
                : event.key === 'End' ? 'contacts'
                  : tab === 'profile' ? 'contacts' : 'profile'
              setActiveTab(nextTab)
              document.getElementById(tabId(nextTab))?.focus()
            }}
          >
            {t(tabs[tab])}
          </button>
        ))}
      </div>
      <fieldset disabled={pending}>
        <div
          id={panelId('profile')}
          role="tabpanel"
          aria-labelledby={tabId('profile')}
          hidden={activeTab !== 'profile'}
          className="space-y-4"
        >
          <p className="text-sm text-muted" id="homepage-highlights-help">
            {t('Введіть кожен пункт блоку «Інформація» з нового рядка. До 12 пунктів по 240 символів.')}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {(['uk', 'en'] as const).map(locale => (
              <fieldset key={locale} className="space-y-2">
                <legend className="font-semibold">{t(locale === 'uk' ? 'Українська (UK)' : 'Англійська (EN)')}</legend>
                {textKeys.map(key => (
                  <label key={key} className="block space-y-1 text-sm">
                    <span>{t(textFields[key])}</span>
                    <input className={fieldClass} name={`${locale}-${key}`} defaultValue={profile.text[locale][key]} maxLength={160} required />
                  </label>
                ))}
                <label className="block space-y-1 text-sm">
                  <span>{t('Інформація')}</span>
                  <textarea
                    aria-describedby="homepage-highlights-help"
                    className={`${fieldClass} h-[15.5rem]`}
                    name={`${locale}-highlights`}
                    defaultValue={highlights[locale].join('\n')}
                    rows={11}
                  />
                </label>
              </fieldset>
            ))}
          </div>
        </div>
        <div
          id={panelId('contacts')}
          role="tabpanel"
          aria-labelledby={tabId('contacts')}
          hidden={activeTab !== 'contacts'}
          className="space-y-2"
        >
          <p className="text-sm text-muted">{t('Порожні контакти приховано. Для соцмереж вкажіть HTTPS-посилання.')}</p>
          {contactKeys.map(key => (
            <label key={key} className="block space-y-1 text-sm">
              <span>{contactLabels[key]}</span>
              <input
                className={fieldClass}
                type={key === 'email' ? 'email' : 'url'}
                name={key}
                defaultValue={profile.contacts[key]}
                maxLength={key === 'email' ? 254 : 2048}
                pattern={key === 'email' ? undefined : '[Hh][Tt][Tt][Pp][Ss]://.+'}
              />
            </label>
          ))}
        </div>
      </fieldset>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button className={saveClass} type="submit" disabled={pending}>{t(pending ? 'Збереження…' : 'Зберегти')}</button>
    </form>
  )
}
