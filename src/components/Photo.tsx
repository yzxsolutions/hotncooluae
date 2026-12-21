import { manifest, photos, type PhotoName } from '../data/photos'

interface PhotoProps {
  name: PhotoName
  /** How wide the photo is on screen, in the `sizes` attribute format */
  sizes: string
  className?: string
  focus?: string
  /** The main photo on a page: load it first */
  priority?: boolean
  /** Use when nearby text already says what the photo shows */
  decorative?: boolean
}

export function photoSrcSet(name: PhotoName, format: 'avif' | 'webp') {
  const { folder, widths } = manifest[name]
  return widths.map((w) => `/images/${folder}/${name}-${w}.${format} ${w}w`).join(', ')
}

export function Photo({ name, sizes, className, focus, priority, decorative }: PhotoProps) {
  const { folder, width, height, widths } = manifest[name]
  const fallback = widths[Math.min(2, widths.length - 1)]
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={photoSrcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(name, 'webp')} sizes={sizes} />
      <img
        src={`/images/${folder}/${name}-${fallback}.webp`}
        alt={decorative ? '' : photos[name].alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={className}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </picture>
  )
}
