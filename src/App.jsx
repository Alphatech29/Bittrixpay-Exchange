import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import Footer from './components/partials/footer'
import Header from './components/partials/header'
import { metaFor } from './constants/seo'
import { applyHead } from './utils/seoHead'

const About = lazy(() => import('./general/about.jsx'))
const AirtimeData = lazy(() => import('./general/airtimedata.jsx'))
const Ambassador = lazy(() => import('./general/ambassador.jsx'))
const Blog = lazy(() => import('./general/blog.jsx'))
const BlogPost = lazy(() => import('./general/blogpost.jsx'))
const Contact = lazy(() => import('./general/contact.jsx'))
const CookiePolicy = lazy(() => import('./general/cookiepolicy.jsx'))
const Crypto = lazy(() => import('./general/crypto.jsx'))
const DigitalAccounts = lazy(() => import('./general/digitalaccounts.jsx'))
const Electricity = lazy(() => import('./general/electricity.jsx'))
const Esim = lazy(() => import('./general/esim.jsx'))
const GiftCards = lazy(() => import('./general/giftcards.jsx'))
const Home = lazy(() => import('./general/home.jsx'))
const NotFound = lazy(() => import('./general/notfound.jsx'))
const PrivacyPolicy = lazy(() => import('./general/privacypolicy.jsx'))
const RfiPolicy = lazy(() => import('./general/rfipolicy.jsx'))
const TermsOfService = lazy(() => import('./general/termsofservice.jsx'))
const VirtualNumbers = lazy(() => import('./general/virtualnumbers.jsx'))

// One address per page: no trailing slash and no capital letters
function cleanPath(pathname) {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return trimmed.toLowerCase()
}

function PageEffects() {
  const { pathname, search, hash, state, key } = useLocation()
  const navigate = useNavigate()
  const clean = cleanPath(pathname)

  useEffect(() => {
    if (clean !== pathname) navigate(`${clean}${search}${hash}`, { replace: true, state })
  }, [clean, pathname, search, hash, state, navigate])

  useEffect(() => {
    const meta = metaFor(pathname)
    const current = document.head.querySelector('link[rel="canonical"]')?.href
    // An article fills in its own head once loaded, so a page built with it already is left alone
    if (!meta.pending || current !== meta.canonical) applyHead(meta)

    const target = state?.scrollTo
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frame = requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, state, key])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <div className="min-h-svh overflow-x-clip bg-surface text-muted">
        <Header />
        <Suspense fallback={<main className="min-h-svh" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/ambassador" element={<Ambassador />} />
            <Route path="/crypto" element={<Crypto />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/electricity" element={<Electricity />} />
            <Route path="/gift-cards" element={<GiftCards />} />
            <Route path="/digital-accounts" element={<DigitalAccounts />} />
            <Route path="/esim" element={<Esim />} />
            <Route path="/airtime-data" element={<AirtimeData />} />
            <Route path="/tv" element={<Navigate to="/" replace />} />
            <Route path="/virtual-numbers" element={<VirtualNumbers />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/rfi-policy" element={<RfiPolicy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
