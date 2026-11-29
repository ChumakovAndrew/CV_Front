const frameWidth = 16
const frameHeight = 9

export const projectPhotoTypes = ['image/jpeg', 'image/png', 'image/webp']
export const projectPhotoLimit = 8 * 1024 * 1024

export type ProjectCrop = { x: number; y: number; scale: number }
export type ProjectPhotoDraft = { image: HTMLImageElement; crop: ProjectCrop }

export function cropWidth(crop: ProjectCrop) {
  return frameWidth * crop.scale
}

export function cropHeight(crop: ProjectCrop) {
  return frameHeight * crop.scale
}

export function maxCropScale(image: HTMLImageElement) {
  return Math.min(image.naturalWidth / frameWidth, image.naturalHeight / frameHeight)
}

export function fitProjectCrop(image: HTMLImageElement, crop: ProjectCrop): ProjectCrop {
  return {
    ...crop,
    x: Math.min(Math.max(0, crop.x), Math.max(0, image.naturalWidth - cropWidth(crop))),
    y: Math.min(Math.max(0, crop.y), Math.max(0, image.naturalHeight - cropHeight(crop))),
  }
}

export function centeredProjectCrop(image: HTMLImageElement): ProjectCrop {
  const scale = maxCropScale(image)
  return {
    x: (image.naturalWidth - frameWidth * scale) / 2,
    y: (image.naturalHeight - frameHeight * scale) / 2,
    scale,
  }
}

export function encodeProjectCrop({ image, crop }: ProjectPhotoDraft, errorMessage: string) {
  const canvas = document.createElement('canvas')
  const units = Math.max(1, Math.min(100, Math.floor(crop.scale)))
  canvas.width = frameWidth * units
  canvas.height = frameHeight * units
  const context = canvas.getContext('2d')
  if (!context) throw new Error(errorMessage)
  context.drawImage(image, crop.x, crop.y, cropWidth(crop), cropHeight(crop), 0, 0, canvas.width, canvas.height)
  const data = canvas.toDataURL('image/webp', 0.92)
  return data.slice(data.indexOf(',') + 1)
}
