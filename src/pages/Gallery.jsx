import { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import SeoHead from '../components/common/SeoHead'
import ResponsiveImage from '../components/common/ResponsiveImage'
import PageBanner from '../components/common/PageBanner'
import BrandMarquee from '../components/common/BrandMarquee'
import Lightbox from '../components/ui/Lightbox'
import TestimonialsCarousel from '../components/sections/TestimonialsCarousel'
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'
import { SEO_CONFIG } from '../utils/seoConfig'
import galleryBanner from '../assets/images/Detailing/detailing-6.jpg'

function GalleryItem({ item, index, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className={`gallery-item gallery-item-${item.size} group relative overflow-hidden cursor-pointer`}
      style={{
        background: '#F5F5F5',
        minHeight: 0,
      }}
      onClick={() => onClick(item)}
    >
      <ResponsiveImage
        src={item.thumb}
        sizes={item.size === 'wide' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
        alt={item.alt}
        loading="lazy"
        className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-colors duration-300" />

      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-3 transition-transform duration-300 group-hover:scale-110" style={{ background: '#D71920' }}>
          <ZoomIn size={20} className="text-white" />
        </div>
      </div>

      {/* Bottom label */}
      <div
        className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}
      >
        <p className="text-white text-sm font-display font-semibold tracking-wide">{item.alt}</p>
      </div>
    </motion.div>
  )
}

const PAGE_SIZE = 10
// Luôn bắt đầu chu kỳ kích thước ở đầu mỗi trang để lưới 10 ảnh lấp kín 4 hàng, không hở ô
const SIZE_PATTERN = ['wide', 'normal', 'tall', 'wide', 'normal']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [lightboxIndex, setLightboxIndex]   = useState(null)
  const gridRef = useRef(null)

  const filtered = useMemo(
    () => activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory),
    [activeCategory]
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paged = filtered
    .slice(startIndex, startIndex + PAGE_SIZE)
    .map((item, i) => ({ ...item, size: SIZE_PATTERN[i % SIZE_PATTERN.length] }))

  const handleCategory = (id) => {
    setActiveCategory(id)
    setPage(1)
  }

  const goToPage = (nextPage) => {
    if (nextPage === currentPage || nextPage < 1 || nextPage > totalPages) return
    setPage(nextPage)
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleOpen = (item) => {
    setLightboxIndex(filtered.findIndex((g) => g.id === item.id))
  }

  return (
    <>
      <SeoHead {...SEO_CONFIG.gallery} />

      <PageBanner
        label="Our Gallery"
        title="THƯ VIỆN ẢNH THI CÔNG"
        titleAccent="SAIGON AUTO ART"
        subtitle="Thư viện hình ảnh đội ngũ nhân viên thi công thực tế và sản phẩm sau khi hoàn thiện của SaiGon Auto Art: phim cách nhiệt, PPF, wrap, nội thất, ngoại thất và nhiều hơn nữa"
        image={galleryBanner}
      />

      <section style={{ background: '#FFFFFF', paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
        <div className="container-custom">
          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-3 mb-6 justify-center"
            role="group"
            aria-label="Lọc theo hạng mục"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`font-display font-semibold text-sm tracking-widest uppercase px-6 py-3 cursor-pointer filter-btn ${
                    isActive ? 'filter-btn-active' : ''
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </motion.div>

          <div className="mb-10">
            <BrandMarquee />
          </div>

          <style>{`
            @media (min-width: 1024px) {
              .gallery-item-wide { grid-column: span 2; }
              .gallery-item-tall { grid-row: span 2; }
            }
            @media (max-width: 767px) {
              .gallery-item-tall { grid-row: span 2; }
            }
          `}</style>

          {/* Grid */}
          <div ref={gridRef} style={{ scrollMarginTop: '110px' }}>
            <motion.div
              layout
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-hidden"
              style={{ gridAutoRows: '220px', gridAutoFlow: 'dense', border: '1px solid #141414' }}
            >
              <AnimatePresence mode="popLayout">
                {paged.map((item, i) => (
                  <GalleryItem
                    key={item.id}
                    item={item}
                    index={i}
                    onClick={handleOpen}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center" style={{ color: '#4A4A4A' }}>
              <p className="font-display font-semibold text-lg">Chưa có hình ảnh cho hạng mục này.</p>
              <p className="text-sm mt-2">Vui lòng quay lại sau.</p>
            </div>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Phân trang thư viện"
              className="mt-8 flex flex-col items-center gap-3"
            >
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Trang trước"
                  className="w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: '#FFFFFF',
                    color: '#141414',
                    border: '1px solid #141414',
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                  const isCurrent = n === currentPage
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => goToPage(n)}
                      aria-label={`Trang ${n}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      className="w-10 h-10 font-display font-semibold text-sm cursor-pointer transition-colors duration-200"
                      style={{
                        background: isCurrent ? '#D71920' : '#FFFFFF',
                        color: isCurrent ? '#FFFFFF' : '#141414',
                        border: isCurrent ? '1px solid #D71920' : '1px solid #141414',
                      }}
                    >
                      {n}
                    </button>
                  )
                })}
                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Trang sau"
                  className="w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: '#FFFFFF',
                    color: '#141414',
                    border: '1px solid #141414',
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <p className="text-xs m-0" style={{ color: '#4A4A4A' }}>
                Trang {currentPage}/{totalPages} · Hiển thị {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filtered.length)} trong {filtered.length} ảnh
              </p>
            </nav>
          )}

          <div style={{ paddingTop: '1.5rem' }}>
            <p className="mt-8 text-xs text-center italic" style={{ color: '#4A4A4A' }}>
              * Hình ảnh thi công thực tế của SaiGon Auto Art.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % filtered.length)}
        />
      )}

      {/* Testimonials */}
      <TestimonialsCarousel />
    </>
  )
}
