import React from 'react';
import { Helmet } from 'react-helmet-async';

const DEFAULT_IMAGE = 'https://unlonely.uk/og-default.jpg';
const SITE_NAME = 'Unlonely';
const BASE_URL = 'https://unlonely.uk';

export default function SEO({
  title,
  description,
  pathname = '',
  image = DEFAULT_IMAGE,
  noindex = false,
  schema = null
}) {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const canonicalUrl = cleanPath ? `${BASE_URL}/${cleanPath}` : BASE_URL;

  return (
    <Helmet>
      {/* Title & Core Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph Tags */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
