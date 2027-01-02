import { CONTACT_INFO, SITE_URL, SITE_NAME } from './seoConfig'

/**
 * Generate Organization Schema
 */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/sgaa_logo.webp`,
  description: 'Chuyên nâng cấp, bảo vệ và hoàn thiện trải nghiệm ô tô tại TP. Đà Nẵng. Phim cách nhiệt, PPF, wrap đổi màu, âm thanh, nội thất cao cấp.',
  sameAs: [
    CONTACT_INFO.facebookLink,
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Service',
    telephone: CONTACT_INFO.businessPhone,
    email: CONTACT_INFO.email,
    areaServed: 'VN',
    availableLanguage: 'vi',
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
      timezone: 'Asia/Ho_Chi_Minh',
    },
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT_INFO.address,
    addressLocality: CONTACT_INFO.city,
    addressRegion: CONTACT_INFO.province,
    postalCode: null,
    addressCountry: CONTACT_INFO.country,
  },
  telephone: CONTACT_INFO.businessPhone,
  email: CONTACT_INFO.email,
  image: `${SITE_URL}/sgaa_logo.webp`,
}

/**
 * Generate LocalBusiness Schema
 */
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveRepair',
  name: SITE_NAME,
  image: `${SITE_URL}/sgaa_logo.webp`,
  description: 'Dịch vụ nâng cấp ô tô cao cấp: phim cách nhiệt, PPF, wrap, âm thanh, nội thất, ngoại thất tại TP. Đà Nẵng.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT_INFO.address,
    addressLocality: CONTACT_INFO.city,
    addressRegion: CONTACT_INFO.province,
    addressCountry: CONTACT_INFO.country,
  },
  telephone: CONTACT_INFO.businessPhone,
  email: CONTACT_INFO.email,
  url: SITE_URL,
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
      timezone: 'Asia/Ho_Chi_Minh',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      closes: '00:00',
      opens: '00:00',
    },
  ],
  sameAs: [
    CONTACT_INFO.facebookLink,
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '50',
  },
}

/**
 * Generate BreadcrumbList Schema
 */
export const breadcrumbSchema = (items = []) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
})

/**
 * Generate Service Schema
 */
export const serviceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.description,
  provider: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
  areaServed: 'VN',
  telephone: CONTACT_INFO.businessPhone,
})
