import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import HowItWorks from './pages/HowItWorks';
import Companions from './pages/Companions';
import Safety from './pages/Safety';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import BecomeCompanion from './pages/BecomeCompanion';
import FindCompanion from './pages/FindCompanion';
import Blog from './pages/Blog';
import WhoWeSupportDetail from './pages/WhoWeSupportDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Recovery from './pages/Recovery';
import AreaPage from './pages/AreaPage';

export function render(url, helmetContext = {}) {
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1, paddingTop: '80px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/companions" element={<Companions />} />
              <Route path="/who-we-support/:slug" element={<WhoWeSupportDetail />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/faqs" element={<FAQs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/become-a-companion" element={<BecomeCompanion />} />
              <Route path="/find-a-companion" element={<FindCompanion />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/recovery" element={<Recovery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/areas/:town" element={<AreaPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </StaticRouter>
    </HelmetProvider>
  );

  return { html };
}
