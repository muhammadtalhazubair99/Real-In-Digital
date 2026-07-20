import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "Real In Digital | Web Development & Digital Marketing Agency",

  description =
    "Real In Digital provides professional Web Development, E-Commerce Solutions, Digital Marketing, Social Media Management and Brand Strategy services for businesses in Bahrain and worldwide.",

  keywords =
    "Web Development Bahrain, React Developer, Website Design, Digital Marketing, Social Media Management, E-Commerce Solutions, SEO Services, Bahrain IT Company, Real In Digital",

  author = "Muhammad Talha Zubair",

  image = "/og-image.png",

  url = import.meta.env.VITE_SITE_URL,

  type = "website",
}) => {
  return (
    <Helmet>

      {/* Basic SEO */}

      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="keywords"
        content={keywords}
      />

      <meta
        name="author"
        content={author}
      />

      <meta
        name="robots"
        content="index, follow"
      />

      <meta
        name="theme-color"
        content="#0E1F4D"
      />

      <link
        rel="canonical"
        href={url}
      />

      {/* Open Graph */}
            <meta property="og:type" content={type} />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:image"
        content={image}
      />

      <meta
        property="og:url"
        content={url}
      />

      <meta
        property="og:site_name"
        content="Real In Digital"
      />

      <meta
        property="og:locale"
        content="en_US"
      />

      {/* Twitter Card */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={image}
      />

      {/* Mobile */}

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />

      <meta
        httpEquiv="X-UA-Compatible"
        content="IE=edge"
      />

      {/* Language */}

      <html lang="en" />

      {/* Favicon */}

      <link
        rel="icon"
        type="image/png"
        href="/favicon.png"
      />

      <link
        rel="apple-touch-icon"
        href="/favicon.png"
      />

      <meta
        name="apple-mobile-web-app-capable"
        content="yes"
      />

      <meta
        name="apple-mobile-web-app-status-bar-style"
        content="default"
      />

      <meta
        name="format-detection"
        content="telephone=no"
      />

      {/* JSON-LD Structured Data */}
            <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",

          name: "Real In Digital",

          url: url,

          logo: `${url}/favicon.png`,

          description: description,

          founder: {
            "@type": "Person",
            name: "Muhammad Talha Zubair",
          },

          email: "muhammadtalhazubair99@gmail.com",

          telephone: "+97338471254",

          address: {
            "@type": "PostalAddress",
            addressLocality: "East Riffa",
            addressCountry: "Bahrain",
          },

          sameAs: [
            "https://www.linkedin.com/in/muhammad-talha-zubair-a55005379/"
          ],
        })}
      </script>

    </Helmet>
  );
};

export default SEO;