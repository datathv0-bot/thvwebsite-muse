import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import PricingPage from './pages/PricingPage'
import Audit from './pages/Audit'
import CaseStudyDebtEase from './pages/CaseStudyDebtEase'
import ServiceDetail from './pages/ServiceDetail'
import CountryPage from './pages/CountryPage'
import IndiaLandingPage from './pages/IndiaLandingPage'
import MarketLandingPage from './pages/MarketLandingPage'
import NotFound from './pages/NotFound'
import { INDIA_PAGE_LIST } from './data/indiaPages'
import { MARKET_PAGE_LIST } from './data/marketPages'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="audit" element={<Audit />} />
        <Route path="blogs" element={<Blog />} />
        <Route path="blogs/:slug" element={<BlogPost />} />
        <Route path="blog" element={<Navigate to="/blogs" replace />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="usa" element={<CountryPage code="usa" />} />
        <Route path="uk" element={<CountryPage code="uk" />} />
        <Route path="india" element={<CountryPage code="india" />} />
        {INDIA_PAGE_LIST.map((p) => (
          <Route key={p.slug} path={p.slug} element={<IndiaLandingPage slug={p.slug} />} />
        ))}
        {MARKET_PAGE_LIST.map((p) => (
          <Route key={p.slug} path={p.slug} element={<MarketLandingPage slug={p.slug} />} />
        ))}
        <Route path="case-studies/debtease-relief" element={<CaseStudyDebtEase />} />
        <Route path="terms" element={<LegalPage slug="terms" />} />
        <Route path="privacy" element={<LegalPage slug="privacy" />} />
        <Route path="refund" element={<LegalPage slug="refund" />} />
        <Route path="cookies" element={<LegalPage slug="cookies" />} />
        <Route path="disclaimer" element={<LegalPage slug="disclaimer" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
