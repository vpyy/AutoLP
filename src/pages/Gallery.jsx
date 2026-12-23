import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import SeoHead from '../components/common/SeoHead'
import PageBanner from '../components/common/PageBanner'
import BrandMarquee from '../components/common/BrandMarquee'
import Lightbox from '../components/ui/Lightbox'
import TestimonialsCarousel from '../components/sections/TestimonialsCarousel'
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'
import { SEO_CONFIG } from '../utils/seoConfig'

function GalleryItem({ item, index, onClick }) {
  const aspectMap = { wide: '16/8', tall: '3/4', normal: '4/3' }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="group relative overflow-hidden cursor-pointer"
      style={{
        background: '#1C1C1C',
        aspectRatio: aspectMap[item.size] || '4/3',
        gridColumn: item.size === 'wide' ? 'span 2' : undefined,
      }}
      onClick={() => onClick(item)}
    >
      <img
        src={item.thumb}
        alt={item.alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-colors duration-300" />

      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-3" style={{ background: '#D71920' }}>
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

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex]   = useState(null)

  const filtered = useMemo(
    () => activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory),
    [activeCategory]
  )

  const handleOpen = (item) => {
    setLightboxIndex(filtered.indexOf(item))
  }

  return (
    <>
      <SeoHead {...SEO_CONFIG.gallery} />

      <PageBanner
        label="Our Gallery"
        title="THƯ VIỆN"
        titleAccent="HÌNH ẢNH"
        subtitle="Thư viện hình ảnh đội ngũ nhân viên thi công thực tế và sản phẩm sau khi hoàn thiện của SaiGon AutoArt: phim cách nhiệt, PPF, wrap, nội thất, ngoại thất và nhiều hơn nữa"
        image="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=80"
      />

      <section style={{ background: '#101010', paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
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
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className="font-display font-semibold text-sm tracking-widest uppercase px-6 py-3 transition-all duration-300"
                  style={{
                    background: isActive ? '#D71920' : 'transparent',
                    border: `1px solid ${isActive ? '#D71920' : '#2A2A2A'}`,
                    color: isActive ? '#fff' : '#A3A3A3',
                  }}
                >
                  {cat.label}
                </button>
              )
            })}
          </motion.div>

          <div className="mb-10">
            <BrandMarquee />
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-hidden"
            style={{ gridAutoRows: '220px', border: '1px solid #2A2A2A' }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <GalleryItem
                  key={item.id}
                  item={item}
                  index={i}
                  onClick={handleOpen}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="py-20 text-center" style={{ color: '#A3A3A3' }}>
              <p className="font-display font-semibold text-lg">Chưa có hình ảnh cho hạng mục này.</p>
              <p className="text-sm mt-2">Vui lòng quay lại sau.</p>
            </div>
          )}

          <div style={{ paddingTop: '1.5rem' }}>
            <p className="mt-8 text-xs text-center italic" style={{ color: '#A3A3A3' }}>
              * Hình ảnh thi công thực tế của SaiGon AutoArt.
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
