import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { testimonials } from '../../data/testimonials'

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-current" style={{ color: '#D71920' }} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [headRef, headInView] = useScrollReveal()
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((i) => (i + 1) % testimonials.length)
  const t = testimonials[current]

  return (
    <section id="reviews" className="section-padding" style={{ background: '#F5F5F5' }}>
      <div className="container-custom">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="section-label mb-3">Khách Hàng</p>
          <h2 className="section-heading">
            Họ Nói Gì Về<br />
            <span className="text-brand-accent">SaiGon Auto Art</span>
          </h2>
          <span className="accent-line mx-auto" />
          <p className="text-brand-muted text-xs mt-4 italic">
            * Dữ liệu minh họa – sẽ được thay thế bằng đánh giá thực tế.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="relative p-8 md:p-12"
              style={{ background: '#FFFFFF', border: '1px solid #E5E5E5' }}
            >
              <div className="absolute top-6 right-8 text-brand-accent opacity-10">
                <Quote size={64} className="fill-current" />
              </div>

              <Stars count={t.rating} />

              <blockquote className="text-[#1A1A1A] text-lg md:text-xl leading-relaxed mt-5 mb-8 font-light relative z-10">
                "{t.content}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 overflow-hidden rounded-full" style={{ border: '2px solid #D71920' }}>
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div>
                  <p className="font-display font-bold text-[#1A1A1A]">{t.name}</p>
                  <p className="text-brand-muted text-sm">{t.vehicle} · {t.service}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 h-1"
                  style={{
                    width: i === current ? '2rem' : '1rem',
                    background: i === current ? '#D71920' : '#E5E5E5',
                  }}
                  aria-label={`Đánh giá ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="p-2.5 text-brand-muted hover:text-brand-accent transition-all duration-300"
                style={{ border: '1px solid #E5E5E5' }}
                aria-label="Trước"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="p-2.5 text-brand-muted hover:text-brand-accent transition-all duration-300"
                style={{ border: '1px solid #E5E5E5' }}
                aria-label="Tiếp theo"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
