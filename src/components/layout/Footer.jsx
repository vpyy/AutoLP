import { Link } from 'react-router-dom'
import { Facebook, MessageCircle, Phone, MapPin, Clock, ArrowUp, Mail } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'

const NAV_LINKS = [
  { label: 'Trang Chủ', to: '/' },
  { label: 'Dịch Vụ',  to: '/dich-vu' },
  { label: 'Thư Viện', to: '/thu-vien' },
  { label: 'Liên Hệ',  to: '/lien-he' },
]

const SERVICES_QUICK = [
  { label: 'Phim Cách Nhiệt', hash: '#phim-cach-nhiet' },
  { label: 'Dán PPF',         hash: '#ppf' },
  { label: 'Wrap Đổi Màu',   hash: '#wrap' },
  { label: 'Âm Thanh Ô Tô',  hash: '#am-thanh' },
  { label: 'Nội Thất & Cách Âm',        hash: '#noi-that' },
  { label: 'Ngoại Thất & Khung Gầm',      hash: '#ngoai-that' },
  { label: 'Phụ kiện & Thiết Bị',        hash: '#man-hinh' },
  { label: 'Detailing',         hash: '#cach-am' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#FAF7F0', borderTop: '1px solid #E6DECB' }}>
      <div className="container-custom">
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="block mb-5">
              <div className="font-display font-black text-2xl tracking-wider text-[#1A1A1A] leading-none">SAIGON</div>
              <div className="font-display font-black text-2xl tracking-wider leading-none" style={{ color: '#8C6A1F' }}>AUTOART</div>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#4A463E' }}>
              Chuyên dịch vụ nâng cấp, bảo vệ và hoàn thiện trải nghiệm ô tô tại TP. Đà Nẵng.
            </p>
            <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: '#8C6A1F' }}>
              Elevate Your Drive.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-[#1A1A1A] mb-5">
              Điều Hướng
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-200 hover:text-[#8C6A1F]"
                    style={{ color: '#4A463E' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services quick links */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-[#1A1A1A] mb-5">
              Dịch Vụ
            </p>
            <ul className="space-y-2.5">
              {SERVICES_QUICK.map((s) => (
                <li key={s.hash}>
                  <Link
                    to={`/dich-vu${s.hash}`}
                    className="text-sm transition-colors duration-200 hover:text-[#8C6A1F]"
                    style={{ color: '#4A463E' }}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] uppercase text-[#1A1A1A] mb-5">
              Liên Hệ
            </p>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm" style={{ color: '#4A463E' }}>
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: '#8C6A1F' }} />
                <span>{CONTACT_INFO.address}<br />{CONTACT_INFO.city}</span>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: '#4A463E' }}>
                <Phone size={15} className="shrink-0" style={{ color: '#8C6A1F' }} />
                <span>{CONTACT_INFO.hotline}</span>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: '#4A463E' }}>
                <Clock size={15} className="shrink-0" style={{ color: '#8C6A1F' }} />
                <span>{CONTACT_INFO.hours}</span>
              </li>
              <li className="flex gap-3 mt-2">
                <a
                  href={CONTACT_INFO.facebookLink}
                  className="p-2 transition-colors hover:text-[#8C6A1F]"
                  style={{ color: '#4A463E', border: '1px solid #E6DECB' }}
                  aria-label="Facebook SaiGon AutoArt"
                  target="_blank" rel="noopener noreferrer"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href={CONTACT_INFO.zaloLink}
                  className="p-2 transition-colors hover:text-[#8C6A1F]"
                  style={{ color: '#4A463E', border: '1px solid #E6DECB' }}
                  aria-label="Zalo SaiGon AutoArt"
                  target="_blank" rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                </a>
                {CONTACT_INFO.email && CONTACT_INFO.email !== '[Email – cần cập nhật]' && (
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="p-2 transition-colors hover:text-[#8C6A1F]"
                    style={{ color: '#4A463E', border: '1px solid #E6DECB' }}
                    aria-label="Email SaiGon AutoArt"
                  >
                    <Mail size={16} />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: '1px solid #E6DECB' }}>
          <p className="text-xs" style={{ color: '#4A463E' }}>
            © {new Date().getFullYear()} SaiGon AutoArt. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 text-xs font-display font-semibold tracking-widest uppercase transition-colors duration-200 hover:text-[#8C6A1F]"
            style={{ color: '#4A463E' }}
          >
            <ArrowUp size={13} />
            Lên đầu trang
          </button>
        </div>
      </div>
    </footer>
  )
}
