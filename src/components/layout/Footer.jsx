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
  { label: 'Âm Thanh Ô Tô',          slug: 'am-thanh' },
  { label: 'Phim Cách Nhiệt',        slug: 'phim-cach-nhiet' },
  { label: 'Dán PPF',                slug: 'ppf' },
  { label: 'Wrap Đổi Màu',           slug: 'wrap' },
  { label: 'Phụ Kiện & Thiết Bị',    slug: 'man-hinh' },
  { label: 'Detailing',              slug: 'cham-soc-detailing' },
  { label: 'Cách Âm',                slug: 'cach-am-chong-on' },
  { label: 'Nội Thất',               slug: 'noi-that' },
  { label: 'Ngoại Thất',             slug: 'ngoai-that' },
  { label: 'Khung Gầm',              slug: 'khung-gam' },
]

export default function Footer() {
  return (
    <footer className="font-sans text-white" style={{ background: '#000000', borderTop: '2px solid #D71920' }}>
      <div className="container-custom">
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              <div className="font-sans font-bold text-3xl tracking-wider text-white leading-tight group-hover:text-[#D71920] transition-colors duration-300">SAIGON</div>
              <div className="font-sans font-bold text-3xl tracking-wider leading-tight" style={{ color: '#D71920' }}>AUTO ART</div>
            </Link>
            <p className="font-sans text-base font-medium leading-relaxed mb-5 text-white/80">
              Chuyên dịch vụ nâng cấp, bảo vệ và hoàn thiện trải nghiệm ô tô tại TP. Đà Nẵng.
            </p>
            <p className="font-sans text-sm font-bold tracking-[0.22em] uppercase" style={{ color: '#D71920' }}>
              Elevate Your Drive.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-white mb-5 pb-2 border-b-2 border-[#D71920] inline-block">
              Điều Hướng
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block font-sans text-base font-medium text-white hover:text-[#D71920] hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services quick links */}
          <div>
            <p className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-white mb-5 pb-2 border-b-2 border-[#D71920] inline-block">
              Dịch Vụ
            </p>
            <ul className="space-y-2.5">
              {SERVICES_QUICK.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/dich-vu/${s.slug}`}
                    className="inline-block font-sans text-base font-medium text-white hover:text-[#D71920] hover:translate-x-1 transition-all duration-200"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-white mb-5 pb-2 border-b-2 border-[#D71920] inline-block">
              Liên Hệ
            </p>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 font-sans text-base font-medium text-white">
                <MapPin size={18} className="mt-1 shrink-0" style={{ color: '#D71920' }} />
                <span>{CONTACT_INFO.address}<br />{CONTACT_INFO.city}</span>
              </li>
              <li className="flex items-center gap-3 font-sans text-base font-medium text-white">
                <Phone size={18} className="shrink-0" style={{ color: '#D71920' }} />
                <a href={`tel:${CONTACT_INFO.hotlineTel}`} className="hover:text-[#D71920] transition-colors duration-200">
                  {CONTACT_INFO.hotline}
                </a>
              </li>
              <li className="flex items-center gap-3 font-sans text-base font-medium text-white">
                <Clock size={18} className="shrink-0" style={{ color: '#D71920' }} />
                <span>{CONTACT_INFO.hours}</span>
              </li>
              <li className="flex gap-3 mt-3">
                <a
                  href={CONTACT_INFO.facebookLink}
                  className="p-2.5 text-white border border-white/25 transition-all duration-200 hover:bg-[#D71920] hover:border-[#D71920] hover:-translate-y-1"
                  aria-label="Facebook SaiGon Auto Art"
                  target="_blank" rel="noopener noreferrer"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={CONTACT_INFO.zaloLink}
                  className="p-2.5 text-white border border-white/25 transition-all duration-200 hover:bg-[#D71920] hover:border-[#D71920] hover:-translate-y-1"
                  aria-label="Zalo SaiGon Auto Art"
                  target="_blank" rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                </a>
                {CONTACT_INFO.email && CONTACT_INFO.email !== '[Email – cần cập nhật]' && (
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="p-2.5 text-white border border-white/25 transition-all duration-200 hover:bg-[#D71920] hover:border-[#D71920] hover:-translate-y-1"
                    aria-label="Email SaiGon Auto Art"
                  >
                    <Mail size={18} />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>
         <div className="flex justify-end pr-6 pb-6">
  <button
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    className="group flex items-center gap-2 font-sans text-sm font-bold tracking-widest uppercase text-white hover:text-[#D71920] transition-colors duration-200"
  >
    <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform duration-200" />
    Lên đầu trang
  </button>
</div>
      
      </div>
    </footer>
  )
}
