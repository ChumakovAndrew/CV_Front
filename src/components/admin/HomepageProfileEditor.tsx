import { homepageProfilePath, type HomepageProfile, type WriteContent } from '../../data/api'
import { contactLabels } from '../../data/homepageProfile'
import { useLanguage } from '../../data/localization'
import { fieldClass, saveClass, useAction } from './editorState'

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

  return (
    <form className="space-y-4" onSubmit={event => {
      event.preventDefault()
      if (pending) return
      const form = new FormData(event.currentTarget)
      const read = (key: string) => String(form.get(key) ?? '').trim()
      const textFor = (locale: 'uk' | 'en') => ({
        name: read(`${locale}-name`),
        role: read(`${locale}-role`),
        status: read(`${locale}-status`),
      })
      const draft = {
        text: { uk: textFor('uk'), en: textFor('en') },
        contacts: Object.fromEntries(contactKeys.map(key => [key, read(key)])),
      }
      void run(async () => {
        const response = await write(homepageProfilePath, 'PUT', draft)
        onSave(await response.json() as HomepageProfile)
      })
    }}>
      <fieldset disabled={pending} className="space-y-4">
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
            </fieldset>
          ))}
        </div>
        <fieldset className="space-y-2">
          <legend className="font-semibold">{t('Контакти')}</legend>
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
        </fieldset>
      </fieldset>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button className={saveClass} type="submit" disabled={pending}>{t(pending ? 'Збереження…' : 'Зберегти')}</button>
    </form>
  )
}
