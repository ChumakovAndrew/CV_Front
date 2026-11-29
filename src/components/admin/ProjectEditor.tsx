import { useState } from 'react'
import { projectsPath, type Project, type WriteContent } from '../../data/api'
import { useLanguage, type Language } from '../../data/localization'
import { Modal } from '../Modal'
import { Field, Feedback } from './EditorControls'
import { LanguageTabs } from './LanguageTabs'
import { ProjectPhotoCrop } from './ProjectPhotoCrop'
import { centeredProjectCrop, encodeProjectCrop, projectPhotoLimit, projectPhotoTypes, type ProjectPhotoDraft } from './projectPhoto'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

async function readProjectPhoto(file: File, errorMessage: string) {
  const src = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error(errorMessage))
    reader.readAsDataURL(file)
  })
  const image = new Image()
  image.src = src
  try {
    await image.decode()
  } catch {
    throw new Error(errorMessage)
  }
  return image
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
  const [repositoryUrl, setRepositoryUrl] = useState(project?.repositoryUrl ?? '')
  const [demoUrl, setDemoUrl] = useState(project?.demoUrl ?? '')
  const [photoDraft, setPhotoDraft] = useState<ProjectPhotoDraft | null>(null)
  const [removeCover, setRemoveCover] = useState(false)
  const action = useAction()

  return (
    <Modal title={t(project ? 'Редагувати проєкт' : 'Додати проєкт')} onClose={() => {
      if (!action.pending) onClose()
    }}>
      <form className="space-y-4" onSubmit={(event) => {
        event.preventDefault()
        void action.run(async () => {
          if (!Object.values(descriptions).some(markdown => markdown.trim())) {
            throw new Error(t('Додайте опис хоча б однією мовою.'))
          }
          const stack = technologies.split('\n').map(item => item.trim()).filter(Boolean)
          if (!stack.length || stack.length > 30 || stack.some(item => item.length > 80)) {
            throw new Error(t('Вкажіть від 1 до 30 технологій, до 80 символів кожна.'))
          }
          const photo = removeCover ? null : photoDraft
            ? encodeProjectCrop(photoDraft, t('Не вдалося обрізати фото.')) : undefined
          const fields = {
            title, descriptions, stack, photo,
            repositoryUrl: repositoryUrl.trim() || null,
            demoUrl: demoUrl.trim() || null,
          }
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
          <Field label={t('Посилання на репозиторій')}>
            <input className={fieldClass} type="url" maxLength={2048} placeholder="https://" value={repositoryUrl} onChange={event => setRepositoryUrl(event.target.value)} />
          </Field>
          <Field label={t('Посилання на демо')}>
            <input className={fieldClass} type="url" maxLength={2048} placeholder="https://" value={demoUrl} onChange={event => setDemoUrl(event.target.value)} />
          </Field>
          <Field label={t('Фото проєкту')}>
            <input className={fieldClass} type="file" accept={projectPhotoTypes.join(',')} disabled={removeCover} onChange={event => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ''
              if (!file) return
              void action.run(async () => {
                if (!projectPhotoTypes.includes(file.type) || file.size > projectPhotoLimit) {
                  throw new Error(t('JPEG, PNG або WebP, до 8 МіБ.'))
                }
                const image = await readProjectPhoto(file, t('Не вдалося прочитати фото.'))
                if (image.naturalWidth > 4096 || image.naturalHeight > 4096) {
                  throw new Error(t('Фото має бути не більше 4096 × 4096 пікселів.'))
                }
                setPhotoDraft({ image, crop: centeredProjectCrop(image) })
              })
            }} />
          </Field>
          <p className="text-sm text-muted">{t('JPEG, PNG або WebP, до 8 МіБ.')}</p>
          {photoDraft && !removeCover && (
            <>
              <ProjectPhotoCrop draft={photoDraft} disabled={action.pending} onChange={crop => {
                setPhotoDraft(previous => previous && { ...previous, crop })
              }} />
              <button className={buttonClass} type="button" onClick={() => setPhotoDraft(null)}>{t('Скасувати вибір фото')}</button>
            </>
          )}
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
