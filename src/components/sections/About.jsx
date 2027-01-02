import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { CheckCircle2 } from 'lucide-react'

const GARAGE_IMAGE = 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1000&q=80'
const WORK_IMAGE   = 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80'

const values = [
  'Tư vấn trung thực, không ép uổng',
  'Thi công tỉ mỉ, đúng cam kết',
  'Vật liệu cao cấp từ các thương hiệu uy tín',
  'Bảo hành rõ ràng, hỗ trợ sau dịch vụ',
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: i * 0.1 },
  }),
}

export default function About() {
  const [textRef, textInView] = useScrollReveal()
  const [imgRef, imgInView]   = useScrollReveal()

  return (
    <section id="about" className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Images */}
          <motion.div
            ref={imgRef}
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img src={GARAGE_IMAGE} alt="Không gian garage SaiGon Auto Art" className="w-full h-full object-cover" loading="lazy" />
              <div className="img-overlay" />
            </div>
            <div
              className="absolute -bottom-8 -right-4 md:-right-8 w-1/2 overflow-hidden aspect-square"
              style={{ border: '4px solid #FFFFFF' }}
            >
              <img src={WORK_IMAGE} alt="Quy trình làm việc" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="absolute top-6 -left-3 w-1 h-20" style={{ background: '#D71920' }} />
          </motion.div>

          {/* Text */}
          <motion.div
            ref={textRef}
            className="pt-10 lg:pt-0"
            initial="hidden"
            animate={textInView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">Về Chúng Tôi</motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-6">
              Nơi Xe Trở<br />
              <span className="text-brand-accent">Thành Tác Phẩm</span>
            </motion.h2>
            <span className="accent-line mb-8 block" />

            <motion.p variants={fadeUp} className="text-brand-muted leading-relaxed mb-5">
              SaiGon Auto Art ra đời từ niềm đam mê với ô tô và khát vọng mang đến không gian
              chăm sóc xe chuyên nghiệp, nơi từng chi tiết được thực hiện với sự tận tâm thực sự.
            </motion.p>
            <motion.p variants={fadeUp} className="text-brand-muted leading-relaxed mb-8">
              Chúng tôi không chạy theo số lượng. Mỗi dự án là cơ hội để tạo ra thứ gì đó
              xứng đáng với niềm tin và kỳ vọng của chủ xe. Phong cách làm việc của chúng tôi
              đặt chất lượng lên trên hết – từ vật liệu, kỹ thuật thi công đến trải nghiệm
              dịch vụ tổng thể.
            </motion.p>

            <motion.ul variants={fadeUp} className="space-y-3 mb-10">
              {values.map((v) => (
                <li key={v} className="flex items-start gap-3 text-brand-muted">
                  <CheckCircle2 size={18} className="text-brand-accent mt-0.5 shrink-0" />
                  <span>{v}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp}>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary"
              >
                LIÊN HỆ TƯ VẤN
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
