import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingContactButtons from './components/layout/FloatingContactButtons'
import Home     from './pages/Home'
import Services from './pages/Services'
import Gallery  from './pages/Gallery'
import Contact  from './pages/Contact'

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
          <Route path="/"         element={<Home />} />
          <Route path="/dich-vu"  element={<Services />} />
          <Route path="/thu-vien" element={<Gallery />} />
          <Route path="/lien-he"  element={<Contact />} />
          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContactButtons />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Layout />
      </BrowserRouter>
    </HelmetProvider>
  )
}