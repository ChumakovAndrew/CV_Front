import { Check, Copy, Download, FileText, GitBranch, GitFork, Mail, Send, Users } from 'lucide-react'
import { useState } from 'react'
import type { ProfileContacts } from '../data/api'
import { contactLabels } from '../data/homepageProfile'
import { useLanguage } from '../data/localization'

const contactIcons = { email: Mail, telegram: Send, linkedin: Users, github: GitBranch, gitlab: GitFork }
const contactKeys = Object.keys(contactLabels) as (keyof ProfileContacts)[]

function contactLabel(key: keyof ProfileContacts, value: string) {
  if (key === 'email') return value
  const path = new URL(value).pathname.replace(/^\/+|\/+$/g, '')
  return path && !path.includes('/') ? `@${path}` : contactLabels[key]
}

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
          <h2 className="text-base font-semibold">{t('Контакти')}</h2>
          <ul role="list" className="mt-2 space-y-1 text-sm">
            {visibleContacts.map(key => {
              const value = contacts[key]
              const label = contactLabel(key, value)
              const Icon = contactIcons[key]
              const href = key === 'email' ? `mailto:${encodeURIComponent(value).replace('%40', '@')}` : value
              return (
                <li key={key} className="flex min-h-8 items-center justify-between gap-2">
                  <a
                    className="flex min-w-0 items-center gap-2 text-link hover:underline"
                    aria-label={key === 'email' || label === contactLabels[key] ? undefined : `${contactLabels[key]} ${label}`}
                    href={href}
                  >
                    <Icon size={15} aria-hidden="true" className="shrink-0 text-muted" />
                    <span className="min-w-0 wrap-anywhere">{label}</span>
                  </a>
                  {key === 'email' && (
                    <button
                      type="button"
                      onClick={() => void copyEmail()}
                      className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-control-hover hover:text-ink print:hidden"
                      aria-label={t('Скопіювати email')}
                      title={t('Скопіювати email')}
                    >
                      <CopyIcon size={14} aria-hidden="true" />
                    </button>
                  )}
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
