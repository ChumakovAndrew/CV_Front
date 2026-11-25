import { useEffect, useState } from 'react'
import { defaultPhotoSrc, readProfilePhoto } from './api'

export function useProfilePhoto() {
  const [revision, setRevision] = useState(0)
  const [photo, setPhoto] = useState<{ revision: number; src: string }>()
  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | undefined
    void readProfilePhoto(controller.signal).then(
      (image) => {
        if (controller.signal.aborted) return
        if (image) objectUrl = URL.createObjectURL(image)
        setPhoto({ revision, src: objectUrl ?? defaultPhotoSrc })
      },
      () => {
        if (!controller.signal.aborted) setPhoto({ revision, src: defaultPhotoSrc })
      },
    )

    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [revision])

  return {
    src: photo?.revision === revision ? photo.src : defaultPhotoSrc,
    refresh: () => setRevision(current => current + 1),
  }
}
