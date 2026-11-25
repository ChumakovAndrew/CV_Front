import { lazy, Suspense, useState } from 'react'
import { profilePhotoPath, type OriginalProfilePhoto, type WriteContent } from '../data/api'
import { useApiContent } from '../data/useApiContent'
import { Modal } from './Modal'
import { PublicContentStatus } from './PublicContentStatus'
import { useLanguage } from '../data/localization'

const ProfilePhotoEditor = lazy(() => import('./admin/ProfilePhotoEditor'))

type PhotoControls = {
  write: WriteContent
  readOriginal: (path: string, signal: AbortSignal) => Promise<OriginalProfilePhoto | null>
  onPhotoChange: () => void
}

function EditPhotoButton({ write, readOriginal, onPhotoChange }: PhotoControls) {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  const original = useApiContent(open ? profilePhotoPath : null, readOriginal)

  return (
    <>
      <button type="button" className="cv-button print:hidden" onClick={() => setOpen(true)}>{t('Редагувати фото')}</button>
      {open && (
        <Modal title={t('Фото профілю')} onClose={() => setOpen(false)}>
          {original.status === 'ready' ? (
            <Suspense fallback={<PublicContentStatus status="loading" />}>
              <ProfilePhotoEditor original={original.data} write={write} onSave={() => {
                setOpen(false)
                onPhotoChange()
              }} />
            </Suspense>
          ) : <PublicContentStatus status={original.status} />}
        </Modal>
      )}
    </>
  )
}

export function Hero({ photoSrc, write, readOriginal, onPhotoChange }: Omit<PhotoControls, 'write'> & {
  photoSrc: string
  write?: WriteContent
}) {
  const { t } = useLanguage()
  return (
    <section id="hero" tabIndex={-1} className="pt-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src={photoSrc}
          alt=""
          width={112}
          height={112}
          className="size-16 shrink-0 rounded-full border border-line bg-panel object-cover sm:size-28"
        />
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{t('Андрій Чумаков')}</h1>
          <p className="text-sm text-muted">@ChumakovAndrew</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
            <p className="text-muted">{t('Фронтенд-розробник')}</p>
            <span className="rounded-full bg-topic px-2 py-0.5 font-medium text-success">{t('Відкритий до пропозицій')}</span>
          </div>
        </div>
      </div>
      {write && <div className="mt-3"><EditPhotoButton write={write} readOriginal={readOriginal} onPhotoChange={onPhotoChange} /></div>}
    </section>
  )
}
