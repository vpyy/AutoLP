import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item = items[activeIndex]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  if (!item) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.96)' }}
        onClick={onClose}
      >
        {/* Counter */}
        <div className="absolute top-5 left-5 z-10 font-display text-sm tracking-widest text-white/50">
          {activeIndex + 1} / {items.length}
        </div>

        {/* Close */}
        <button
          className="absolute top-5 right-5 z-10 p-2 text-white/60 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.08)' }}
          onClick={onClose}
          aria-label="Đóng lightbox"
        >
          <X size={22} />
        </button>

        {/* Prev */}
        <button
          className="absolute left-3 md:left-5 z-10 p-3 text-white/60 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.08)' }}
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          aria-label="Ảnh trước"
        >
          <ChevronLeft size={26} />
        </button>

        {/* Image */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-5xl w-full px-14 md:px-20 max-h-[85vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={item.src}
            alt={item.alt}
            className="w-full max-h-[80vh] object-contain"
          />
          {item.alt && (
            <p className="text-center mt-3 text-white/50 text-sm font-display tracking-wide">
              {item.alt}
            </p>
          )}
        </motion.div>

        {/* Next */}
        <button
          className="absolute right-3 md:right-5 z-10 p-3 text-white/60 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.08)' }}
          onClick={(e) => { e.stopPropagation(); onNext() }}
          aria-label="Ảnh tiếp theo"
        >
          <ChevronRight size={26} />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
