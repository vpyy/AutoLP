import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'

const NAV_LINKS = [
  { label: 'Giới thiệu',  to: '/' },
  { label: 'Dịch Vụ Nổi Bật',   to: '/dich-vu' },
  { label: 'Thư Viện',  to: '/thu-vien' },
  { label: 'Thông Tin Liên Hệ',   to: '/lien-he' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isSolid = true

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: isSolid ? 'rgba(255,255,255,0.97)' : 'transparent',
          backdropFilter: isSolid ? 'blur(12px)' : 'none',
          borderBottom: isSolid ? '1px solid #E5E5E5' : 'none',
          boxShadow: isSolid ? '0 4px 24px rgba(26,26,26,0.06)' : 'none',
        }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo - Left */}
            <Link to="/" className="flex flex-col leading-none group shrink-0">
              <span className={`font-display font-black text-xl md:text-2xl tracking-wider group-hover:text-[#D71920] transition-colors duration-300 ${isSolid ? 'text-black' : 'text-white'}`}>
                SAIGON
              </span>
              <span className="font-display font-black text-xl md:text-2xl tracking-wider" style={{ color: '#D71920' }}>
                AUTOART
              </span>
            </Link>

            {/* Desktop Nav - Center */}
            <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center lg:ml-16" role="navigation" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `font-display font-bold text-sm tracking-wider uppercase relative group transition-colors duration-300 ${
                      isActive
                        ? (isSolid ? 'text-[#D71920]' : 'text-white')
                        : (isSolid ? 'text-black hover:text-[#D71920]' : 'text-white/90 hover:text-white')
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className="absolute -bottom-1 left-0 h-0.5 transition-all duration-300"
                        style={{
                          width: isActive ? '100%' : '0%',
                          background: '#D71920',
                        }}
                      />
                      {!isActive && (
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D71920] group-hover:w-full transition-all duration-300" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Contact Info + Hamburger - Right */}
            <div className="flex items-center gap-4 lg:gap-8 shrink-0 lg:pr-4">
              {/* Contact info – hidden on mobile */}
              <div className="hidden lg:flex flex-col gap-2 text-right whitespace-nowrap">
                <a
                  href={`tel:${CONTACT_INFO.hotlineTel}`}
                  className={`flex items-center justify-end gap-1.5 font-display font-bold text-xs tracking-wide hover:text-[#D71920] transition-colors ${isSolid ? 'text-black' : 'text-white'}`}
                >
                  <Phone size={14} className="shrink-0 text-[#D71920]" />
                  {CONTACT_INFO.hotline}
                </a>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-start justify-end gap-1.5 font-display text-xs tracking-wide hover:text-[#D71920] transition-colors whitespace-nowrap ${isSolid ? 'text-black' : 'text-white/85'}`}
                >
                  <MapPin size={14} className="shrink-0 mt-0.5 text-[#D71920]" />
                  <span className="text-right leading-tight truncate">{CONTACT_INFO.address}</span>
                </a>
              </div>

              {/* Hamburger */}
              <button
                className={`lg:hidden p-2 hover:text-[#D71920] transition-colors ml-auto ${isSolid ? 'text-black' : 'text-white'}`}
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu điều hướng"
                aria-expanded={mobileOpen}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden flex flex-col"
              style={{ background: '#FFFFFF', borderLeft: '1px solid #E5E5E5' }}
              role="dialog"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #E5E5E5' }}>
                <div className="flex flex-col leading-none">
                  <span className="font-display font-black text-lg tracking-wider text-black">SAIGON</span>
                  <span className="font-display font-black text-lg tracking-wider" style={{ color: '#D71920' }}>AUTOART</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-[#595959] hover:text-[#D71920] transition-colors"
                  aria-label="Đóng menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 py-6 px-6 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.08 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `block font-display font-extrabold text-base tracking-wider uppercase py-3 transition-colors duration-200 ${
                          isActive ? 'text-[#D71920]' : 'text-black hover:text-[#D71920]'
                        }`
                      }
                      style={{ borderBottom: '1px solid rgba(229,229,229,0.85)' }}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="p-6">
                <Link to="/lien-he" className="btn-primary w-full justify-center">
                  <Phone size={14} />
                  LIÊN HỆ NGAY
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
