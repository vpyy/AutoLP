import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import { TESTIMONIALS } from '../../data/testimonials'

const TestimonialCard = ({ testimonial }) => (
  <div
    className="p-5 text-center"
    style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
  >
    {/* Avatar */}
    <div className="flex justify-center mb-4">
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        className="w-12 h-12 rounded-full border-2"
        style={{ borderColor: '#D71920' }}
      />
    </div>

    {/* Rating */}
    <div className="flex justify-center gap-0.5 mb-3">
      {Array.from({ length: testimonial.rating }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className="fill-current"
          style={{ color: '#D71920' }}
        />
      ))}
    </div>

    {/* Text */}
    <p className="text-white text-sm mb-4 leading-relaxed italic line-clamp-3">
      "{testimonial.text}"
    </p>

    {/* Name & Info */}
    <p className="font-display font-bold text-white text-sm mb-1">
      {testimonial.name}
    </p>
    <p className="text-xs mb-2" style={{ color: '#A3A3A3' }}>
      {testimonial.car}
    </p>
    <span
      className="inline-block text-xs font-display font-semibold tracking-wider uppercase px-2 py-0.5"
      style={{ background: 'rgba(215,25,32,0.1)', color: '#D71920', border: '1px solid rgba(215,25,32,0.3)' }}
    >
      {testimonial.service}
    </span>
  </div>
)

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 500 : -500,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir > 0 ? -500 : 500,
      opacity: 0,
    }),
  }

  return (
    <section style={{ background: '#101010', paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            label="Từ Khách Hàng"
            title="Đánh Giá "
            titleAccent="SaiGon AutoArt"
            center
          />
        </motion.div>

        {/* Carousel Slider */}
        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
              className="grid sm:grid-cols-2 gap-5"
            >
              <TestimonialCard testimonial={TESTIMONIALS[current]} />
              <TestimonialCard testimonial={TESTIMONIALS[(current + 1) % TESTIMONIALS.length]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {TESTIMONIALS.map((_, i) => (
            <div
              key={i}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                background: i === current || i === (current + 1) % TESTIMONIALS.length ? '#D71920' : '#2A2A2A',
                width: i === current || i === (current + 1) % TESTIMONIALS.length ? '20px' : '6px',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
