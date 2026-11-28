import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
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
  // Determine page component based on URL
  let pageContent = null;
  const cleanUrl = url.split('?')[0].replace(/\/+$/, '') || '/';

  if (cleanUrl === '/') {
    pageContent = <Home />;
  } else if (cleanUrl === '/about') {
    pageContent = <About />;
  } else if (cleanUrl === '/services') {
    pageContent = <Services />;
  } else if (cleanUrl === '/how-it-works') {
    pageContent = <HowItWorks />;
  } else if (cleanUrl === '/companions') {
    pageContent = <Companions />;
  } else if (cleanUrl === '/safety') {
    pageContent = <Safety />;
  } else if (cleanUrl === '/faqs') {
    pageContent = <FAQs />;
  } else if (cleanUrl === '/contact') {
    pageContent = <Contact />;
  } else if (cleanUrl === '/become-a-companion') {
    pageContent = <BecomeCompanion />;
  } else if (cleanUrl === '/find-a-companion') {
    pageContent = <FindCompanion />;
  } else if (cleanUrl === '/privacy-policy') {
    pageContent = <PrivacyPolicy />;
  } else if (cleanUrl === '/terms-of-service') {
    pageContent = <TermsOfService />;
  } else if (cleanUrl === '/recovery') {
    pageContent = <Recovery />;
  } else if (cleanUrl === '/blog') {
    pageContent = <Blog />;
  } else if (cleanUrl.startsWith('/who-we-support/')) {
    pageContent = <WhoWeSupportDetail />;
  } else if (cleanUrl.startsWith('/areas/')) {
    pageContent = <AreaPage />;
  } else {
    pageContent = <Home />;
  }

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          {pageContent}
        </div>
      </StaticRouter>
    </HelmetProvider>
  );

  return { html };
}
