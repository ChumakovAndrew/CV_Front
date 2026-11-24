import { useLanguage } from '../data/localization'

export function PublicContentStatus({ status }: { status: 'loading' | 'error' }) {
  const { t } = useLanguage()
  return (
    <p className="mt-4 text-sm text-muted" role={status === 'error' ? 'alert' : 'status'}>
      {t(status === 'error' ? 'Не вдалося завантажити вміст.' : 'Завантаження…')}
    </p>
  )
}
