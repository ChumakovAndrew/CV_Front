import { useRef } from 'react'
import { useLanguage } from '../../data/localization'
import { Field } from './EditorControls'
import { cropHeight, cropWidth, fitProjectCrop, maxCropScale, type ProjectCrop, type ProjectPhotoDraft } from './projectPhoto'

type Drag = { pointer: number; x: number; y: number; pixelsPerPoint: number; crop: ProjectCrop }

export function ProjectPhotoCrop({ draft: { image, crop }, disabled, onChange }: {
  draft: ProjectPhotoDraft
  disabled: boolean
  onChange: (crop: ProjectCrop) => void
}) {
  const { t } = useLanguage()
  const drag = useRef<Drag | null>(null)
  const width = cropWidth(crop)
  const height = cropHeight(crop)
  const maxX = Math.max(0, image.naturalWidth - width)
  const maxY = Math.max(0, image.naturalHeight - height)
  const maximum = maxCropScale(image)
  const update = (next: ProjectCrop) => onChange(fitProjectCrop(image, next))

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-md border border-line bg-canvas">
        <div
          className="relative aspect-video touch-none cursor-move overflow-hidden"
          role="img"
          aria-label={t('Область кадрування 16:9')}
          onPointerDown={event => {
            if (disabled || !event.isPrimary || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = {
              pointer: event.pointerId,
              x: event.clientX,
              y: event.clientY,
              pixelsPerPoint: width / event.currentTarget.getBoundingClientRect().width,
              crop,
            }
          }}
          onPointerMove={event => {
            const start = drag.current
            if (disabled || !start || start.pointer !== event.pointerId) return
            update({
              ...start.crop,
              x: start.crop.x - (event.clientX - start.x) * start.pixelsPerPoint,
              y: start.crop.y - (event.clientY - start.y) * start.pixelsPerPoint,
            })
          }}
          onLostPointerCapture={() => { drag.current = null }}
        >
          <img src={image.src} alt="" draggable={false} className="pointer-events-none absolute max-w-none" style={{
            width: `${image.naturalWidth / width * 100}%`,
            height: `${image.naturalHeight / height * 100}%`,
            left: `${-crop.x / width * 100}%`,
            top: `${-crop.y / height * 100}%`,
          }} />
        </div>
      </div>
      <p className="text-sm text-muted">{t('Перетягніть фото в рамці або скористайтеся повзунками.')}</p>
      <Field label={t('Масштаб')}>
        <input type="range" min={0} max={100} value={Math.round((1 - crop.scale / maximum) * 100 / 0.75)} onChange={event => {
          const scale = maximum * (1 - 0.75 * event.target.valueAsNumber / 100)
          const next = { ...crop, scale }
          update({ ...next, x: crop.x + (width - cropWidth(next)) / 2, y: crop.y + (height - cropHeight(next)) / 2 })
        }} />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={t('Зсув по горизонталі')}>
          <input type="range" min={0} max={100} disabled={!maxX} value={maxX ? Math.round(crop.x / maxX * 100) : 0}
            onChange={event => update({ ...crop, x: maxX * event.target.valueAsNumber / 100 })} />
        </Field>
        <Field label={t('Зсув по вертикалі')}>
          <input type="range" min={0} max={100} disabled={!maxY} value={maxY ? Math.round(crop.y / maxY * 100) : 0}
            onChange={event => update({ ...crop, y: maxY * event.target.valueAsNumber / 100 })} />
        </Field>
      </div>
    </div>
  )
}
