import { MapPin } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { profilePhotoPath, type HomepageProfile, type OriginalProfilePhoto, type WriteContent } from '../data/api'
import { useApiContent } from '../data/useApiContent'
import { Modal } from './Modal'
import { PublicContentStatus } from './PublicContentStatus'
import { useLanguage } from '../data/localization'

const HomepageProfileEditor = lazy(() => import('./admin/HomepageProfileEditor'))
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

export function Hero({ photoSrc, write, readOriginal, onPhotoChange, profile, profileStatus, onProfileSave }: Omit<PhotoControls, 'write'> & {
  photoSrc: string
  profile: HomepageProfile
  profileStatus: 'loading' | 'ready' | 'error'
  onProfileSave: (profile: HomepageProfile) => void
  write?: WriteContent
}) {
  const { language, t } = useLanguage()
  const [editing, setEditing] = useState(false)
  const { name, role, status } = profile.text[language]
  return (
    <section id="hero" tabIndex={-1} className="pt-[15px]">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src={photoSrc}
          alt=""
          width={140}
          height={140}
          className="size-16 shrink-0 rounded-full border border-line bg-panel object-cover sm:size-35"
        />
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-[26px]/8">{name}</h1>
          <p className="mt-1 text-sm text-muted">{role}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1 text-muted">
              <MapPin size={14} aria-hidden="true" />
              {t('Київ, Україна')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-success">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />
              {status}
            </span>
          </div>
        </div>
      </div>
      {write && (
        <div className="mt-3 flex flex-wrap items-center gap-2 print:hidden">
          <EditPhotoButton write={write} readOriginal={readOriginal} onPhotoChange={onPhotoChange} />
          {profileStatus === 'ready' ? (
            <button type="button" className="cv-button" onClick={() => setEditing(true)}>
              {t('Редагувати профіль і контакти')}
            </button>
          ) : <PublicContentStatus status={profileStatus} />}
          {editing && profileStatus === 'ready' && (
            <Modal roomy title={t('Редагувати профіль і контакти')} onClose={() => setEditing(false)}>
              <Suspense fallback={<PublicContentStatus status="loading" />}>
                <HomepageProfileEditor profile={profile} write={write} onSave={saved => {
                  onProfileSave(saved)
                  setEditing(false)
                }} />
              </Suspense>
            </Modal>
          )}
        </div>
      )}
    </section>
  )
}
