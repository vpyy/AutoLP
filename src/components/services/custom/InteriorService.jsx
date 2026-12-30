/**
 * InteriorService – Tab 5: Nội thất & Cách âm (id: noi-that)
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import CategoryImageStrip from './CategoryImageStrip'
import ServicePriceTable from './ServicePriceTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import {
  INTERIOR_BANNER,
  INTERIOR_CATEGORIES,
  INTERIOR_PRICE_COLUMNS,
  INTERIOR_PRICE_ROWS,
  INTERIOR_PRICE_NOTE,
  INTERIOR_PRICE_TABS,
  SOUNDDEADENING_CATEGORIES,
  SOUNDDEADENING_BRANDS,
} from '../../../data/services/interior'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function InteriorService({ service }) {
  const [activeInterior, setActiveInterior] = useState(null)
  const [activeInteriorTab, setActiveInteriorTab] = useState(INTERIOR_PRICE_TABS[0].id)
  const [activeSound, setActiveSound] = useState(null)
  const [activeBrandId, setActiveBrandId] = useState(SOUNDDEADENING_BRANDS[0].id)

  const activeInteriorTabInfo =
    INTERIOR_PRICE_TABS.find((tab) => tab.id === activeInteriorTab) || INTERIOR_PRICE_TABS[0]
  const visibleInteriorRows = INTERIOR_PRICE_ROWS.filter(
    (row) => row.groupKey === activeInteriorTabInfo.id
  )
  const activeBrand =
    SOUNDDEADENING_BRANDS.find((brand) => brand.id === activeBrandId) || SOUNDDEADENING_BRANDS[0]
  const activeSoundCategory = SOUNDDEADENING_CATEGORIES.find((cat) => cat.id === activeSound)

  const scrollToSection = (id) => {
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleInteriorSelect = (id) => {
    setActiveInterior(id)
    if (!id) return
    if (INTERIOR_PRICE_TABS.some((tab) => tab.id === id)) {
      setActiveInteriorTab(id)
    }
    scrollToSection('interior-table')
  }

  const handleSoundSelect = (id) => {
    setActiveSound(id)
    if (id) scrollToSection('soundproofing-table')
  }

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <img
          src={INTERIOR_BANNER.image}
          alt={INTERIOR_BANNER.imageAlt}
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
        {/* C. Dải ảnh hạng mục NỘI THẤT */}
        <motion.section {...fadeUp} aria-labelledby="interior-cats-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#141414' }} />
            <h2
              id="interior-cats-heading"
              className="font-display font-bold text-[#141414] text-2xl md:text-3xl leading-tight tracking-normal"
            >
              Nội Thất
            </h2>
            <div className="h-px flex-1" style={{ background: '#141414' }} />
          </div>
          <p className="mb-4 text-sm italic" style={{ color: '#4A4A4A' }}>
            Trọng tâm là <strong className="text-[#141414]">chất liệu</strong> — không phải hãng. Bọc da Nappa khác biệt hoàn toàn với da PU về cảm giác và độ bền; sàn gỗ Limousine cắt CNC khác hẳn thảm generic.
          </p>
          <CategoryImageStrip
            categories={INTERIOR_CATEGORIES}
            activeId={activeInterior}
            onSelect={handleInteriorSelect}
          />
        </motion.section>

        {/* Bảng giá NỘI THẤT – ngay sau danh mục Nội thất */}
        <motion.section
          {...fadeUp}
          id="interior-table"
          aria-labelledby="interior-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="interior-table-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-5 leading-tight tracking-normal"
          >
            Bảng Giá <span style={{ color: '#D71920' }}>Nội Thất</span>
          </h2>

          <div
            role="tablist"
            aria-label="Nhóm sản phẩm nội thất"
            className="flex flex-wrap gap-2 md:gap-3 mb-6"
          >
            {INTERIOR_PRICE_TABS.map((tab) => {
              const isActive = tab.id === activeInteriorTabInfo.id
              return (
                <button
                  key={tab.id}
                  id={`interior-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="interior-price-panel"
                  onClick={() => setActiveInteriorTab(tab.id)}
                  className={`filter-btn ${isActive ? 'filter-btn-active' : ''} px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none`}
                >
                  {tab.name}
                </button>
              )
            })}
          </div>

          <div
            id="interior-price-panel"
            role="tabpanel"
            aria-labelledby={`interior-tab-${activeInteriorTabInfo.id}`}
          >
            <ServicePriceTable
              key={activeInteriorTabInfo.id}
              columns={INTERIOR_PRICE_COLUMNS}
              rows={visibleInteriorRows}
              caption={`Bảng giá nội thất – ${activeInteriorTabInfo.name}`}
              minWidth="820px"
            />
            <p className="mt-3 text-xs italic" style={{ color: '#595959' }}>
              * {INTERIOR_PRICE_NOTE}
            </p>
            <div className="mt-5">
              <Link to="/lien-he" className="btn-primary inline-flex">
                <Phone size={14} />
                LIÊN HỆ BÁO GIÁ
              </Link>
            </div>
          </div>
        </motion.section>

        {/* D. Dải ảnh CÁCH ÂM – ngay sau bảng giá Nội thất */}
        <motion.section {...fadeUp} aria-labelledby="sounddeadening-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#141414' }} />
            <h2
              id="sounddeadening-heading"
              className="font-display font-bold text-[#141414] text-2xl md:text-3xl leading-tight tracking-normal"
            >
              Cách Âm
            </h2>
            <div className="h-px flex-1" style={{ background: '#141414' }} />
          </div>
          <p className="mb-4 text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
            Chọn vị trí để xem bảng giá cách âm bên dưới, lọc theo thương hiệu DrARTEX hoặc Vibrofiltr.
          </p>
          <CategoryImageStrip
            categories={SOUNDDEADENING_CATEGORIES}
            activeId={activeSound}
            onSelect={handleSoundSelect}
          />
        </motion.section>

        {/* Bảng giá CÁCH ÂM – lọc DrARTEX / Vibrofiltr */}
        <motion.section
          {...fadeUp}
          id="soundproofing-table"
          aria-labelledby="soundproofing-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="soundproofing-table-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-5 leading-tight tracking-normal"
          >
            Bảng Giá <span style={{ color: '#D71920' }}>Cách Âm</span>
          </h2>

          <div
            role="tablist"
            aria-label="Thương hiệu cách âm"
            className="flex flex-wrap gap-2 md:gap-3 mb-6"
          >
            {SOUNDDEADENING_BRANDS.map((brand) => {
              const isActive = brand.id === activeBrand.id
              return (
                <button
                  key={brand.id}
                  id={`sound-tab-${brand.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="sound-brand-panel"
                  onClick={() => setActiveBrandId(brand.id)}
                  className={`filter-btn ${isActive ? 'filter-btn-active' : ''} px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none`}
                >
                  {brand.name}
                </button>
              )
            })}
          </div>

          <div
            id="sound-brand-panel"
            role="tabpanel"
            aria-labelledby={`sound-tab-${activeBrand.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeBrand.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-4">
                  <h3 className="font-display font-bold text-[#141414] text-base md:text-lg leading-tight">
                    {activeBrand.heading}
                  </h3>
                  {activeBrand.description && (
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
                      {activeBrand.description}
                    </p>
                  )}
                </div>

                <div className="space-y-8">
                  {activeBrand.tables.map((table) => (
                    <div key={table.key}>
                      {table.title && (
                        <h4 className="font-display font-bold text-[#141414] text-sm md:text-base uppercase tracking-wide mb-3">
                          {table.title}
                        </h4>
                      )}
                      <ServicePriceTable
                        columns={table.columns}
                        rows={table.rows}
                        caption={`Bảng giá ${activeBrand.name} – ${table.title || activeBrand.heading}`}
                        minWidth={
                          table.columns.length > 5
                            ? '1120px'
                            : table.columns.length === 4
                              ? '820px'
                              : '760px'
                        }
                        highlightMatch={activeSoundCategory?.match || null}
                      />
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs italic" style={{ color: '#595959' }}>
                  * {activeBrand.note}
                </p>
                <div className="mt-5">
                  <Link to="/lien-he" className="btn-primary inline-flex">
                    <Phone size={14} />
                    LIÊN HỆ BÁO GIÁ
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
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

        {/* H. Video thực tế */}
        <ServiceVideos serviceId={service.id} />

        {/* I. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
