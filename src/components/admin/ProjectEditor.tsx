import { useState } from 'react'
import { projectsPath, type Project, type WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { Modal } from '../Modal'
import { Field, Feedback } from './EditorControls'
import { LanguageTabs } from './LanguageTabs'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

const photoTypes = ['image/jpeg', 'image/png', 'image/webp']

function encodePhoto(file: File, errorMessage: string) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const data = String(reader.result)
      resolve(data.slice(data.indexOf(',') + 1))
    }
    reader.onerror = () => reject(new Error(errorMessage))
    reader.readAsDataURL(file)
  })
}

export function ProjectEditor({ project, write, onClose, onSave, onDelete = onSave }: {
  project?: Project
  write: WriteContent
  onClose: () => void
  onSave: (replacedPhotoId?: number) => void
  onDelete?: () => void
}) {
  const { language, t } = useLanguage()
  const [title, setTitle] = useState(project?.title ?? '')
  const [descriptions, setDescriptions] = useState<Partial<Record<Language, string>>>(project?.descriptions ?? {})
  const [technologies, setTechnologies] = useState(project?.stack.join('\n') ?? '')
  const [removeCover, setRemoveCover] = useState(false)
  const action = useAction()

  return (
    <Modal title={t(project ? 'Редагувати проєкт' : 'Додати проєкт')} onClose={() => {
      if (!action.pending) onClose()
    }}>
      <form className="space-y-4" onSubmit={(event) => {
        event.preventDefault()
        const fileField = event.currentTarget.elements.namedItem('photo') as HTMLInputElement
        const file = fileField.files?.[0]
        void action.run(async () => {
          if (!Object.values(descriptions).some(markdown => markdown.trim())) {
            throw new Error(t('Додайте опис хоча б однією мовою.'))
          }
          const stack = technologies.split('\n').map(item => item.trim()).filter(Boolean)
          if (!stack.length || stack.length > 30 || stack.some(item => item.length > 80)) {
            throw new Error(t('Вкажіть від 1 до 30 технологій, до 80 символів кожна.'))
          }
          if (file && (!photoTypes.includes(file.type) || file.size > 8 * 1024 * 1024)) {
            throw new Error(t('JPEG, PNG або WebP, до 8 МіБ.'))
          }
          const photo = removeCover ? null : file ? await encodePhoto(file, t('Не вдалося прочитати фото.')) : undefined
          const fields = { title, descriptions, stack, photo }
          if (project) {
            await write(`${projectsPath}/${project.id}`, 'PUT', fields)
          } else {
            await write(projectsPath, 'POST', fields)
          }
          onSave(photo ? project?.id : undefined)
        })
      }}>
        <fieldset disabled={action.pending} className="min-w-0 space-y-4 disabled:opacity-75">
          <Field label={t('Назва проєкту')}>
            <input className={fieldClass} required maxLength={160} value={title} onChange={event => setTitle(event.target.value)} />
          </Field>
          <LanguageTabs initialLocale={language} label={t('Мови опису')}>
            {locale => (
              <Field label={t('Опис (Markdown)')}>
                <textarea className={`${fieldClass} min-h-36 font-mono`} lang={locale} maxLength={20000} value={descriptions[locale] ?? ''} onChange={event => {
                  const markdown = event.target.value
                  setDescriptions(previous => ({ ...previous, [locale]: markdown }))
                }} />
              </Field>
            )}
          </LanguageTabs>
          <Field label={t('Стек технологій')}>
            <textarea className={fieldClass} rows={3} required placeholder={t('Одна технологія на рядок.')} value={technologies} onChange={event => setTechnologies(event.target.value)} />
          </Field>
          <Field label={t('Фото проєкту')}>
            <input className={fieldClass} name="photo" type="file" accept={photoTypes.join(',')} disabled={removeCover} />
          </Field>
          <p className="text-sm text-muted">{t('JPEG, PNG або WebP, до 8 МіБ.')}</p>
          {(project?.photoUrl || project?.coverAsset) && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={removeCover} onChange={event => setRemoveCover(event.target.checked)} />
              {t('Прибрати поточну обкладинку')}
            </label>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <button className={saveClass} type="submit">{t('Зберегти')}</button>
            {project && (
              <button className={buttonClass} type="button" onClick={() => {
                if (!window.confirm(t('Видалити цей проєкт?'))) return
                void action.run(async () => {
                  await write(`${projectsPath}/${project.id}`, 'DELETE')
                  onDelete()
                })
              }}>{t('Видалити проєкт')}</button>
            )}
          </div>
        </fieldset>
        <Feedback {...action} pendingLabel={t('Виконується запит…')} />
      </form>
    </Modal>
  )
}
