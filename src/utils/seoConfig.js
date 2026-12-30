/**
 * SEO Configuration & utilities
 */
export const SITE_URL = 'https://vpyy.github.io/AutoLP'
export const SITE_NAME = 'SaiGon Auto Art'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const SEO_CONFIG = {
  home: {
    title: 'SaiGon Auto Art – Nâng Cấp & Độ Xe Chuyên Nghiệp Tại Đà Nẵng',
    description: 'Chuyên phim cách nhiệt, dán PPF, wrap đổi màu, âm thanh, nội thất và nâng cấp ô tô cao cấp tại TP. Đà Nẵng. Elevate Your Drive.',
    path: '/',
    image: DEFAULT_OG_IMAGE,
  },
  services: {
    title: 'Dịch Vụ Nâng Cấp & Độ Xe Ô Tô Đà Nẵng – SaiGon AutoArt',
    description: 'Các dịch vụ nâng cấp ô tô tại Đà Nẵng: dán phim cách nhiệt, dán PPF, wrap đổi màu, nâng cấp âm thanh, nội thất & cách âm, ngoại thất & khung gầm, phụ kiện và detailing.',
    path: '/dich-vu/am-thanh',
    image: DEFAULT_OG_IMAGE,
  },
  gallery: {
    title: 'Thư Viện Hình Ảnh – SaiGon Auto Art | Công Trình Độ Xe Thực Tế',
    description: 'Xem các công trình nâng cấp ô tô thực tế của SaiGon Auto Art: phim cách nhiệt, PPF, wrap xe, âm thanh, nội thất cao cấp.',
    path: '/thu-vien',
    image: DEFAULT_OG_IMAGE,
  },
  contact: {
    title: 'Liên Hệ – SaiGon Auto Art | Đặt Lịch Tư Vấn & Dịch Vụ',
    description: 'Liên hệ SaiGon Auto Art tại Đà Nẵng. Hotline 0935790790, Zalo 0794356789. Mở cửa Thứ 2 – Thứ 7, 08:00 – 18:00.',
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
