import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Footer from './components/partials/footer'
import Header from './components/partials/header'
import About from './general/about.jsx'
import AirtimeData from './general/airtimedata.jsx'
import Ambassador from './general/ambassador.jsx'
import Blog from './general/blog.jsx'
import BlogPost from './general/blogpost.jsx'
import Contact from './general/contact.jsx'
import CookiePolicy from './general/cookiepolicy.jsx'
import Crypto from './general/crypto.jsx'
import DigitalAccounts from './general/digitalaccounts.jsx'
import Electricity from './general/electricity.jsx'
import Esim from './general/esim.jsx'
import GiftCards from './general/giftcards.jsx'
import Home from './general/home.jsx'
import NotFound from './general/notfound.jsx'
import PrivacyPolicy from './general/privacypolicy.jsx'
import RfiPolicy from './general/rfipolicy.jsx'
import TermsOfService from './general/termsofservice.jsx'
import VirtualNumbers from './general/virtualnumbers.jsx'
import { DETAIL_PAGE_TITLES, NOT_FOUND_TITLE, PAGE_TITLES as titles } from './constants/pageTitles'

function PageEffects() {
  const { pathname, state, key } = useLocation()

  useEffect(() => {
    const detailMatch = DETAIL_PAGE_TITLES.find(([prefix]) => pathname.startsWith(prefix))
    document.title = titles[pathname] ?? detailMatch?.[1] ?? NOT_FOUND_TITLE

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
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
