/**
 * AudioService – Tab 4: Âm thanh ô tô (id: am-thanh)
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import CategoryImageStrip from './CategoryImageStrip'
import DataTable from './DataTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import {
  AUDIO_BANNER,
  AUDIO_CATEGORIES,
  AUDIO_TABLE_COLUMNS,
  AUDIO_TABLE_ROWS,
} from '../../../data/services/audio'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function AudioService({ service }) {
  const [activeCategory, setActiveCategory] = useState(null)

  // Cuộn mượt tới bảng khi chọn hạng mục
  const handleCategorySelect = (id) => {
    setActiveCategory(id)
    if (id) {
      setTimeout(() => {
        document.getElementById('audio-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <img
          src={AUDIO_BANNER.image}
          alt={AUDIO_BANNER.imageAlt}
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
            <h1
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.label}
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
        {/* C. Dải ảnh hạng mục */}
        <motion.section {...fadeUp} aria-labelledby="audio-cats-heading">
          <h2
            id="audio-cats-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-6 leading-tight tracking-normal"
          >
            Hạng Mục <span style={{ color: '#D71920' }}>Âm Thanh</span>
          </h2>
          <CategoryImageStrip
            categories={AUDIO_CATEGORIES}
            activeId={activeCategory}
            onSelect={handleCategorySelect}
            title=""
          />
        </motion.section>

        {/* C. Bảng DataTable */}
        <motion.section
          {...fadeUp}
          id="audio-table"
          aria-labelledby="audio-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="audio-table-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-4 leading-tight tracking-normal"
          >
            Hãng & Sản Phẩm{' '}
            <span style={{ color: '#D71920' }}>
              {activeCategory
                ? `– ${AUDIO_CATEGORIES.find((c) => c.id === activeCategory)?.name ?? ''}`
                : 'Tham Khảo'}
            </span>
          </h2>
          <DataTable
            columns={AUDIO_TABLE_COLUMNS}
            rows={AUDIO_TABLE_ROWS}
            highlightGroup={activeCategory}
            caption="Bảng hãng và sản phẩm âm thanh ô tô tham khảo"
          />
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
        <ServiceVideos />

        {/* E. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
