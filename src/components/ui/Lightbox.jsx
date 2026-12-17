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

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.95)' }}
        onClick={onClose}
      >
        <button
          className="absolute top-5 right-5 z-10 p-2 text-white/70 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          onClick={onClose}
          aria-label="Đóng"
        >
          <X size={22} />
        </button>

        <div className="absolute top-5 left-5 z-10 font-display text-sm tracking-widest" style={{ color: 'rgba(255,255,255,0.5)' }}>
          {activeIndex + 1} / {items.length}
        </div>

        <button
          className="absolute left-3 md:left-6 z-10 p-3 text-white/60 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          aria-label="Trước"
        >
          <ChevronLeft size={26} />
        </button>

        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl w-full px-16 max-h-[85vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-contain max-h-[80vh]"
          />
          {item.alt && (
            <p className="text-center mt-3 font-display tracking-wide text-sm" style={{ color: '#A3A3A3' }}>
              {item.alt}
            </p>
          )}
        </motion.div>

        <button
          className="absolute right-3 md:right-6 z-10 p-3 text-white/60 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          onClick={(e) => { e.stopPropagation(); onNext() }}
          aria-label="Tiếp theo"
        >
          <ChevronRight size={26} />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
