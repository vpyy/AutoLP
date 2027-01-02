/**
 * SEO Configuration & utilities
 */
export const SITE_URL = 'https://vpyy.github.io/AutoLP'
export const SITE_NAME = 'SaiGon Auto Art'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const SEO_CONFIG = {
  home: {
    title: 'Nâng Cấp & Độ Xe Ô Tô Đà Nẵng | SaiGon Auto Art',
    description: 'Nâng cấp ô tô & độ xe ô tô Đà Nẵng: dán PPF, phim cách nhiệt, decal đổi màu, âm thanh, cách âm, detailing. Uy tín, báo giá rõ ràng. Hotline 0935790790.',
    path: '/',
    image: DEFAULT_OG_IMAGE,
  },
  services: {
    title: 'Dịch Vụ Nâng Cấp Ô Tô & Độ Xe Ô Tô Đà Nẵng – SaiGon Auto Art',
    description: 'Các dịch vụ nâng cấp ô tô tại Đà Nẵng: dán PPF, dán phim cách nhiệt VKool, dán decal đổi màu, nâng cấp âm thanh, cách âm chống ồn, nội thất, ngoại thất, phụ kiện và detailing.',
    path: '/dich-vu/am-thanh',
    image: DEFAULT_OG_IMAGE,
  },
  gallery: {
    title: 'Thư Viện Ảnh Thi Công Ô Tô Đà Nẵng | SaiGon Auto Art',
    description: 'Xem các công trình thi công thực tế tại SaiGon Auto Art Đà Nẵng: phim cách nhiệt, PPF, wrap đổi màu, âm thanh, nội thất, ngoại thất và detailing.',
    path: '/thu-vien',
    image: DEFAULT_OG_IMAGE,
  },
  contact: {
    title: 'Liên Hệ SaiGon Auto Art – Tư Vấn Ô Tô Đà Nẵng',
    description: 'Liên hệ SaiGon Auto Art tại Đà Nẵng: hotline 0935790790, Zalo 0794356789, Facebook. Mở cửa Thứ 2 – Chủ nhật, 08:00 – 18:00. Tư vấn báo giá nhanh.',
    path: '/lien-he',
    image: DEFAULT_OG_IMAGE,
  },
}

export const getCanonicalUrl = (path) => `${SITE_URL}${path}`

export const getMetaTags = (seoData) => {
  const url = getCanonicalUrl(seoData.path)
  return {
    title: seoData.title,
    description: seoData.description,
    canonical: url,
    ogTitle: seoData.title,
    ogDescription: seoData.description,
    ogUrl: url,
    ogImage: seoData.image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterTitle: seoData.title,
    twitterDescription: seoData.description,
    twitterImage: seoData.image,
  }
}
