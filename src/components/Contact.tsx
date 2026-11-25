import { Check, Copy, Download, FileText, GitFork, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../data/localization'

const email = 'andrew.chumakov.dev@gmail.com'
const contacts = [
  { name: 'Email', label: email, href: `mailto:${email}`, Icon: Mail },
  { name: 'Telegram', label: '@andrew_chumakov', href: 'https://t.me/andrew_chumakov', Icon: Send },
  { name: 'GitLab', label: '@ChumakovAndrew', href: 'https://gitlab.com/ChumakovAndrew', Icon: GitFork },
]

export function Contact() {
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null)
  const CopyIcon = copyStatus === 'copied' ? Check : Copy

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="border-t border-line pt-4">
      <h2 className="text-base font-semibold">{t('Контакти')}</h2>
      <ul role="list" className="mt-2 space-y-1 text-sm">
        {contacts.map(({ name, label, href, Icon }) => (
          <li key={name} className="flex min-h-8 items-center justify-between gap-2">
            <a
              className="flex min-w-0 items-center gap-2 text-link hover:underline"
              aria-label={name === 'Email' ? undefined : `${name} ${label}`}
              href={href}
            >
              <Icon size={15} aria-hidden="true" className="shrink-0 text-muted" />
              <span className="min-w-0 wrap-anywhere">{label}</span>
            </a>
            {name === 'Email' && (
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
        ))}
      </ul>
      <p role="status" className={copyStatus ? 'mt-2 text-xs text-muted print:hidden' : 'sr-only'}>
        {copyStatus && t(copyStatus === 'copied' ? 'Скопійовано' : 'Не вдалося скопіювати email.')}
      </p>
      <div className="mt-3 border-t border-line pt-3 print:hidden">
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
