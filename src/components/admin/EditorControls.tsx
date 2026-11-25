import { cloneElement, useId, type ReactElement } from 'react'
import { useLanguage } from '../../data/localization'
import { fieldClass } from './editorState'

export function Field({ label, children }: { label: string; children: ReactElement<{ id?: string }> }) {
  const id = useId()
  return (
    <div className="grid gap-1.5 text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { id })}
    </div>
  )
}

export function MarkdownFileField({ onFile }: { onFile: (file: File) => void }) {
  const { t } = useLanguage()
  return (
    <Field label={t('Файл Markdown')}>
      <input className={fieldClass} type="file" accept=".md" onChange={(event) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (file) onFile(file)
      }} />
    </Field>
  )
}

export function MarkdownField({ value, onChange, required = true }: { value: string; onChange: (value: string) => void; required?: boolean }) {
  return (
    <Field label="Markdown">
      <textarea className={`${fieldClass} min-h-64 font-mono`} required={required} value={value} onChange={(event) => onChange(event.target.value)} />
    </Field>
  )
}

export function Feedback({ pending, error, status, pendingLabel = 'Виконується запит…' }: { pending: boolean; error: string; status: string; pendingLabel?: string }) {
  return (
    <>
      {error && <p role="alert" className="rounded-md border border-line p-3 text-sm">{error}</p>}
      <p role="status" className="text-sm text-muted">{pending ? pendingLabel : status}</p>
    </>
  )
}
