import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ApiError, profilePhotoPath, type OriginalProfilePhoto, type PhotoCrop, type WriteContent } from '../../data/api'
import { useLanguage } from '../../data/localization'
import { Feedback, Field } from './EditorControls'
import { buttonClass, fieldClass, saveClass, useAction } from './editorState'

const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp']
const photoLimit = 8 * 1024 * 1024

type PreparedPhoto = {
  image: string
  src: string
  width: number
  height: number
}
type PhotoDraft = { photo: PreparedPhoto; crop: PhotoCrop }
type DragStart = { pointer: number; x: number; y: number; scale: number; crop: PhotoCrop }

function fitCrop(photo: PreparedPhoto, crop: PhotoCrop): PhotoCrop {
  const size = Math.min(Math.max(1, Math.round(crop.size)), photo.width, photo.height)
  return {
    size,
    x: Math.min(Math.max(0, Math.round(crop.x)), photo.width - size),
    y: Math.min(Math.max(0, Math.round(crop.y)), photo.height - size),
  }
}

function cropStyles({ photo, crop }: PhotoDraft): CSSProperties {
  return {
    width: `${photo.width / crop.size * 100}%`,
    height: `${photo.height / crop.size * 100}%`,
    left: `${-crop.x / crop.size * 100}%`,
    top: `${-crop.y / crop.size * 100}%`,
  }
}

async function preparePhoto(src: string): Promise<PreparedPhoto> {
  const preview = new Image()
  preview.src = src
  try {
    await preview.decode()
  } catch {
    throw new Error('Не вдалося відкрити зображення.')
  }
  const { naturalWidth: width, naturalHeight: height } = preview
  if (width > 4096 || height > 4096) throw new Error('Фото має бути не більше 4096 × 4096 пікселів.')
  return { image: src.slice(src.indexOf(',') + 1), src, width, height }
}

async function readPhotoFile(file: File): Promise<PreparedPhoto> {
  if (!acceptedTypes.includes(file.type)) throw new Error('Виберіть JPEG, PNG або WebP.')
  if (file.size > photoLimit) throw new Error('Фото перевищує 8 МіБ.')
  const src = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Не вдалося відкрити зображення.'))
    reader.readAsDataURL(file)
  })
  return preparePhoto(src)
}

