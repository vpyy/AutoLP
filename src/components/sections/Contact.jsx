import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { MapPin, Phone, Clock, Facebook, MessageCircle, ArrowRight } from 'lucide-react'

const contactInfo = [
  { icon: MapPin,  label: 'Địa Chỉ',    value: '[Địa chỉ cửa hàng – sẽ cập nhật]', sub: 'TP. Hồ Chí Minh' },
  { icon: Phone,   label: 'Hotline',     value: '[Số điện thoại – sẽ cập nhật]',     sub: 'Gọi hoặc nhắn Zalo' },
  { icon: Clock,   label: 'Giờ Mở Cửa', value: 'Thứ 2 – Thứ 7',                     sub: '8:00 – 18:00' },
]

const socialLinks = [
  { icon: Facebook,       label: 'Facebook', href: '#' },
  { icon: MessageCircle,  label: 'Zalo',     href: '#' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: i * 0.08 },
  }),
}

export default function Contact() {
  const [ref, inView] = useScrollReveal()

  return (
    <section id="contact" className="section-padding" style={{ background: '#101010', borderTop: '1px solid #2A2A2A' }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} custom={0} className="mb-14">
            <p className="section-label mb-3">Liên Hệ</p>
            <h2 className="section-heading max-w-2xl">
              Sẵn Sàng Nâng Cấp<br />
              <span className="text-brand-accent">Chiếc Xe Của Bạn?</span>
            </h2>
            <span className="accent-line" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
            {/* Left */}
            <div className="space-y-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    custom={i + 1}
                    className="flex items-start gap-4 p-5"
                    style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(201,164,92,0.1)', border: '1px solid rgba(201,164,92,0.25)' }}
                    >
                      <Icon size={18} className="text-brand-accent" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-muted mb-1">
                        {item.label}
                      </p>
                      <p className="text-white font-semibold">{item.value}</p>
                      <p className="text-brand-muted text-sm">{item.sub}</p>
                    </div>
                  </motion.div>
                )
              })}

              {/* Social */}
              <motion.div variants={fadeUp} custom={4}>
                <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-muted mb-4">
                  Mạng Xã Hội
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-2.5 px-4 py-3 text-brand-muted hover:text-brand-accent transition-all duration-300"
                        style={{ border: '1px solid #2A2A2A' }}
                      >
                        <Icon size={16} />
                        <span className="font-display text-sm font-semibold tracking-wide">{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div
                variants={fadeUp}
                custom={5}
                className="aspect-video flex items-center justify-center"
                style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
              >
                <div className="text-center">
                  <MapPin size={32} className="text-brand-accent mx-auto mb-3" />
                  <p className="text-brand-muted text-sm font-display tracking-wide">
                    Google Maps – sẽ cập nhật địa chỉ thực tế
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right */}
            <motion.div variants={fadeUp} custom={2} className="flex flex-col justify-center gap-8">
              <div className="p-8 md:p-12" style={{ background: '#C9A45C' }}>
                <p className="font-display font-black leading-tight mb-4" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#101010' }}>
                  Liên hệ ngay để được tư vấn miễn phí
                </p>
                <p className="leading-relaxed mb-8" style={{ color: 'rgba(16,16,16,0.75)' }}>
                  Đội ngũ SaiGon AutoArt sẵn sàng lắng nghe và đề xuất giải pháp
                  phù hợp nhất với xe và ngân sách của bạn.
                </p>
                <a
                  href="tel:+84000000000"
                  className="inline-flex items-center gap-3 font-display font-bold tracking-widest uppercase text-sm px-7 py-4 transition-colors duration-300"
                  style={{ background: '#101010', color: '#C9A45C' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#1C1C1C'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#101010'}
                >
                  <Phone size={16} />
                  GỌI NGAY
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="p-6" style={{ border: '1px solid #2A2A2A' }}>
                <p className="font-display font-semibold text-white mb-3">
                  Tại sao chọn SaiGon AutoArt?
                </p>
                <ul className="space-y-2 text-brand-muted text-sm">
                  {[
                    'Tư vấn miễn phí, không ép uổng',
                    'Báo giá minh bạch trước khi thực hiện',
                    'Vật liệu cao cấp, bảo hành rõ ràng',
                    'Tiến độ đúng hẹn, thông báo tiến trình',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ background: '#C9A45C' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
