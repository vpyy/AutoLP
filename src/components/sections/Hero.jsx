import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=85'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const textVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.3 } },
  }
  const lineVariant = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
  }

  return (
    <section id="home" ref={ref} className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img
          src={HERO_IMAGE}
          alt="SaiGon Auto Art – Độ xe chuyên nghiệp"
          className="w-full h-full object-cover object-center"
          fetchpriority="high"
          decoding="async"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.4), rgba(0,0,0,0.2))' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent, rgba(0,0,0,0.1))' }} />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 h-full flex items-center"
      >
        <div className="container-custom w-full">
          <motion.div variants={textVariants} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.p variants={lineVariant} className="section-label mb-4">
              Automotive Premium · Sài Gòn
            </motion.p>

            <motion.h1
              variants={lineVariant}
              className="font-display font-black text-white leading-[0.95] mb-2"
              style={{ fontSize: 'clamp(3.2rem, 8vw, 7.5rem)' }}
            >
              SAIGON
            </motion.h1>
            <motion.h1
              variants={lineVariant}
              className="font-display font-black text-brand-accent leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(3.2rem, 8vw, 7.5rem)' }}
            >
              AUTO ART
            </motion.h1>

            <motion.p
              variants={lineVariant}
              className="font-display font-semibold text-white/80 tracking-[0.3em] uppercase text-sm md:text-base mb-6"
            >
              Elevate Your Drive.
            </motion.p>

            <motion.p
              variants={lineVariant}
              className="text-white/80 text-base md:text-lg max-w-lg leading-relaxed mb-10"
            >
              Chuyên dịch vụ độ xe, dán PPF, nâng cấp nội thất và chăm sóc ô tô cao cấp
              tại TP. Hồ Chí Minh. Mỗi chiếc xe là một tác phẩm.
            </motion.p>

            <motion.div variants={lineVariant} className="flex flex-wrap gap-4">
              <a
                href="#services"
                onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary"
              >
                KHÁM PHÁ DỊCH VỤ
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-ghost-light"
              >
                LIÊN HỆ NGAY
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors duration-300"
        aria-label="Cuộn xuống"
      >
        <span className="font-display text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-10" style={{ background: 'linear-gradient(to top, #FFFFFF, transparent)' }} />
    </section>
  )
}
