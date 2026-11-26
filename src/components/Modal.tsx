import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../data/localization'

export function Modal({ title, onClose, children, wide = false, roomy = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean; roomy?: boolean }) {
  const dimensions = roomy
    ? 'min-h-[min(44rem,calc(100dvh-1rem))] max-h-[calc(100dvh-1rem)] max-w-3xl'
    : `max-h-[calc(100dvh-2rem)] ${wide ? 'max-w-5xl' : 'max-w-2xl'}`
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { t } = useLanguage()
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className={`fixed inset-0 m-auto w-[calc(100%-2rem)] ${dimensions} flex-col overflow-hidden rounded-xl border border-line bg-panel text-ink open:flex shadow-xl backdrop:bg-black/60`}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-3">
        <h2 id={titleId} className="text-xl font-semibold">{title}</h2>
        <button type="button" autoFocus className="cv-button size-8 justify-center p-0" aria-label={t('Закрити')} onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="cv-content min-h-0 overflow-y-auto overscroll-contain p-5 focus-visible:-outline-offset-2" tabIndex={0}>
        {children}
      </div>
    </dialog>
  )
}
