/**
 * InteriorService – Tab 5: Nội thất (id: noi-that)
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import CategoryImageStrip from './CategoryImageStrip'
import DataTable from './DataTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import {
  INTERIOR_BANNER,
  INTERIOR_CATEGORIES,
  INTERIOR_TABLE_COLUMNS,
  INTERIOR_TABLE_ROWS,
  SOUNDDEADENING_CATEGORIES,
  SOUNDDEADENING_TABLE_COLUMNS,
  SOUNDDEADENING_TABLE_ROWS,
} from '../../../data/services/interior'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function InteriorService({ service }) {
  const [activeCategory, setActiveCategory] = useState(null)

  const handleCategorySelect = (id) => {
    setActiveCategory(id)
    if (id) {
      setTimeout(() => {
        document.getElementById('interior-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }

  // Lấy nhãn nhóm hiện tại
  const activeCategoryInfo = [...INTERIOR_CATEGORIES.filter(c => !c.id.includes('cach-am')), ...SOUNDDEADENING_CATEGORIES].find((c) => c.id === activeCategory)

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
              style={{ color: '#D71920' }}
            >
              {service.labelEn}
            </p>
            <h2
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.label}
            </h2>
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
        {/* B. Giới thiệu + Lợi ích */}
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionTitle 
              label="Giới Thiệu" 
              title={service.label}
              className="mb-6"
            />
            <p className="leading-relaxed whitespace-pre-line" style={{ color: '#A3A3A3', lineHeight: 1.8 }}>
              {service.intro}
            </p>
            {service.target && (
              <p className="mt-4 text-sm italic" style={{ color: '#A3A3A3' }}>
                <span className="font-semibold text-white">Phù hợp cho: </span>{service.target}
              </p>
            )}
          </div>
          {service.benefits?.length > 0 && (
            <div
              className="p-6 lg:p-8"
              style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
            >
              <p className="font-display font-semibold text-white text-sm tracking-widest uppercase mb-5">
                Lợi Ích Nổi Bật
              </p>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#A3A3A3' }}>
                    <span className="shrink-0 mt-0.5" style={{ color: '#D71920', fontWeight: 'bold' }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* C. Dải ảnh hạng mục NỘI THẤT */}
        <motion.section {...fadeUp} aria-labelledby="interior-cats-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#2A2A2A' }} />
            <h2
              id="interior-cats-heading"
              className="font-display font-bold text-white text-xl uppercase tracking-widest whitespace-nowrap"
            >
              Nội Thất
            </h2>
            <div className="h-px flex-1" style={{ background: '#2A2A2A' }} />
          </div>
          <p className="mb-4 text-sm italic" style={{ color: '#A3A3A3' }}>
            Trọng tâm là <strong className="text-white">chất liệu</strong> — không phải hãng. Bọc da Nappa khác biệt hoàn toàn với da PU về cảm giác và độ bền; sàn gỗ Limousine cắt CNC khác hẳn thảm generic.
          </p>
          <CategoryImageStrip
            categories={INTERIOR_CATEGORIES.filter(c => !c.id.includes('cach-am'))}
            activeId={activeCategory}
            onSelect={handleCategorySelect}
          />
        </motion.section>

        {/* D. Dải ảnh CÁCH ÂM – ngay dưới Nội thất */}
        <motion.section {...fadeUp} aria-labelledby="sounddeadening-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#2A2A2A' }} />
            <h2
              id="sounddeadening-heading"
              className="font-display font-bold text-white text-xl uppercase tracking-widest whitespace-nowrap"
            >
              Cách Âm
            </h2>
            <div className="h-px flex-1" style={{ background: '#2A2A2A' }} />
          </div>
          <p className="mb-4 text-sm leading-relaxed" style={{ color: '#A3A3A3' }}>
            Chọn hạng mục để xem thông tin gói cách âm trong bảng bên dưới.
          </p>
          <CategoryImageStrip
            categories={SOUNDDEADENING_CATEGORIES}
            activeId={activeCategory}
            onSelect={handleCategorySelect}
          />
        </motion.section>

        {/* E. Bảng DataTable CHUNG (NỘI THẤT + CÁCH ÂM) */}
        <motion.section
          {...fadeUp}
          id="interior-table"
          aria-labelledby="interior-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="interior-table-heading"
            className="font-display font-bold text-white text-xl md:text-2xl mb-4 uppercase tracking-widest"
          >
            Chất Liệu & Gói{' '}
            <span style={{ color: '#D71920' }}>
              {activeCategoryInfo ? `– ${activeCategoryInfo.name}` : 'Nội Thất & Cách Âm'}
            </span>
          </h2>
          <DataTable
            columns={activeCategory?.includes('cach-am') ? SOUNDDEADENING_TABLE_COLUMNS : INTERIOR_TABLE_COLUMNS}
            rows={activeCategory?.includes('cach-am') ? SOUNDDEADENING_TABLE_ROWS : INTERIOR_TABLE_ROWS}
            highlightGroup={activeCategory}
            caption="Bảng chất liệu, gói nội thất và cách âm tham khảo"
          />
        </motion.section>

        {/* H. Video thực tế */}
        <ServiceVideos />

        {/* I. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
