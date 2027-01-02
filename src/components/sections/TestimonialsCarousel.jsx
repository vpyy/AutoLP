import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import ResponsiveImage from '../common/ResponsiveImage'
import { TESTIMONIALS } from '../../data/testimonials'
import avatarPlaceholder from '../../assets/images/avatar-placeholder.png'

const GAP = 20 // = gap-5

const TestimonialCard = ({ testimonial }) => (
  <div
    className="p-5 text-center h-full"
    style={{ background: '#F5F5F5', border: '1px solid #E5E5E5' }}
  >
    {/* Avatar */}
    <div className="flex justify-center mb-4">
      <ResponsiveImage width={48} height={48} defer
        src={avatarPlaceholder}
        alt=""
        className="w-12 h-12 rounded-full border-2 object-cover"
        style={{ borderColor: '#D71920', background: '#FFFFFF' }}
        aria-hidden="true"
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
    <p className="text-[#1A1A1A] text-sm mb-4 leading-relaxed italic line-clamp-3">
      "{testimonial.text}"
    </p>

    {/* Name & Info */}
    <p className="font-display font-bold text-[#1A1A1A] text-sm mb-1">
      {testimonial.name}
    </p>
    <p className="text-xs mb-2" style={{ color: '#595959' }}>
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
  const N = TESTIMONIALS.length
  const viewportRef = useRef(null)
  const [width, setWidth] = useState(0)
  const [index, setIndex] = useState(0)
  const [instant, setInstant] = useState(false)

  // Đo bề rộng khung để tính kích thước card (sm trở lên: 2 card, nhỏ hơn: 1 card)
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const update = () => setWidth(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const perView = width >= 640 ? 2 : 1
  const cardWidth = width ? (width - GAP * (perView - 1)) / perView : 0
  const step = cardWidth + GAP

  // Nối thêm các card đầu vào cuối dải để trượt vòng liền mạch
  const extended = [...TESTIMONIALS, ...TESTIMONIALS.slice(0, perView)]

  // Tự trượt mỗi 5 giây, mỗi lần 1 card
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Sau khi bật "nhảy tức thì" về đầu thì tắt lại ở khung hình kế
  useEffect(() => {
    if (!instant) return
    const id = requestAnimationFrame(() => setInstant(false))
    return () => cancelAnimationFrame(id)
  }, [instant])

  // Khi trượt tới đoạn nối thêm thì nhảy ngầm về đầu (nhìn giống hệt nên không thấy giật)
  const handleAnimationComplete = () => {
    if (index >= N) {
      setInstant(true)
      setIndex(0)
    }
  }

  const current = index % N

  return (
    <section style={{ background: '#FFFFFF', paddingTop: '3rem', paddingBottom: '3rem' }}>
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
            titleAccent="SaiGon Auto Art"
            center
          />
        </motion.div>

        {/* Carousel Slider */}
        <div className="mt-10 overflow-hidden" ref={viewportRef}>
          {width > 0 && (
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: -index * step }}
              transition={
                instant
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 300, damping: 30 }
              }
              onAnimationComplete={handleAnimationComplete}
            >
              {extended.map((t, i) => (
                <div key={i} style={{ width: cardWidth, flexShrink: 0 }}>
                  <TestimonialCard testimonial={t} />
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {TESTIMONIALS.map((_, i) => {
            const active = i === current || i === (current + 1) % N
            return (
              <div
                key={i}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  background: active ? '#D71920' : '#E5E5E5',
                  width: active ? '20px' : '6px',
                }}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}