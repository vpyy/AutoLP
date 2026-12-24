/**
 * CareService – Tab 8: Cách âm & Chăm sóc xe (id: cach-am)
 * Bố cục riêng:
 *   1. Banner
 *   2. Quy trình 8 bước chăm sóc (lưới 4×2)
 *   3. Dải ảnh cách âm (vị trí)
 *   4. Bảng gói dịch vụ
 *   5. CTA
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import CategoryImageStrip from './CategoryImageStrip'
import DataTable from './DataTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import DemoBadge from './DemoBadge'
import SectionTitle from '../../common/SectionTitle'
import {
  CARE_BANNER,
  CARE_STEPS,
  SOUNDDEADENING_CATEGORIES,
  CARE_TABLE_COLUMNS,
  CARE_TABLE_ROWS,
} from '../../../data/services/care'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

function CareStepCard({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative overflow-hidden"
      style={{ background: '#F5F5F5', border: '1px solid #141414' }}
    >
      {/* Ảnh minh họa */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={step.image}
          alt={step.imageAlt}
          loading="lazy"
          width={400}
          height={225}
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(28,28,28,0.9) 0%, transparent 60%)' }}
        />
        {/* Số bước */}
        <span
          className="absolute top-3 left-3 font-display font-black text-2xl leading-none"
          style={{ color: 'rgba(215,25,32,0.9)' }}
          aria-hidden="true"
        >
          {step.number}
        </span>
        {/* Demo badge */}
        <div className="absolute top-3 right-3">
          <DemoBadge variant="image" />
        </div>
      </div>

      {/* Nội dung */}
      <div className="p-4">
        <h3
          className="font-display font-bold text-[#141414] text-sm md:text-base leading-tight mb-1.5"
        >
          {step.title}
        </h3>
        <p className="text-xs md:text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function CareService({ service }) {
  const [activeCategory, setActiveCategory] = useState(null)

  const handleCategorySelect = (id) => {
    setActiveCategory(id)
    if (id) {
      setTimeout(() => {
        document.getElementById('care-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }

  const activeCatInfo = SOUNDDEADENING_CATEGORIES.find((c) => c.id === activeCategory)

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <img
          src={CARE_BANNER.image}
          alt={CARE_BANNER.imageAlt}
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
        {/* C. QUY TRÌNH CHĂM SÓC 8 BƯỚC */}
        <motion.section {...fadeUp} aria-labelledby="care-steps-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <div>
              <h2
                id="care-steps-heading"
                className="font-display font-bold text-[#141414] text-2xl md:text-3xl leading-tight tracking-normal"
              >
                Quy Trình Chăm Sóc{' '}
                <span style={{ color: '#D71920' }}>8 Bước</span>
              </h2>
              <p className="mt-1 text-xs" style={{ color: '#4A4A4A' }}>
                Quy trình tham khảo – chủ dự án xác nhận trước khi ra mắt.
              </p>
            </div>
            <DemoBadge variant="data" />
          </div>

          {/* Lưới 4×2 desktop, 2 cột tablet, 1–2 cột mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {CARE_STEPS.map((step, i) => (
              <CareStepCard key={step.id} step={step} index={i} />
            ))}
          </div>

          {/* CTA nhỏ sau bước 8 */}
          <div className="mt-8 text-center">
            <p className="text-sm mb-2" style={{ color: '#4A4A4A' }}>
              Muốn đặt lịch chăm sóc xe?
            </p>
          </div>
        </motion.section>

        {/* C. BẢNG GÓI DỊCH VỤ DETAILING */}
        <motion.section
          {...fadeUp}
          id="care-table"
          aria-labelledby="care-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="care-table-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-4 leading-tight tracking-normal"
          >
            Gói Dịch Vụ <span style={{ color: '#D71920' }}>Detailing</span>
          </h2>
          <DataTable
            columns={CARE_TABLE_COLUMNS}
            rows={CARE_TABLE_ROWS}
            highlightGroup={activeCategory}
            caption="Bảng gói detailing chăm sóc xe tham khảo"
          />
        </motion.section>

        {/* Giới thiệu + Lợi ích – đặt sau bảng giá */}
        <motion.section {...fadeUp} aria-label="Giới thiệu và lợi ích nổi bật">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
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
          </div>
        </motion.section>

        {/* 4. Video thực tế */}
        <ServiceVideos />

        {/* 5. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
