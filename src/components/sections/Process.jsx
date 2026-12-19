import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { MessageSquare, Search, Wrench, BadgeCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Tiếp Nhận Yêu Cầu',
    description:
      'Liên hệ qua hotline, Zalo hoặc đến trực tiếp. Chúng tôi lắng nghe nhu cầu và mục tiêu của bạn với xe.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Tư Vấn & Kiểm Tra Xe',
    description:
      'Đánh giá tình trạng xe thực tế, tư vấn giải pháp phù hợp và báo giá chi tiết minh bạch trước khi thực hiện.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Thực Hiện Dịch Vụ',
    description:
      'Kỹ thuật viên thi công tỉ mỉ theo đúng quy trình, sử dụng vật liệu và thiết bị được lựa chọn kỹ càng.',
  },
  {
    number: '04',
    icon: BadgeCheck,
    title: 'Kiểm Tra & Bàn Giao',
    description:
      'Kiểm tra chất lượng kỹ lưỡng trước bàn giao. Hướng dẫn chăm sóc và bảo hành dịch vụ rõ ràng.',
  },
]

export default function Process() {
  const [headRef, headInView] = useScrollReveal()

  return (
    <section id="process" className="section-padding overflow-hidden" style={{ background: '#101010' }}>
      <div className="container-custom">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-label mb-3">Quy Trình</p>
          <h2 className="section-heading">
            Từ Yêu Cầu Đến<br />
            <span className="text-brand-accent">Bàn Giao</span>
          </h2>
          <span className="accent-line mx-auto" />
        </motion.div>

        <div className="relative grid md:grid-cols-4 gap-8">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px z-0" style={{ background: '#2A2A2A' }} />

          {steps.map((step, i) => {
            const [ref, inView] = useScrollReveal()
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: i * 0.12 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div
                    className="w-20 h-20 flex items-center justify-center"
                    style={{ border: '2px solid #2A2A2A', background: '#1C1C1C' }}
                  >
                    <Icon size={28} className="text-brand-accent" />
                  </div>
                  <span
                    className="absolute -top-3 -right-3 font-display font-black text-xs w-6 h-6 flex items-center justify-center"
                    style={{ background: '#C9A45C', color: '#101010' }}
                  >
                    {Number(step.number)}
                  </span>
                </div>
                <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-2">
                  Bước {step.number}
                </p>
                <h3 className="font-display font-bold text-white text-lg mb-3">{step.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
