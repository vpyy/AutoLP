import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SeoHead from '../components/common/SeoHead'
import ServiceTabs from '../components/services/ServiceTabs'
import ServiceContent from '../components/services/ServiceContent'
import BrandMarquee from '../components/common/BrandMarquee'
import { SERVICE_TABS } from '../data/services'
import { SEO_CONFIG } from '../utils/seoConfig'

const DEFAULT_TAB = SERVICE_TABS[0].slug

function getHashSlug(hash) {
  return hash ? hash.replace('#', '') : null
}

export default function Services() {
  const location = useLocation()
  const navigate  = useNavigate()
  const hashSlug  = getHashSlug(location.hash)
  const activeTab = SERVICE_TABS.find((t) => t.slug === hashSlug) ? hashSlug : DEFAULT_TAB
  const service   = SERVICE_TABS.find((t) => t.slug === activeTab)

  // When tab changes, update hash without scrolling to top
  const handleTabChange = (slug) => {
    navigate(`/dich-vu#${slug}`, { replace: false })
    // Scroll to top of content area smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // On mount, if no valid hash, set default
  useEffect(() => {
    if (!hashSlug || !SERVICE_TABS.find((t) => t.slug === hashSlug)) {
      navigate(`/dich-vu#${DEFAULT_TAB}`, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <SeoHead {...SEO_CONFIG.services} />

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
        <ServiceContent service={service} />
      </div>
    </>
  )
}
