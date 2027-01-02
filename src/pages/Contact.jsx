import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Facebook, MessageCircle, ExternalLink, Info, ArrowRight } from 'lucide-react'
import SeoHead from '../components/common/SeoHead'
import ResponsiveImage from '../components/common/ResponsiveImage'
import PageBanner from '../components/common/PageBanner'
import SectionTitle from '../components/common/SectionTitle'
import { CONTACT_INFO } from '../data/contact'
import { SEO_CONFIG } from '../utils/seoConfig'
import logoSGAA from '../data/sgaa_logo.png'
import contactBanner from '../assets/images/demo/home/mainhome.jpg'

const QUICK_CHANNELS = [
  {
    icon: Phone,
    title: 'Gọi Hotline',
    desc: 'Tư vấn nhanh, báo giá trực tiếp qua điện thoại.',
    action: `Gọi ${CONTACT_INFO.hotline}`,
    href: `tel:${CONTACT_INFO.hotlineTel}`,
    color: '#D71920',
  },
  {
    icon: MessageCircle,
    title: 'Chat Zalo',
    desc: 'Gửi ảnh xe, nhận báo giá phim, PPF, wrap, âm thanh.',
    action: 'Nhắn Zalo',
    href: CONTACT_INFO.zaloLink,
    external: true,
    color: '#0084FF',
  },
  {
    icon: Facebook,
    title: 'Fanpage Facebook',
    desc: 'Xem album xe hoàn thiện, video thực tế và inbox đặt lịch.',
    action: 'Truy cập Facebook',
    href: CONTACT_INFO.facebookLink,
    external: true,
    color: '#1877F2',
  },
  {
    icon: MapPin,
    title: 'Chỉ Đường Google Maps',
    desc: 'Mở ứng dụng bản đồ dẫn trực tiếp tới garage SaiGon Auto Art.',
    action: 'Chỉ Đường',
    href: CONTACT_INFO.googleMapsLink,
    external: true,
    color: '#EA4335',
  },
]

const BOOKING_PROCESS = [
  {
    num: '01',
    title: 'Chọn Dịch Vụ & Gửi Ảnh Xe',
    desc: 'Liên hệ qua một trong các kênh ở trên, cho biết dịch vụ quan tâm (phim cách nhiệt, PPF, wrap, âm thanh...) và gửi ảnh xe. Chúng tôi sẽ kiểm tra và gửi lại tư vấn ngay hôm đó.',
  },
  {
    num: '02',
    title: 'Nhận Báo Giá & Chốt Lịch',
    desc: 'Nhận báo giá chi tiết, minh bạch, không phát sinh. Nếu hài lòng, hẹn ngày thi công phù hợp với lịch của bạn.',
  },
  {
    num: '03',
    title: 'Mang Xe Đến Garage Thi Công',
    desc: 'Mang xe đến xưởng vào giờ hẹn. Nhận xe lại với chất lượng đúng như cam kết, kèm bảo hành rõ ràng bằng văn bản.',
  },
]

