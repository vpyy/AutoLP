import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Giới thiệu',  to: '/' },
  { label: 'Dịch Vụ Nổi Bật',   to: '/dich-vu' },
  { label: 'Thư Viện',  to: '/thu-vien' },
  { label: 'Liên Hệ',   to: '/lien-he' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isHome = location.pathname === '/'

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled || !isHome ? 'rgba(16,16,16,0.97)' : 'transparent',
          backdropFilter: scrolled || !isHome ? 'blur(12px)' : 'none',
          borderBottom: scrolled || !isHome ? '1px solid #2A2A2A' : 'none',
        }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-none group">
              <span className="font-display font-black text-xl md:text-2xl tracking-wider text-white group-hover:text-[#D71920] transition-colors duration-300">
                SAIGON
              </span>
              <span className="font-display font-black text-xl md:text-2xl tracking-wider" style={{ color: '#D71920' }}>
                AUTOART
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `font-display font-semibold text-sm tracking-widest uppercase relative group transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-[#A3A3A3] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                        style={{
                          width: isActive ? '100%' : '0%',
                          background: '#D71920',
                        }}
                      />
                      {!isActive && (
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-300" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <Link
                to="/lien-he"
                className="hidden sm:inline-flex btn-primary text-xs"
              >
                <Phone size={14} />
                Liên Hệ Ngay
              </Link>
              <button
                className="lg:hidden p-2 text-white hover:text-[#D71920] transition-colors"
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
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden flex flex-col"
              style={{ background: '#1C1C1C', borderLeft: '1px solid #2A2A2A' }}
              role="dialog"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #2A2A2A' }}>
                <div className="flex flex-col leading-none">
                  <span className="font-display font-black text-lg tracking-wider text-white">SAIGON</span>
                  <span className="font-display font-black text-lg tracking-wider" style={{ color: '#D71920' }}>AUTOART</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-[#A3A3A3] hover:text-white transition-colors"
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
                        `block font-display font-semibold text-base tracking-widest uppercase py-3 transition-colors duration-200 ${
                          isActive ? 'text-[#D71920]' : 'text-[#A3A3A3] hover:text-white'
                        }`
                      }
                      style={{ borderBottom: '1px solid rgba(42,42,42,0.6)' }}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="p-6">
                <Link to="/lien-he" className="btn-primary w-full justify-center">
                  <Phone size={14} />
                  ĐẶT LỊCH TƯ VẤN
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