export default function ProfilePhotoEditor({ original, write, onSave }: {
  original: OriginalProfilePhoto | null
  write: WriteContent
  onSave: () => void
}) {
  const [draft, setDraft] = useState<PhotoDraft | null>(null)
  const [initialError, setInitialError] = useState('')
  const drag = useRef<DragStart | null>(null)
  const action = useAction()
  const { t } = useLanguage()

  useEffect(() => {
    if (!original) return
    let active = true
    void preparePhoto(`data:${original.contentType};base64,${original.image}`).then(
      (photo) => { if (active) setDraft({ photo, crop: fitCrop(photo, original.crop) }) },
      () => { if (active) setInitialError('Не вдалося відкрити зображення.') },
    )
    return () => { active = false }
  }, [original])

  const loading = Boolean(original && !draft && !initialError)
  const maximumSize = draft ? Math.min(draft.photo.width, draft.photo.height) : 0

  function updateCrop(crop: PhotoCrop) {
    setDraft(current => current ? { ...current, crop: fitCrop(current.photo, crop) } : current)
  }

  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault()
      if (!draft) return
      void action.run(async () => {
        try {
          await write(profilePhotoPath, 'PUT', { image: draft.photo.image, crop: draft.crop })
        } catch (error) {
          if (error instanceof ApiError && error.status === 413) throw new Error(t('Фото перевищує 8 МіБ.'))
          throw new Error(t('Не вдалося зберегти фото.'))
        }
        onSave()
      })
    }}>
      <fieldset disabled={loading || action.pending} className="space-y-4">
        <Field label={t('Файл зображення')}>
          <input className={fieldClass} type="file" accept={acceptedTypes.join(',')} onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (!file) return
            void action.run(async () => {
              let photo
              try {
                photo = await readPhotoFile(file)
              } catch (error) {
                throw new Error(t(error instanceof Error ? error.message : 'Не вдалося відкрити зображення.'))
              }
              const size = Math.min(photo.width, photo.height)
              const crop = fitCrop(photo, { x: (photo.width - size) / 2, y: (photo.height - size) / 2, size })
              setInitialError('')
              setDraft({ photo, crop })
            })
          }} />
        </Field>
        {draft && (
          <>
            <div className="flex flex-wrap items-start gap-4">
              <div
                className="relative aspect-square w-56 max-w-full touch-none cursor-move overflow-hidden rounded border border-line bg-canvas"
                role="img"
                aria-label={t('Область кадрування')}
                onPointerDown={(event) => {
                  if (action.pending || !event.isPrimary || event.button !== 0) return
                  event.currentTarget.setPointerCapture(event.pointerId)
                  drag.current = {
                    pointer: event.pointerId, x: event.clientX, y: event.clientY, crop: draft.crop,
                    scale: draft.crop.size / event.currentTarget.getBoundingClientRect().width,
                  }
                }}
                onPointerMove={(event) => {
                  const start = drag.current
                  if (action.pending || !start || start.pointer !== event.pointerId) return
                  updateCrop({
                    ...start.crop,
                    x: start.crop.x - (event.clientX - start.x) * start.scale,
                    y: start.crop.y - (event.clientY - start.y) * start.scale,
                  })
                }}
                onLostPointerCapture={() => { drag.current = null }}
              >
                <img src={draft.photo.src} alt="" draggable={false} className="pointer-events-none absolute max-w-none" style={cropStyles(draft)} />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted">{t('Мініатюра')}</p>
                <div className="relative size-16 overflow-hidden rounded-full border border-line bg-canvas">
                  <img src={draft.photo.src} alt="" className="absolute max-w-none" style={cropStyles(draft)} />
                </div>
              </div>
            </div>
            <p className="text-sm text-muted">{t('Перетягніть фото в рамці або скористайтеся повзунками.')}</p>
            <Field label={t('Масштаб')}>
              <input type="range" min={0} max={maximumSize - 1} value={maximumSize - draft.crop.size} onChange={(event) => {
                const size = maximumSize - event.target.valueAsNumber
                const offset = (draft.crop.size - size) / 2
                updateCrop({ x: draft.crop.x + offset, y: draft.crop.y + offset, size })
              }} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={t('Зсув по горизонталі')}>
                <input type="range" min={0} max={draft.photo.width - draft.crop.size} value={draft.crop.x} onChange={(event) => updateCrop({ ...draft.crop, x: event.target.valueAsNumber })} />
              </Field>
              <Field label={t('Зсув по вертикалі')}>
                <input type="range" min={0} max={draft.photo.height - draft.crop.size} value={draft.crop.y} onChange={(event) => updateCrop({ ...draft.crop, y: event.target.valueAsNumber })} />
              </Field>
            </div>
          </>
        )}
        <div className="flex flex-wrap gap-2">
          <button className={saveClass} type="submit" disabled={!draft}>{t('Зберегти фото')}</button>
          {original && (
            <button className={buttonClass} type="button" onClick={() => {
              if (!window.confirm(t('Видалити фото профілю?'))) return
              void action.run(async () => {
                try {
                  await write(profilePhotoPath, 'DELETE')
                } catch {
                  throw new Error(t('Не вдалося видалити фото.'))
                }
                onSave()
              })
            }}>{t('Видалити фото')}</button>
          )}
        </div>
      </fieldset>
      <Feedback {...action} pending={loading || action.pending} error={action.error || t(initialError)} pendingLabel={t('Виконується запит…')} />
    </form>
  )
}
