export type ImageId = 'facade' | 'salon' | 'entrance' | 'laser' | 'manicure' | 'window' | 'emblem' | 'coffee'

interface ImageData {
  file: string
  width: number
  height: number
}

/** Each file exists in /public/images as <file>-400 and <file>-<width>, in AVIF and WebP. */
export const images: Record<ImageId, ImageData> = {
  facade: { file: 'mb-aesthetics-house-facade', width: 1066, height: 752 },
  salon: { file: 'mb-aesthetics-house-salon', width: 682, height: 824 },
  entrance: { file: 'mb-aesthetics-house-entrance', width: 734, height: 822 },
  laser: { file: 'mb-aesthetics-house-laser-device', width: 514, height: 828 },
  manicure: { file: 'mb-aesthetics-house-manicure-corner', width: 730, height: 820 },
  window: { file: 'mb-aesthetics-house-window-table', width: 730, height: 830 },
  emblem: { file: 'mb-aesthetics-house-emblem-wall', width: 514, height: 516 },
  coffee: { file: 'mb-aesthetics-house-coffee', width: 1050, height: 624 }
}
