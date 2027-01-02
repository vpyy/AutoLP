/**
 * ChassisService – Tab Khung gầm (id: khung-gam)
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import CategoryImageStrip from './CategoryImageStrip'
import DataTable from './DataTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import ResponsiveImage from '../../common/ResponsiveImage'
import {
  CHASSIS_BANNER,
  CHASSIS_CATEGORIES,
  EXTERIOR_TABLE_COLUMNS,
  EXTERIOR_TABLE_ROWS,
  EXTERIOR_PRICE_NOTE,
} from '../../../data/services/exteriorChassis'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

const CHASSIS_IDS = new Set(CHASSIS_CATEGORIES.map((cat) => cat.id))
const CHASSIS_TABLE_ROWS = EXTERIOR_TABLE_ROWS.filter((row) => CHASSIS_IDS.has(row.group))

export default function ChassisService({ service }) {
  const [activeChassis, setActiveChassis] = useState(null)

  const scrollToTable = (id) => {
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleChassisSelect = (id) => {
    setActiveChassis(id)
    if (id) scrollToTable('exterior-chassis-table')
  }

  const toggleChassisTab = (id) => {
    setActiveChassis((prev) => (prev === id ? null : id))
  }

  const activeChassisInfo = CHASSIS_CATEGORIES.find((cat) => cat.id === activeChassis)

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <ResponsiveImage sizes="100vw" fetchpriority="high"
          src={CHASSIS_BANNER.image}
          alt={CHASSIS_BANNER.imageAlt}
          className="w-full h-full object-cover absolute inset-0"
          loading="eager"
          width={1200}
          height={480}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.3))' }}
        />
        <div className="relative z-10 container-custom flex items-center" style={{ minHeight: '260px' }}>
          <div className="py-12">
            <p
              className="font-display font-semibold text-sm tracking-[0.22em] uppercase mb-2"
              style={{ color: '#F0C612' }}
            >
              {service.labelEn}
            </p>
            <h1
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.seo?.h1 || service.label}
            </h1>
            <p
              className="max-w-xl leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}
            >
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom space-y-16 py-14">
        {/* B. Danh mục + bảng giá KHUNG GẦM */}
        <motion.section {...fadeUp} aria-labelledby="chassis-heading">
          <h2
            id="chassis-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-3 leading-tight tracking-normal"
          >
            Hạng Mục <span style={{ color: '#D71920' }}>Khung Gầm</span>
          </h2>
          <p className="mb-6 text-sm" style={{ color: '#4A4A4A' }}>
            Nâng cấp khung gầm giúp xe vận hành chắc chắn, ổn định và an toàn hơn.
          </p>
          <CategoryImageStrip
            categories={CHASSIS_CATEGORIES}
            activeId={activeChassis}
            onSelect={handleChassisSelect}
          />

          <div
            id="exterior-chassis-table"
            aria-labelledby="exterior-chassis-table-heading"
            style={{ scrollMarginTop: '100px' }}
            className="mt-10"
          >
            <h3
              id="exterior-chassis-table-heading"
              className="font-display font-bold text-[#141414] text-xl md:text-2xl mb-4 leading-tight tracking-normal"
            >
              Bảng Giá Khung Gầm{' '}
              <span style={{ color: '#D71920' }}>
                {activeChassisInfo ? `– ${activeChassisInfo.name}` : 'Tham Khảo'}
              </span>
            </h3>

            <div
              role="tablist"
              aria-label="Lọc bảng giá khung gầm"
              className="flex flex-wrap gap-2 md:gap-3 mb-5"
            >
              {CHASSIS_CATEGORIES.map((cat) => {
                const isActive = activeChassis === cat.id
                return (
                  <button
                    key={cat.id}
                    id={`chassis-tab-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="exterior-chassis-price-panel"
                    onClick={() => toggleChassisTab(cat.id)}
                    className={`filter-btn ${isActive ? 'filter-btn-active' : ''} px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none`}
                  >
                    {cat.name}
                  </button>
                )
              })}
            </div>

            <div
              id="exterior-chassis-price-panel"
              role="tabpanel"
              aria-labelledby={activeChassis ? `chassis-tab-${activeChassis}` : undefined}
            >
              <DataTable
                columns={EXTERIOR_TABLE_COLUMNS}
                rows={CHASSIS_TABLE_ROWS}
                highlightGroup={activeChassis}
                caption="Bảng giá khung gầm tham khảo"
                hideDemoNotice
                minWidth="900px"
              />
              <p className="mt-3 text-xs italic" style={{ color: '#595959' }}>
                * {EXTERIOR_PRICE_NOTE}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Giới thiệu + Lợi ích – đặt sau bảng giá */}
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionTitle
              label="Giới Thiệu"
              title={service.label}
              className="mb-6"
            />
            <p className="leading-relaxed whitespace-pre-line" style={{ color: '#4A4A4A', lineHeight: 1.8 }}>
              {service.intro}
            </p>
            {service.target && (
              <p className="mt-4 text-sm italic" style={{ color: '#4A4A4A' }}>
                <span className="font-semibold text-[#141414]">Phù hợp cho: </span>{service.target}
              </p>
            )}
          </div>
          {service.benefits?.length > 0 && (
            <div
              className="p-6 lg:p-8"
              style={{ background: '#F5F5F5', border: '1px solid #141414' }}
            >
              <p className="font-display font-bold text-[#141414] text-xl mb-5 leading-tight tracking-normal">
                Lợi Ích Nổi Bật
              </p>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#4A4A4A' }}>
                    <span className="shrink-0 mt-0.5" style={{ color: '#D71920', fontWeight: 'bold' }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* D. Video thực tế */}
        <ServiceVideos serviceId={service.id} />

        {/* E. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
