import { useTranslation } from 'react-i18next'
import { asset } from 'src/core/helpers'
import { type ImageId, images } from 'src/data/images'

interface PhotoProps {
  id: ImageId
  /** The rendered width, as in the HTML sizes attribute. */
  sizes: string
  className?: string
  isPriority?: boolean
}

const Photo = ({ id, sizes, className = '', isPriority = false }: PhotoProps) => {
  const { t } = useTranslation()
  const { file, width, height } = images[id]
  const srcSet = (format: string) =>
    [400, width].map((w) => `${asset(`images/${file}-${w}.${format}`)} ${w}w`).join(', ')

  return (
    <picture>
      <source type='image/avif' srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={asset(`images/${file}-${width}.webp`)}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={t(`images.${id}`)}
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        decoding='async'
        className={`size-full object-cover ${className}`}
      />
    </picture>
  )
}

export default Photo
