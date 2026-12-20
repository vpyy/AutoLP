import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ServiceTabs from '../components/services/ServiceTabs'
import ServiceContent from '../components/services/ServiceContent'
import { SERVICE_TABS } from '../data/services'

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
      <title>Dịch Vụ – SaiGon AutoArt | Phim Cách Nhiệt, PPF, Wrap, Âm Thanh, Nội Thất</title>
      <meta
        name="description"
        content="8 dịch vụ nâng cấp ô tô chuyên nghiệp tại SaiGon AutoArt: phim cách nhiệt, dán PPF, wrap đổi màu, âm thanh, nội thất, ngoại thất, màn hình và cách âm."
      />

      {/* Offset cho navbar fixed – tab strip là element đầu tiên */}
      <div className="pt-16 md:pt-20" />

      {/* Tab strip */}
      <ServiceTabs
        tabs={SERVICE_TABS}
        activeId={activeTab}
        onChange={handleTabChange}
      />

      {/* Panel */}
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        style={{ background: '#101010' }}
      >
        <ServiceContent service={service} />
      </div>
    </>
  )
}
