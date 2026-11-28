/**
 * Shared JSON-LD Structured Data Factories
 * Adheres strictly to Schema.org and Google Search guidelines.
 * NO AggregateRating or Review schemas included.
 */

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Unlonely",
  "legalName": "Unlonely Ltd",
  "url": "https://unlonely.uk",
  "logo": "https://unlonely.uk/logo.png",
  "image": "https://unlonely.uk/og-default.jpg",
  "telephone": "+44 20 4652 0388",
  "email": "support@unlonely.uk",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "20 Belsham Street, Hackney",
    "addressLocality": "London",
    "postalCode": "E9 6NG",
    "addressCountry": "GB"
  },
  "sameAs": [
    "https://www.instagram.com/unlonelyuk",
    "https://www.tiktok.com/@unlonelyuk",
    "https://x.com/unlonelyuk"
  ],
  "description": "Trusted UK companionship platform pairing older adults and people recovering at home with vetted, friendly local companions for non-medical visits.",
  // TODO: Confirm final localized area served list with user before publishing national coverage
  "areaServed": "TODO: User confirmation pending"
});

export const getWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Unlonely",
  "url": "https://unlonely.uk",
  "description": "Friendly, vetted companionship for older adults, post-surgery recovery, and adults living with disabilities across the UK.",
  "inLanguage": "en-GB"
});

export const getServiceSchema = ({ name, description, url, serviceType = "Companionship Service" }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": name,
  "serviceType": serviceType,
  "description": description,
  "url": url,
  "provider": {
    "@type": "LocalBusiness",
    "name": "Unlonely",
    "url": "https://unlonely.uk"
  },
  "termsOfService": "https://unlonely.uk/terms-of-service"
});

export const getFAQSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.a
    }
  }))
});

export const getBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});
