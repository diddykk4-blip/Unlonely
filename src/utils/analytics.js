/**
 * Consent-Aware Analytics & Event Tracking
 * Compliant with UK GDPR and PECR:
 * - Does not set tracking cookies or dispatch analytics before explicit user consent
 * - Reads VITE_GA_MEASUREMENT_ID from environment
 */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

export const initAnalytics = () => {
  if (typeof window === 'undefined' || !GA_ID) return;

  // Check consent state in localStorage
  const hasConsent = localStorage.getItem('unlonely_analytics_consent') === 'granted';
  if (!hasConsent) {
    // UK GDPR/PECR safe mode: do not load tracking scripts prior to user consent
    return;
  }

  if (document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });
};

export const trackEvent = (eventName, params = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
};
