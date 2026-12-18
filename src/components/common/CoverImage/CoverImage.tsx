import { useState } from 'react'
import { LuMusic, LuUser } from 'react-icons/lu'
import styles from './CoverImage.module.css'

interface CoverImageProps {
  src: string | undefined
  alt: string
  className: string
  icon?: 'music' | 'person'
  loading?: 'lazy' | 'eager'
}

function CoverImage({ src, alt, className, icon = 'music', loading }: CoverImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined)
  const hasFailed = !src || failedSrc === src

  if (hasFailed) {
    const PlaceholderIcon = icon === 'person' ? LuUser : LuMusic

    return (
      <div
        className={`${className} ${styles.coverPlaceholder}`}
        role={alt === '' ? undefined : 'img'}
        aria-label={alt === '' ? undefined : alt}
        aria-hidden={alt === '' ? true : undefined}
      >
        <PlaceholderIcon aria-hidden="true" />
      </div>
    )
  }

  return <img className={className} src={src} alt={alt} loading={loading} onError={() => setFailedSrc(src)} />
}

export default CoverImage
