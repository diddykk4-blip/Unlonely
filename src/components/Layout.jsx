import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// Lazy-load the chat widget so it does not block initial rendering or Core Web Vitals
const ChatWidget = lazy(() => import('./ChatWidget'));

const Layout = () => {
  const [shouldLoadChat, setShouldLoadChat] = useState(false);

  useEffect(() => {
    // Load chat after page interactive (2.5s idle) or on first user scroll / pointer event
    const handleUserInteraction = () => {
      setShouldLoadChat(true);
      window.removeEventListener('scroll', handleUserInteraction);
      window.removeEventListener('pointerdown', handleUserInteraction);
    };

    window.addEventListener('scroll', handleUserInteraction, { passive: true, once: true });
    window.addEventListener('pointerdown', handleUserInteraction, { passive: true, once: true });

    const timer = setTimeout(() => {
      setShouldLoadChat(true);
    }, 2500);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleUserInteraction);
      window.removeEventListener('pointerdown', handleUserInteraction);
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1, paddingTop: '80px' }}>
        <Outlet />
      </main>
      {shouldLoadChat && (
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      )}
      <Footer />
    </div>
  );
};

export default Layout;
