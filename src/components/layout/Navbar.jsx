import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Trang Chủ', href: '#home' },
  { label: 'Giới Thiệu', href: '#about' },
  { label: 'Dịch Vụ', href: '#services' },
  { label: 'Dự Án', href: '#projects' },
  { label: 'Thư Viện', href: '#gallery' },
  { label: 'Liên Hệ', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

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

  const handleNavClick = (href) => {
    setMobileOpen(false)
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(16,16,16,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #2A2A2A' : 'none',
        }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              className="flex flex-col leading-none group"
            >
              <span className="font-display font-black text-xl md:text-2xl tracking-wider text-white group-hover:text-brand-accent transition-colors duration-300">
                SAIGON
              </span>
              <span className="font-display font-black text-xl md:text-2xl tracking-wider text-brand-champagne">
                AUTOART
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className="font-display font-semibold text-sm tracking-widest uppercase text-brand-muted hover:text-white transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-accent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                className="hidden sm:inline-flex btn-primary text-xs"
              >
                <Phone size={14} />
                ĐẶT LỊCH TƯ VẤN
              </a>
              <button
                className="lg:hidden p-2 text-white hover:text-brand-accent transition-colors"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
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
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden flex flex-col"
              style={{ background: '#1C1C1C', borderLeft: '1px solid #2A2A2A' }}
            >
              <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #2A2A2A' }}>
                <div className="flex flex-col leading-none">
                  <span className="font-display font-black text-lg tracking-wider text-white">SAIGON</span>
                  <span className="font-display font-black text-lg tracking-wider text-brand-champagne">AUTOART</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-brand-muted hover:text-white transition-colors"
                  aria-label="Đóng menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 py-6 px-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    className="font-display font-semibold text-base tracking-widest uppercase text-brand-muted hover:text-white py-3 transition-colors duration-200"
                    style={{ borderBottom: '1px solid rgba(42,42,42,0.5)' }}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="p-6">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="btn-primary w-full justify-center"
                >
                  <Phone size={14} />
                  ĐẶT LỊCH TƯ VẤN
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
