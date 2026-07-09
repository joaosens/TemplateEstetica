import { Helmet } from "react-helmet-async";
import type { SiteConfig } from "../config/siteConfig";

interface SEOProps {
  config: SiteConfig["seo"];
}

export default function PageHead({ config }: SEOProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": config.business.type,
  
    name: config.business.name,
  
    url: config.canonical,

    logo: config.business.logo,
  
    image: config.ogImage,
  
    telephone: config.business.phone,
  
    email: config.business.email,
  
    priceRange: config.business.priceRange,

    openingHours: config.business.openingHours,
  
    address: {
      "@type": "PostalAddress",
  
      streetAddress: config.address.street,
  
      addressLocality: config.address.city,
  
      addressRegion: config.address.state,
  
      postalCode: config.address.postalCode,
  
      addressCountry: config.address.country,
    },
  
    sameAs: config.sameAs,
  };
  return (
    <Helmet>
      {/* Básico */}
      <script type="application/ld+json">
      {JSON.stringify(jsonLd)}
      </script>
      <title>{config.title}</title>

      <link rel="icon" href={config.branding.favicon} sizes="any" />

      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="public/favicon-32x32.png"
      />

      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="public/favicon-16x16.png"
      />

      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={config.branding.appleTouchIcon}
      />

      <link
        rel="manifest"
        href="public/site.webmanifest"
      />

      <meta name="theme-color" content={config.branding.themeColor}/>

      <meta name="description" content={config.description} />

      <meta
        name="keywords"
        content={config.keywords.join(", ")}
      />

      <meta name="author" content={config.author} />

      <meta
        name="robots"
        content={`${config.robots.index ? "index" : "noindex"}, ${
          config.robots.follow ? "follow" : "nofollow"
        }`}
      />

      <link rel="canonical" href={config.canonical} />

      {/* Open Graph */}

      <meta property="og:type" content="website" />

      <meta property="og:title" content={config.title} />

      <meta
        property="og:description"
        content={config.description}
      />

      <meta
        property="og:image"
        content={config.ogImage}
      />

      <meta
        property="og:url"
        content={config.canonical}
      />

      <meta
        property="og:site_name"
        content={config.siteName}
      />

      <meta
        property="og:locale"
        content={config.locale}
      />

      {/* Twitter */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={config.title}
      />

      <meta
        name="twitter:description"
        content={config.description}
      />

      <meta
        name="twitter:image"
        content={config.ogImage}
      />
    </Helmet>
  );
}