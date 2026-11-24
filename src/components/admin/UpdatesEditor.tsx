import { useState } from 'react'
import { read, write, type Update, type UpdateFields, type UpdateTranslation } from '../../data/api'
import { Feedback, Field } from './EditorControls'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

const locales = { uk: 'Український переклад', en: 'Англійський переклад' } as const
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

export function UpdatesEditor({ token }: { token: string }) {
  const [items, setItems] = useState<Update[] | null>(null)
  const [selected, setSelected] = useState<Update | null>(null)
  const [draft, setDraft] = useState<UpdateFields>(emptyDraft)
  const action = useAction()

  async function load() {
    const result = await read<{ items: Update[] }>('/updates')
    setItems(result.items)
  }

  function select(item: Update | null) {
    setSelected(item)
    setDraft(item ?? emptyDraft)
  }

  async function refreshAfterWrite() {
    try {
      await load()
    } catch {
      setItems(null)
      throw new Error('Зміну застосовано, але список не вдалося оновити. Завантажте його ще раз.')
    }
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      void action.run(async () => {
        const text = { uk: cleanTranslation(draft.text.uk), en: cleanTranslation(draft.text.en) }
        const href = draft.href?.trim() || null
        const fields = { date: draft.date, category: draft.category, text }
        if (selected) {
          const patch: Partial<UpdateFields> = {}
          if (draft.date !== selected.date) patch.date = draft.date
          if (draft.category !== selected.category) patch.category = draft.category
          if (JSON.stringify(text) !== JSON.stringify({
            uk: cleanTranslation(selected.text.uk),
            en: cleanTranslation(selected.text.en),
          })) patch.text = text
          if (href !== (selected.href ?? null)) patch.href = href
          if (Object.keys(patch).length === 0) return
          await write(`/updates/${encodeURIComponent(selected.id)}`, 'PATCH', token, patch)
        } else {
          await write('/updates', 'POST', token, { ...fields, ...(href && { href }) })
        }
        select(null)
        await refreshAfterWrite()
      }, 'Зміни збережено.')
    }}>
      <fieldset disabled={action.pending} className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <button type="button" className={buttonClass} onClick={() => void action.run(load)}>Завантажити записи</button>
          {selected && <button type="button" className={buttonClass} onClick={() => select(null)}>Новий запис</button>}
        </div>
        {items?.length === 0 && <p className="text-sm text-muted">Ще немає записів.</p>}
        {!!items?.length && (
          <Field label="Наявні записи">
            <select className={fieldClass} value={selected?.id ?? ''} onChange={(event) => select(items.find((item) => item.id === event.target.value) ?? null)}>
              <option value="">Новий запис</option>
              {items.map((item) => <option key={item.id} value={item.id}>{item.date} · {item.text.uk.title}</option>)}
            </select>
          </Field>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Дата">
            <input className={fieldClass} type="date" required value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} />
          </Field>
          <Field label="Категорія">
            <select className={fieldClass} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value === 'working' ? 'working' : 'news' })}>
              <option value="news">Новини</option>
              <option value="working">У роботі</option>
            </select>
          </Field>
          {Object.entries(locales).map(([key, label]) => {
            const locale = key as keyof typeof locales
            return (
              <fieldset className="space-y-3 rounded-md border border-line p-3" key={locale} lang={locale}>
                <legend className="px-1 font-semibold" lang="uk">{label}</legend>
                {Object.entries(translationFields).map(([key, label]) => {
                  const field = key as keyof UpdateTranslation
                  const props = {
                    className: fieldClass,
                    required: field === 'title' || field === 'description',
                    value: draft.text[locale][field] ?? '',
                    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDraft({
                      ...draft,
                      text: { ...draft.text, [locale]: { ...draft.text[locale], [field]: event.target.value } },
                    }),
                  }
                  return (
                    <Field key={field} label={label}>
                      {field === 'description' || field === 'details' ? <textarea {...props} /> : <input {...props} />}
                    </Field>
                  )
                })}
              </fieldset>
            )
          })}
        </div>
        <Field label="Адреса посилання (необов’язково)">
          <input className={fieldClass} value={draft.href ?? ''} onChange={(event) => setDraft({ ...draft, href: event.target.value })} />
        </Field>
        <div className="flex flex-wrap gap-3">
          <button className={saveClass} type="submit">{selected ? 'Зберегти зміни' : 'Створити запис'}</button>
          {selected && <button className={buttonClass} type="button" onClick={() => {
            if (!window.confirm(`Видалити запис «${selected.text.uk.title}»?`)) return
            void action.run(async () => {
              await write(`/updates/${encodeURIComponent(selected.id)}`, 'DELETE', token)
              select(null)
              await refreshAfterWrite()
            }, 'Запис видалено.')
          }}>Видалити запис</button>}
        </div>
      </fieldset>
      <Feedback {...action} />
    </form>
  )
}
