/**
 * SEO Configuration & utilities
 */
export const SITE_URL = 'https://vpyy.github.io/AutoLP'
export const SITE_NAME = 'SaiGon Auto Art'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const SEO_CONFIG = {
  home: {
    title: 'Nâng Cấp Ô Tô & Độ Xe Ô Tô Đà Nẵng – SaiGon AutoArt',
    description: 'Nâng cấp ô tô Đà Nẵng và độ xe ô tô Đà Nẵng chuyên nghiệp: dán PPF, phim cách nhiệt VKool, decal đổi màu, âm thanh, cách âm chống ồn, detailing. Hotline 0935790790.',
    path: '/',
    image: DEFAULT_OG_IMAGE,
  },
  services: {
    title: 'Dịch Vụ Nâng Cấp Ô Tô & Độ Xe Ô Tô Đà Nẵng – SaiGon AutoArt',
    description: 'Các dịch vụ nâng cấp ô tô tại Đà Nẵng: dán PPF, dán phim cách nhiệt VKool, dán decal đổi màu, nâng cấp âm thanh, cách âm chống ồn, nội thất, ngoại thất, phụ kiện và detailing.',
    path: '/dich-vu/am-thanh',
    image: DEFAULT_OG_IMAGE,
  },
  gallery: {
    title: 'Thư Viện Hình Ảnh Nâng Cấp, Độ Xe Ô Tô Đà Nẵng – SaiGon AutoArt',
    description: 'Xem các công trình nâng cấp ô tô và độ xe thực tế tại Đà Nẵng của SaiGon AutoArt: phim cách nhiệt, PPF, wrap xe, âm thanh, nội thất cao cấp.',
    path: '/thu-vien',
    image: DEFAULT_OG_IMAGE,
  },
  contact: {
    title: 'Liên Hệ – SaiGon AutoArt | Nâng Cấp Ô Tô & Độ Xe Ô Tô Đà Nẵng',
    description: 'Liên hệ SaiGon AutoArt tại Đà Nẵng để được tư vấn nâng cấp ô tô, độ xe ô tô. Hotline 0935790790, Zalo 0794356789. Mở cửa Thứ 2 – Chủ nhật, 08:00 – 18:00.',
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
