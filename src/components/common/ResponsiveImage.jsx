import { useRef } from 'react'
import { useInView } from 'framer-motion'
import imageMetadata from 'virtual:responsive-images'

export default function ResponsiveImage({
  as: Component = 'img',
  src,
  sizes = '(min-width: 1024px) 33vw, 50vw',
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  defer = false,
  ...props
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '300px', once: true })
  const image = imageMetadata[src]
  const canLoad = !defer || inView
  const placeholder = src?.startsWith('data:image/svg+xml')

  return (
    <Component
      {...props}
      ref={defer ? ref : undefined}
      src={canLoad ? src : undefined}
      data-src={defer ? src : undefined}
      srcSet={canLoad ? image?.srcSet : undefined}
      sizes={image?.srcSet ? sizes : undefined}
      width={width ?? image?.width ?? (placeholder ? 400 : 1200)}
      height={height ?? image?.height ?? (placeholder ? 400 : 800)}
      loading={loading}
      decoding={decoding}
    />
  )
}
