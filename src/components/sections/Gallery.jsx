import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { galleryItems, galleryCategories } from '../../data/gallery'
import Lightbox from '../ui/Lightbox'

function GalleryItem({ item, index, onClick }) {
  const [ref, inView] = useScrollReveal()
  const aspectMap = { wide: '16/7', tall: '3/4', normal: '4/3' }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: (index % 4) * 0.07 }}
      layout
      className="group relative overflow-hidden cursor-pointer"
      style={{
        background: '#1C1C1C',
        aspectRatio: aspectMap[item.size] || '4/3',
        gridColumn: item.size === 'wide' ? 'span 2' : undefined,
        gridRow: item.size === 'tall' ? 'span 2' : undefined,
      }}
      onClick={() => onClick(item)}
    >
      <img
        src={item.thumb}
        alt={item.alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-3" style={{ background: '#C9A45C' }}>
          <ZoomIn size={20} style={{ color: '#101010' }} />
        </div>
      </div>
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
  const [headRef, headInView] = useScrollReveal()
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = useMemo(
    () => activeCategory === 'all' ? galleryItems : galleryItems.filter((g) => g.category === activeCategory),
    [activeCategory]
  )

  return (
    <section id="gallery" className="section-padding" style={{ background: '#1C1C1C' }}>
      <div className="container-custom">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p className="section-label mb-3">Thư Viện</p>
          <h2 className="section-heading">
            Thư Viện<br />
            <span className="text-brand-accent">Hình Ảnh</span>
          </h2>
          <span className="accent-line" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="font-display font-semibold text-xs tracking-widest uppercase px-4 py-2 transition-all duration-300"
              style={{
                background: activeCategory === cat.id ? '#C9A45C' : 'transparent',
                border: `1px solid ${activeCategory === cat.id ? '#C9A45C' : '#2A2A2A'}`,
                color: activeCategory === cat.id ? '#101010' : '#A3A3A3',
              }}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          style={{ gridAutoRows: '220px' }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <GalleryItem
                key={item.id}
                item={item}
                index={i}
                onClick={(it) => setLightboxIndex(filtered.indexOf(it))}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % filtered.length)}
        />
      )}
    </section>
  )
}
