import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingContactButtons from './components/layout/FloatingContactButtons'
import Home     from './pages/Home'
import Services from './pages/Services'
import Gallery  from './pages/Gallery'
import Contact  from './pages/Contact'
import { SERVICE_TABS } from './data/services'

export const DEFAULT_SERVICE_SLUG = SERVICE_TABS[0].slug

const LEGACY_SLUG_MAP = {
  'cach-am': 'cham-soc-detailing',
}

// Link cũ dạng /dich-vu#slug -> /dich-vu/<slug>
function LegacyServicesRedirect() {
  const { hash } = useLocation()
  const legacySlug = hash ? hash.replace('#', '') : null
  const resolvedSlug = LEGACY_SLUG_MAP[legacySlug] || legacySlug
  const target = SERVICE_TABS.some((t) => t.slug === resolvedSlug) ? resolvedSlug : DEFAULT_SERVICE_SLUG
  return <Navigate to={`/dich-vu/${target}`} replace />
}

// Scroll to top on route change (not on hash changes within same route)
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Layout() {
  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/dich-vu"     element={<LegacyServicesRedirect />} />
          <Route path="/dich-vu/:slug" element={<Services />} />
          <Route path="/dich-vu/:slug/:brand" element={<Services />} />
          <Route path="/thu-vien"    element={<Gallery />} />
          <Route path="/lien-he"     element={<Contact />} />
          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContactButtons />
    </div>
  )
}

// Router-agnostic shell (dùng chung cho BrowserRouter ở client và StaticRouter khi prerender)
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Layout />
    </>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  )
}
