import { Check, Copy, Download, ExternalLink, FileText, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import type { ProfileContacts } from '../data/api'
import { contactLabels } from '../data/homepageProfile'
import { useLanguage } from '../data/localization'

const contactIcons = { email: Mail, telegram: Send }
const brandIcons = { linkedin: 'linkedin-icon', github: 'github-icon', gitlab: 'gitlab-icon' }
const iconColors = {
  email: 'bg-topic text-muted group-hover:bg-control-hover group-focus-within:bg-control-hover',
  telegram: 'bg-sky-500/10 text-sky-600 group-hover:bg-sky-500/20 group-focus-within:bg-sky-500/20',
  linkedin: 'bg-blue-500/10 text-blue-600 group-hover:bg-blue-500/20 group-focus-within:bg-blue-500/20',
  github: 'bg-topic text-ink group-hover:bg-control-hover group-focus-within:bg-control-hover',
  gitlab: 'bg-orange-500/10 text-orange-600 group-hover:bg-orange-500/20 group-focus-within:bg-orange-500/20',
}
const actionClass = 'grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-control-hover hover:text-ink print:hidden'
const contactKeys = Object.keys(contactLabels) as (keyof ProfileContacts)[]

export function Contact({ contacts }: { contacts: ProfileContacts }) {
  const { email } = contacts
  const visibleContacts = contactKeys.filter(key => contacts[key])
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<{ email: string; result: 'copied' | 'error' } | null>(null)
  const status = copyStatus?.email === email ? copyStatus.result : null
  const CopyIcon = status === 'copied' ? Check : Copy

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus({ email, result: 'copied' })
    } catch {
      setCopyStatus({ email, result: 'error' })
    }
  }

  return (
    <div className="border-t border-line pt-4">
      {visibleContacts.length > 0 && (
        <>
          <h2 className="text-lg font-bold tracking-tight">{t('Контакти')}</h2>
          <ul role="list" className="mt-3 space-y-1 text-sm">
            {visibleContacts.map(key => {
              const Icon = key === 'email' || key === 'telegram' ? contactIcons[key] : null
              const service = (
                <span className="flex items-center gap-2">
                  <span className={`grid size-7 shrink-0 place-items-center rounded-lg transition-colors motion-reduce:transition-none ${iconColors[key]}`}>
                    {key === 'email' || key === 'telegram' ? (
                      Icon && <Icon size={18} aria-hidden="true" />
                    ) : (
                      <svg aria-hidden="true" className="size-5">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${brandIcons[key]}`} />
                      </svg>
                    )}
                  </span>
                  {key !== 'email' && contactLabels[key]}
                </span>
              )
              if (key !== 'email') {
                return (
                  <li key={key} className="group">
                    <a className="flex min-h-8 items-center justify-between gap-2 text-link hover:underline" href={contacts[key]}>
                      {service}
                      <span className={actionClass}><ExternalLink size={16} aria-hidden="true" /></span>
                    </a>
                  </li>
                )
              }
              return (
                <li key={key} className="group grid min-h-8 grid-cols-[1.75rem_minmax(0,1fr)_2rem] items-center gap-x-2">
                  {service}
                  <a
                    className="min-w-0 wrap-anywhere text-ink hover:underline"
                    href={`mailto:${encodeURIComponent(email).replace('%40', '@')}`}
                  >
                    {email}
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyEmail()}
                    className={actionClass}
                    aria-label={t('Скопіювати email')}
                    title={t('Скопіювати email')}
                  >
                    <CopyIcon size={16} aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
          <p role="status" className={status ? 'mt-2 text-xs text-muted print:hidden' : 'sr-only'}>
            {status && t(status === 'copied' ? 'Скопійовано' : 'Не вдалося скопіювати email.')}
          </p>
        </>
      )}
      <div className={visibleContacts.length ? 'mt-3 border-t border-line pt-3 print:hidden' : 'print:hidden'}>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex min-h-8 w-full items-center gap-2 text-left text-sm text-link hover:underline"
        >
          <FileText size={15} aria-hidden="true" className="shrink-0 text-muted" />
          <span className="flex-1">{t('Зберегти CV як PDF')}</span>
          <Download size={15} aria-hidden="true" className="shrink-0 text-muted" />
        </button>
      </div>
    </div>
  )
}
