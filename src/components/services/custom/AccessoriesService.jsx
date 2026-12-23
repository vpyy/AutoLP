/**
 * AccessoriesService – Tab 7: Màn hình & Phụ kiện thiết bị (id: man-hinh)
 * Có nút link chuyển sang tab Âm thanh / Ngoại thất cho một số hạng mục.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import CategoryImageStrip from './CategoryImageStrip'
import DataTable from './DataTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import {
  ACCESSORIES_BANNER,
  ACCESSORIES_CATEGORIES,
  ACCESSORIES_TABLE_COLUMNS,
  ACCESSORIES_TABLE_ROWS,
} from '../../../data/services/accessories'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

/** Tên tab khi link sang tab khác */
const TAB_LABELS = {
  'am-thanh': 'Âm thanh ô tô',
  'ngoai-that': 'Ngoại thất & Khung gầm',
}

export default function AccessoriesService({ service }) {
  const [activeCategory, setActiveCategory] = useState(null)
  const navigate = useNavigate()

  const handleCategorySelect = (id) => {
    // Nếu hạng mục có linkTab, chuyển sang tab đó
    const cat = ACCESSORIES_CATEGORIES.find((c) => c.id === id)
    if (cat?.linkTab) {
      navigate(`/dich-vu#${cat.linkTab}`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setActiveCategory(id)
    if (id) {
      setTimeout(() => {
        document.getElementById('accessories-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }

  const activeCatInfo = ACCESSORIES_CATEGORIES.find((c) => c.id === activeCategory)

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <img
          src={ACCESSORIES_BANNER.image}
          alt={ACCESSORIES_BANNER.imageAlt}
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
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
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

          {/* Link sang tab khác */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(TAB_LABELS).map(([tabId, label]) => (
              <Link
                key={tabId}
                to={`/dich-vu#${tabId}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-2 transition-colors duration-200"
                style={{
                  background: '#F5F5F5',
                  color: '#4A4A4A',
                  border: '1px solid #141414',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#D71920'
                  e.currentTarget.style.color = '#D71920'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#141414'
                  e.currentTarget.style.color = '#4A4A4A'
                }}
              >
                <ExternalLink size={12} />
                Xem chi tiết: {label}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* B. Dải ảnh hạng mục */}
        <motion.section {...fadeUp} aria-labelledby="accessories-cats-heading">
          <h2
            id="accessories-cats-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-6 leading-tight tracking-normal"
          >
            Hạng Mục <span style={{ color: '#D71920' }}>Phụ Kiện & Thiết Bị</span>
          </h2>
          <p className="mb-4 text-sm" style={{ color: '#4A4A4A' }}>
            Nhấn vào{' '}
            <strong className="text-[#141414]">Độ đèn</strong> hoặc{' '}
            <strong className="text-[#141414]">Nâng cấp âm thanh</strong>{' '}
            để chuyển tới tab chi tiết tương ứng.
          </p>
          <CategoryImageStrip
            categories={ACCESSORIES_CATEGORIES}
            activeId={activeCategory}
            onSelect={handleCategorySelect}
          />
        </motion.section>

        {/* C. Bảng DataTable */}
        <motion.section
          {...fadeUp}
          id="accessories-table"
          aria-labelledby="accessories-table-heading"
          style={{ scrollMarginTop: '100px' }}
        >
          <h2
            id="accessories-table-heading"
            className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-4 leading-tight tracking-normal"
          >
            Hãng & Gói{' '}
            <span style={{ color: '#D71920' }}>
              {activeCatInfo ? `– ${activeCatInfo.name}` : 'Tham Khảo'}
            </span>
          </h2>
          <DataTable
            columns={ACCESSORIES_TABLE_COLUMNS}
            rows={ACCESSORIES_TABLE_ROWS}
            highlightGroup={activeCategory}
            caption="Bảng phụ kiện thiết bị ô tô tham khảo"
          />
        </motion.section>

        {/* D. Video thực tế */}
        <ServiceVideos />

        {/* E. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
