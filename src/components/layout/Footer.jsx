import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Facebook, MessageCircle, Phone, MapPin, ArrowUp } from 'lucide-react'

const navLinks = [
  { label: 'Trang Chủ',   href: '#home' },
  { label: 'Giới Thiệu',  href: '#about' },
  { label: 'Dịch Vụ',     href: '#services' },
  { label: 'Dự Án',       href: '#projects' },
  { label: 'Thư Viện Ảnh',href: '#gallery' },
  { label: 'Liên Hệ',     href: '#contact' },
]

const serviceList = [
  'Car Modification',
  'Paint Protection Film',
  'Interior Upgrade',
  'Car Detailing',
  'Exterior Upgrade',
]

const nav = (href) => document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  const [ref, inView] = useScrollReveal()

  return (
    <footer style={{ background: '#1C1C1C', borderTop: '1px solid #2A2A2A' }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <div className="font-display font-black text-2xl tracking-wider text-white leading-none">SAIGON</div>
              <div className="font-display font-black text-2xl tracking-wider text-brand-accent leading-none">AUTOART</div>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              Chuyên dịch vụ độ xe, dán PPF, nâng cấp nội thất và chăm sóc ô tô cao cấp tại TP. Hồ Chí Minh.
            </p>
            <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent">
              Elevate Your Drive.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-white mb-5">Điều Hướng</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); nav(link.href) }}
                    className="text-brand-muted text-sm hover:text-brand-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-white mb-5">Dịch Vụ</p>
            <ul className="space-y-3">
              {serviceList.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); nav('#services') }}
                    className="text-brand-muted text-sm hover:text-brand-accent transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-white mb-5">Liên Hệ</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-brand-muted text-sm">
                <MapPin size={15} className="text-brand-accent mt-0.5 shrink-0" />
                <span>[Địa chỉ – sẽ cập nhật]<br />TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3 text-brand-muted text-sm">
                <Phone size={15} className="text-brand-accent shrink-0" />
                <span>[Hotline – sẽ cập nhật]</span>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-brand-muted text-sm hover:text-brand-accent transition-colors">
                  <Facebook size={15} className="text-brand-accent" /> Facebook
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-brand-muted text-sm hover:text-brand-accent transition-colors">
                  <MessageCircle size={15} className="text-brand-accent" /> Zalo
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid #2A2A2A' }}>
          <p className="text-brand-muted text-xs">
            © {new Date().getFullYear()} SaiGon AutoArt. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-brand-muted text-xs hover:text-brand-accent transition-colors duration-200 font-display font-semibold tracking-widest uppercase"
          >
            <ArrowUp size={14} />
            Lên đầu trang
          </button>
        </div>
      </div>
    </footer>
  )
}
