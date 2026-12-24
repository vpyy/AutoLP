import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { SITE_URL, SITE_NAME } from '../../utils/seoConfig'

export default function SeoHead({
  title,
  description,
  path = '/',
  image,
  children
}) {
  const canonicalUrl = `${SITE_URL}${path}`
  const ogImage = image || `${SITE_URL}/og-image.jpg`

  // Gỡ thẻ meta/canonical tĩnh trong index.html sau khi Helmet gắn thẻ của trang hiện tại,
  // tránh bị trùng 2 canonical / 2 meta description trên DOM.
  useEffect(() => {
    document
      .querySelectorAll(
        'link[rel="canonical"]:not([data-rh]), meta[name="description"]:not([data-rh]), meta[name="robots"]:not([data-rh]), meta[property^="og:"]:not([data-rh]), meta[name^="twitter:"]:not([data-rh])'
      )
      .forEach((el) => el.remove())
  }, [canonicalUrl, title])

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="vi_VN" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional metadata */}
      <meta name="robots" content="index, follow" />

      {children}
    </Helmet>
  )
}
