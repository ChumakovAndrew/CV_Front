import { useState, type ChangeEvent } from 'react'
import type { Update, UpdateFields, UpdateIcon, UpdateTranslation, WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { Feedback, Field } from './EditorControls'
import { fieldClass, saveClass, useAction } from './editorState'
import { LanguageTabs } from './LanguageTabs'
import { timelineIcon, updateIcons } from '../updateIcons'

const translationFields = {
  title: 'Назва',
  description: 'Опис',
  details: 'Подробиці (необов’язково)',
  linkLabel: 'Текст посилання (необов’язково)',
} as const
const emptyTranslation = { title: '', description: '' }
const emptyDraft: UpdateFields = {
  date: '',
  category: 'news',
  text: { uk: emptyTranslation, en: emptyTranslation },
}

function cleanTranslation({ title, description, details, linkLabel }: UpdateTranslation): UpdateTranslation {
  return {
    title: title.trim(),
    description: description.trim(),
    ...(details?.trim() && { details: details.trim() }),
    ...(linkLabel?.trim() && { linkLabel: linkLabel.trim() }),
  }
}

export default function UpdatesEditor({ selected, write, onSave }: {
  selected: Update | null
  write: WriteContent
  onSave: (category: Update['category']) => void
}) {
  const [draft, setDraft] = useState<UpdateFields>(selected ?? emptyDraft)
  const action = useAction()
  const { language, t } = useLanguage()
  const canSave = Boolean(draft.date) && Object.values(draft.text).every(({ title, description }) => title.trim() && description.trim())

  function updateTranslation(locale: Language, fields: Partial<UpdateTranslation>) {
    setDraft(current => ({ ...current, text: { ...current.text, [locale]: { ...current.text[locale], ...fields } } }))
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      void action.run(async () => {
        const text = { uk: cleanTranslation(draft.text.uk), en: cleanTranslation(draft.text.en) }
        const href = draft.href?.trim() || null
        const icon = draft.icon ?? null
        const fields = { date: draft.date, category: draft.category, text }
        try {
          if (selected) {
            const patch: Partial<UpdateFields> = {}
            if (draft.date !== selected.date) patch.date = draft.date
            if (draft.category !== selected.category) patch.category = draft.category
            if (JSON.stringify(text) !== JSON.stringify({
              uk: cleanTranslation(selected.text.uk),
              en: cleanTranslation(selected.text.en),
            })) patch.text = text
            if (href !== (selected.href ?? null)) patch.href = href
            if (icon !== (selected.icon ?? null)) patch.icon = icon
            if (Object.keys(patch).length) await write(`/updates/${encodeURIComponent(selected.id)}`, 'PATCH', patch)
          } else {
            await write('/updates', 'POST', { ...fields, ...(href && { href }), ...(icon && { icon }) })
          }
        } catch {
          throw new Error(t('Не вдалося зберегти оновлення.'))
        }
        onSave(draft.category)
      })
    }}>
      <fieldset disabled={action.pending} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t('Дата')}>
            <input className={fieldClass} type="date" required value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} />
          </Field>
          <Field label={t('Категорія')}>
            <select className={fieldClass} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value === 'working' ? 'working' : 'news' })}>
              <option value="news">{t('Що нового')}</option>
              <option value="working">{t('У роботі')}</option>
            </select>
          </Field>
        </div>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">{t('Іконка оновлення')}</legend>
          <div className="flex flex-wrap gap-2">
            {([null, ...Object.keys(updateIcons)] as (UpdateIcon | null)[]).map(icon => {
              const Icon = timelineIcon(draft.category, icon)
              const label = icon ? updateIcons[icon].label : 'Автоматично'
              return (
                <label key={icon ?? 'automatic'} className="relative">
                  <input
                    type="radio"
                    name="update-icon"
                    className="peer sr-only"
                    checked={icon === (draft.icon ?? null)}
                    onChange={() => setDraft(current => ({ ...current, icon }))}
                  />
                  <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line px-2.5 py-2 text-sm text-muted hover:bg-control-hover peer-checked:border-accent peer-checked:bg-canvas peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                    <Icon size={15} aria-hidden="true" />
                    {t(label)}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <Field label={t('Адреса посилання (необов’язково)')}>
          <input className={fieldClass} value={draft.href ?? ''} onChange={(event) => setDraft({ ...draft, href: event.target.value })} />
        </Field>
        <p className="text-sm text-muted">{t('Назва й опис потрібні для обох мов.')}</p>
        <LanguageTabs initialLocale={language} label={t('Мови оновлення')}>
          {locale => (
            <div className="space-y-3 rounded-md border border-line p-3">
              {Object.entries(translationFields).map(([key, label]) => {
                const field = key as keyof UpdateTranslation
                const props = {
                  className: fieldClass,
                  required: field === 'title' || field === 'description',
                  value: draft.text[locale][field] ?? '',
                  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => updateTranslation(locale, { [field]: event.target.value }),
                }
                return (
                  <Field key={field} label={t(label)}>
                    {field === 'description' || field === 'details' ? <textarea {...props} /> : <input {...props} />}
                  </Field>
                )
              })}
            </div>
          )}
        </LanguageTabs>
        <button className={saveClass} type="submit" disabled={!canSave}>{t(selected ? 'Зберегти' : 'Додати оновлення')}</button>
      </fieldset>
      <Feedback {...action} pendingLabel={t('Виконується запит…')} />
    </form>
  )
}
