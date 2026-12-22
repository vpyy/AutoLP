import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { services } from '../../data/services'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: i * 0.08 },
  }),
}

function ServiceCard({ service, index }) {
  const [ref, inView] = useScrollReveal()
  return (
    <motion.article
      ref={ref}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="group relative overflow-hidden transition-colors duration-500"
      style={{ background: '#101010', border: '1px solid #2A2A2A' }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2A2A2A'}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={service.image}
          alt={service.subtitle}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="img-overlay" />
        <div className="absolute top-4 left-4 px-3 py-1" style={{ background: '#D4AF37' }}>
          <span className="font-display font-semibold text-xs tracking-widest uppercase text-[#101010]">
            {service.subtitle}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-white text-xl mb-3 group-hover:text-brand-accent transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-brand-muted text-sm leading-relaxed mb-5">{service.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-display tracking-wider uppercase px-2.5 py-1 text-brand-muted"
              style={{ border: '1px solid #2A2A2A' }}
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="inline-flex items-center gap-2 text-sm font-display font-semibold tracking-wider uppercase text-brand-accent hover:gap-3 transition-all duration-300"
        >
          Tìm Hiểu Thêm
          <ArrowRight size={15} />
        </a>
      </div>

      <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-500" style={{ background: '#D4AF37' }} />
    </motion.article>
  )
}

export default function Services() {
  const [headRef, headInView] = useScrollReveal()

  return (
    <section id="services" className="section-padding" style={{ background: '#1C1C1C' }}>
      <div className="container-custom">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Dịch Vụ</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="section-heading">
                Những Gì Chúng Tôi<br />
                <span className="text-brand-accent">Thực Hiện</span>
              </h2>
              <span className="accent-line" />
            </div>
            <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
              Mỗi dịch vụ được thực hiện bởi đội ngũ kỹ thuật viên có chuyên môn,
              sử dụng vật liệu và thiết bị được lựa chọn kỹ càng.
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