export default function Contact() {
  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  }

  return (
    <>
      <SeoHead {...SEO_CONFIG.contact} />

      <PageBanner
  label="Contact Us"
  title="LIÊN HỆ SAIGON AUTO ART"
  titleAccent="TƯ VẤN NGAY"
  subtitle="Kết nối trực tiếp qua Zalo, Hotline hoặc Fanpage để được tư vấn và báo giá nhanh nhất."
  image={contactBanner}
/>

      <section className="pt-8 pb-16" style={{ background: '#FFFFFF' }}>
        <div className="container-custom">

          {/* Quick Contact Channels */}
          <motion.div {...fadeUp} className="mb-20">
            <SectionTitle
              label="Kênh Liên Hệ"
              title="Liên Hệ"
              titleAccent="Nhanh Chóng"
              center
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
            {QUICK_CHANNELS.map((channel, i) => {
              const Icon = channel.icon
              return (
                <motion.a
                  key={channel.title}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group p-6 text-center transition-all duration-300 cursor-pointer"
                  style={{
                    background: '#F5F5F5',
                    border: '1px solid #E5E5E5',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = channel.color
                    e.currentTarget.style.boxShadow = `0 0 20px ${channel.color}20`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#E5E5E5'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 flex items-center justify-center transition-all duration-300" style={{ color: channel.color }}>
                      <Icon size={28} />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-2 group-hover:text-opacity-90 transition-colors duration-300">
                    {channel.title}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: '#595959' }}>
                    {channel.desc}
                  </p>
                  <div
                    className="inline-flex items-center gap-2 font-display font-semibold text-sm tracking-wider uppercase transition-all duration-300 group-hover:gap-3"
                    style={{ color: channel.color }}
                  >
                    {channel.action}
                    <ArrowRight size={14} />
                  </div>
                </motion.a>
              )
            })}
          </div>

          {/* Booking Process */}
          <motion.div {...fadeUp} className="mb-16">
            <SectionTitle
              label="Quy Trình"
              title="Quy Trình"
              titleAccent="Tư Vấn"
              center
            />
          </motion.div>

          <div className="relative grid md:grid-cols-3 gap-8 mb-24">
            {/* Connector line */}
            <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-px" style={{ background: '#E5E5E5', zIndex: 0 }} />

            {BOOKING_PROCESS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div
                    className="w-24 h-24 flex items-center justify-center font-display font-black text-3xl transition-all duration-300"
                    style={{
                      border: '2px solid #E5E5E5',
                      background: '#F5F5F5',
                      color: '#D71920',
                    }}
                  >
                    {step.num}
                  </div>
                </div>
                <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#595959' }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Store Info + Map with Logo */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left – Store Info */}
            <motion.div {...fadeUp}>
              <SectionTitle label="Thông Tin" title="Cửa Hàng" className="mb-8" />

              <ul className="space-y-6">
                {[
                  { icon: MapPin, label: 'Địa Chỉ', value: CONTACT_INFO.address, sub: CONTACT_INFO.city },
                  { icon: Phone, label: 'Hotline', value: CONTACT_INFO.hotline, sub: 'Gọi hoặc nhắn Zalo' },
                  { icon: Clock, label: 'Giờ Mở Cửa', value: CONTACT_INFO.hours, sub: CONTACT_INFO.hoursNote },
                ].map(({ icon: Icon, label, value, sub }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 shrink-0 flex items-center justify-center"
                      style={{ background: 'rgba(215,25,32,0.1)', border: '1px solid rgba(215,25,32,0.2)' }}
                    >
                      <Icon size={18} style={{ color: '#D71920' }} />
                    </div>
                    <div>
                      <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase mb-0.5" style={{ color: '#595959' }}>{label}</p>
                      <p className="text-[#1A1A1A] font-medium">{value}</p>
                      <p className="text-sm" style={{ color: '#595959' }}>{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right – Map with Logo Overlay */}
            <motion.div {...fadeUp} style={{ transitionDelay: '0.1s' }} className="relative">
              {/* Map */}
              <div className="overflow-hidden aspect-video relative" style={{ border: '1px solid #E5E5E5' }}>
                <iframe
                  src={CONTACT_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Bản đồ SaiGon Auto Art"
                />

                {/* Logo Overlay */}
                <div className="absolute bottom-3 right-3 w-16 h-16 bg-white rounded-lg shadow-lg p-2 flex items-center justify-center">
                  <ResponsiveImage
                    src={logoSGAA}
                    alt="SaiGon Auto Art Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <a
                href={CONTACT_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-display font-semibold tracking-wider uppercase transition-colors hover:text-[#B01018] mt-4"
                style={{ color: '#D71920' }}
              >
                <ExternalLink size={15} />
                Chỉ Đường Trên Google Maps
              </a>
            </motion.div>
          </div>


        </div>
      </section>

    </>
  )
}
