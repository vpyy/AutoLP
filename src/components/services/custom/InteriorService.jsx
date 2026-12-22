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
  const [activeGroup, setActiveGroup] = useState('interior')
  const [activeCategory, setActiveCategory] = useState(null)

  const scrollToTable = () => {
    setTimeout(() => {
      document.getElementById('interior-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleInteriorSelect = (id) => {
    setActiveGroup('interior')
    setActiveCategory(id)
    if (id) scrollToTable()
  }

  const handleSounddeadeningSelect = (id) => {
    setActiveGroup('sound')
    setActiveCategory(id)
    if (id) scrollToTable()
  }

  const isSound = activeGroup === 'sound'
  const activeColumns = isSound ? SOUNDDEADENING_TABLE_COLUMNS : INTERIOR_TABLE_COLUMNS
  const activeRows = isSound ? SOUNDDEADENING_TABLE_ROWS : INTERIOR_TABLE_ROWS
  const activeCategories = isSound ? SOUNDDEADENING_CATEGORIES : INTERIOR_CATEGORIES
  const activeName = activeCategories.find((c) => c.id === activeCategory)?.name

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
              style={{ color: '#D4AF37' }}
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
            <p className="leading-relaxed whitespace-pre-line" style={{ color: '#4A463E', lineHeight: 1.8 }}>
              {service.intro}
            </p>
            {service.target && (
              <p className="mt-4 text-sm italic" style={{ color: '#4A463E' }}>
                <span className="font-semibold text-[#1A1A1A]">Phù hợp cho: </span>{service.target}
              </p>
            )}
          </div>
          {service.benefits?.length > 0 && (
            <div
              className="p-6 lg:p-8"
              style={{ background: '#FAF7F0', border: '1px solid #E6DECB' }}
            >
              <p className="font-display font-semibold text-[#1A1A1A] text-sm tracking-widest uppercase mb-5">
                Lợi Ích Nổi Bật
              </p>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#4A463E' }}>
                    <span className="shrink-0 mt-0.5" style={{ color: '#8C6A1F', fontWeight: 'bold' }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* C. Dải ảnh hạng mục nội thất */}
        <motion.section {...fadeUp} aria-labelledby="interior-cats-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#E6DECB' }} />
            <h2
              id="interior-cats-heading"
              className="font-display font-bold text-[#1A1A1A] text-xl uppercase tracking-widest whitespace-nowrap"
            >
              Hạng Mục Nội Thất
            </h2>
            <div className="h-px flex-1" style={{ background: '#E6DECB' }} />
          </div>
          <p className="mb-4 text-sm italic" style={{ color: '#4A463E' }}>
            Tại tab này, trọng tâm là <strong className="text-[#1A1A1A]">chất liệu</strong> — không phải hãng. Bọc da Nappa khác biệt hoàn toàn với da PU về cảm giác và độ bền; sàn gỗ Limousine cắt CNC khác hẳn thảm generic.
          </p>
          <CategoryImageStrip
            categories={INTERIOR_CATEGORIES}
            activeId={activeGroup === 'interior' ? activeCategory : null}
            onSelect={handleInteriorSelect}
          />
        </motion.section>

        {/* D. Cách âm */}
        <motion.section {...fadeUp} aria-labelledby="sounddeadening-heading">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: '#E6DECB' }} />
            <h2
              id="sounddeadening-heading"
              className="font-display font-bold text-[#1A1A1A] text-xl uppercase tracking-widest whitespace-nowrap"
            >
              Cách Âm
            </h2>
            <div className="h-px flex-1" style={{ background: '#E6DECB' }} />
          </div>
          <p className="mb-4 text-sm leading-relaxed" style={{ color: '#4A463E' }}>
            Chọn vị trí để xem thông tin gói cách âm tương ứng trong bảng bên dưới.
          </p>
          <CategoryImageStrip
            categories={SOUNDDEADENING_CATEGORIES}
            activeId={activeGroup === 'sound' ? activeCategory : null}
            onSelect={handleSounddeadeningSelect}
          />
        </motion.section>

        {/* E. Bảng DataTable chung */}
        <motion.section
          {...fadeUp}
          id="interior-table"
          aria-labelledby="interior-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="interior-table-heading"
            className="font-display font-bold text-[#1A1A1A] text-xl md:text-2xl mb-4 uppercase tracking-widest"
          >
            {isSound ? 'Vật Liệu & Gói Cách Âm' : 'Chất Liệu & Gói Nội Thất'}{' '}
            <span style={{ color: '#8C6A1F' }}>
              {activeName ? `– ${activeName}` : isSound ? '– Cách Âm' : '– Nội Thất'}
            </span>
          </h2>
          <DataTable
            columns={activeColumns}
            rows={activeRows}
            highlightGroup={activeCategory}
            caption={
              isSound
                ? 'Bảng vật liệu, gói cách âm theo vị trí tham khảo'
                : 'Bảng chất liệu, gói nội thất tham khảo'
            }
          />
        </motion.section>

        {/* F. Video thực tế */}
        <ServiceVideos />

        {/* G. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
