import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import SeoHead from '../components/common/SeoHead'
import ServiceTabs from '../components/services/ServiceTabs'
import ServiceContent from '../components/services/ServiceContent'
import BrandMarquee from '../components/common/BrandMarquee'
import { SERVICE_TABS } from '../data/services'
import { CONTACT_INFO } from '../data/contact'
import { SITE_URL, SITE_NAME } from '../utils/seoConfig'

const DEFAULT_TAB = SERVICE_TABS[0].slug

// Slug cũ còn sót lại trên link nội bộ / index -> chuyển về slug hiện tại
const LEGACY_SLUG_MAP = {
  'cach-am': 'cham-soc-detailing',
}
const resolveLegacySlug = (slug) => LEGACY_SLUG_MAP[slug] || slug

const findService = (slug) => SERVICE_TABS.find((t) => t.slug === slug)

export default function Services() {
  const { slug, brand } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const service = findService(slug)
  const brandLanding = service && brand ? service.brandLanding?.[brand] : null
  const brandInfo = brandLanding
    ? service.brands?.find((item) => item.id === brand)
    : null
  const validBrand = brandInfo ? brand : null
  const activeTab = service ? service.slug : DEFAULT_TAB
  const baseService = service || SERVICE_TABS[0]
  const activeService = brandInfo
    ? {
        ...baseService,
        description: brandLanding.description,
        seo: {
          ...baseService.seo,
          title: brandLanding.title,
          description: brandLanding.description,
          h1: brandLanding.h1,
        },
      }
    : baseService

  // Slug không hợp lệ -> về tab mặc định (kể cả link cũ /dich-vu#slug)
  // Brand không hợp lệ -> về trang dịch vụ gốc
  useEffect(() => {
    if (!service) {
      const legacySlug = location.hash ? location.hash.replace('#', '') : null
      const candidate = resolveLegacySlug(slug) || resolveLegacySlug(legacySlug)
      const target = findService(candidate) ? candidate : DEFAULT_TAB
      navigate(`/dich-vu/${target}`, { replace: true })
      return
    }
    if (brand && !validBrand) {
      navigate(`/dich-vu/${service.slug}`, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, brand])

  const handleTabChange = (nextSlug) => {
    if (nextSlug === activeTab) return
    navigate(`/dich-vu/${nextSlug}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBrandChange = (nextBrandId) => {
    if (!nextBrandId || !service?.brandLanding?.[nextBrandId]) return
    if (nextBrandId === validBrand) return
    navigate(`/dich-vu/${service.slug}/${nextBrandId}`)
  }

  const seo = activeService.seo || {}
  const path = `/dich-vu/${activeService.slug}${validBrand ? `/${validBrand}` : ''}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: seo.h1 || activeService.label,
    description: seo.description || activeService.description,
    serviceType: activeService.label,
    areaServed: { '@type': 'City', name: 'Đà Nẵng' },
    provider: {
      '@type': 'AutoRepair',
      '@id': `${SITE_URL}/`,
      name: SITE_NAME,
      telephone: '+84935790790',
      url: `${SITE_URL}/`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '157-159-161 Xô Viết Nghệ Tĩnh',
        addressLocality: 'TP. Đà Nẵng',
        addressRegion: 'Đà Nẵng',
        addressCountry: 'VN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: CONTACT_INFO.latitude,
        longitude: CONTACT_INFO.longitude,
      },
      hasMap: CONTACT_INFO.googleMapsLink,
    },
    url: `${SITE_URL}${path}`,
  }

  return (
    <>
      <SeoHead
        title={seo.title || `${activeService.label} Đà Nẵng – ${SITE_NAME}`}
        description={seo.description || activeService.description}
        path={path}
      >
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </SeoHead>

      {/* Offset cho navbar fixed – tab strip là element đầu tiên */}
      <div className="pt-16 md:pt-20" />

      {/* Tab strip */}
      <ServiceTabs
        tabs={SERVICE_TABS}
        activeId={activeTab}
        onChange={handleTabChange}
      />

      {activeTab !== 'am-thanh' && <BrandMarquee />}

      {/* Panel */}
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        style={{ background: '#FFFFFF' }}
      >
        <ServiceContent
          service={activeService}
          brandFromUrl={validBrand}
          onBrandChange={handleBrandChange}
        />
      </div>
    </>
  )
}
