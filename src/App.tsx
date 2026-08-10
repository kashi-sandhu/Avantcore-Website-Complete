import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { EngageSection } from './components/EngageSection'
import { Footer, Header } from './components/Layout'
import { company } from './data/content'
import About from './pages/About'
import Career from './pages/Career'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NewsEvents from './pages/NewsEvents'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import Products from './pages/Products'
import ServiceDetail from './pages/ServiceDetail'
import Services from './pages/Services'
import { Seo } from './seo/PageSeo'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Seo />
      <div className="site-shell">
        <Header />
        <main id="main-content" className="site-main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:productId" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />
            <Route path="/career/:jobId" element={<Career />} />
            <Route path="/news-events" element={<NewsEvents />} />
            <Route path="/news" element={<Navigate to="/news-events" replace />} />
            <Route path="/leadership" element={<Navigate to="/about" replace />} />
            <Route path="/mission" element={<Navigate to="/about" replace />} />
            <Route path="/vision" element={<Navigate to="/about" replace />} />
            <Route path="/company" element={<Navigate to="/about" replace />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <EngageSection />
        </main>
        <Footer />
        <a
          className="wa-float"
          href={`https://wa.me/${company.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="M19.11 17.53c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.44-.45-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.65 1.12 2.83c.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.57.66.21 1.26.18 1.73.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z"
            />
            <path
              fill="currentColor"
              d="M16.04 4C9.72 4 4.6 9.12 4.6 15.44c0 2 .52 3.95 1.5 5.67L4 28l6.97-1.83a11.4 11.4 0 0 0 5.07 1.18h.01c6.32 0 11.44-5.12 11.44-11.44C27.48 9.12 22.36 4 16.04 4zm0 20.89h-.01a9.47 9.47 0 0 1-4.83-1.32l-.35-.21-3.61.95.96-3.52-.23-.36a9.45 9.45 0 0 1-1.45-5.05c0-5.23 4.26-9.48 9.49-9.48s9.48 4.25 9.48 9.48-4.25 9.51-9.45 9.51z"
            />
          </svg>
        </a>
      </div>
    </BrowserRouter>
  )
}

export default App
