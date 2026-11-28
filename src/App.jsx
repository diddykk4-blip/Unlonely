import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

// Route-based code splitting for optimal bundle size and Core Web Vitals
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Companions = lazy(() => import('./pages/Companions'));
const Safety = lazy(() => import('./pages/Safety'));
const FAQs = lazy(() => import('./pages/FAQs'));
const Contact = lazy(() => import('./pages/Contact'));
const BecomeCompanion = lazy(() => import('./pages/BecomeCompanion'));
const FindCompanion = lazy(() => import('./pages/FindCompanion'));
const Blog = lazy(() => import('./pages/Blog'));
const WhoWeSupportDetail = lazy(() => import('./pages/WhoWeSupportDetail'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Recovery = lazy(() => import('./pages/Recovery'));
const AreaPage = lazy(() => import('./pages/AreaPage'));

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="how-it-works" element={<HowItWorks />} />
              <Route path="companions" element={<Companions />} />
              <Route path="who-we-support/:slug" element={<WhoWeSupportDetail />} />
              <Route path="safety" element={<Safety />} />
              <Route path="faqs" element={<FAQs />} />
              <Route path="contact" element={<Contact />} />
              <Route path="become-a-companion" element={<BecomeCompanion />} />
              {/* 301-equivalent client redirects for legacy routes */}
              <Route path="become-companion" element={<Navigate to="/become-a-companion" replace />} />
              <Route path="join" element={<Navigate to="/become-a-companion" replace />} />
              <Route path="find-a-companion" element={<FindCompanion />} />
              <Route path="match" element={<Navigate to="/find-a-companion" replace />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="privacy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="terms-of-service" element={<TermsOfService />} />
              <Route path="terms" element={<Navigate to="/terms-of-service" replace />} />
              <Route path="recovery" element={<Recovery />} />
              <Route path="post-op-recovery" element={<Navigate to="/recovery" replace />} />
              <Route path="blog" element={<Blog />} />
              {/* Local SEO draft area template */}
              <Route path="areas/:town" element={<AreaPage />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}

export default App;
