import { Helmet } from "react-helmet-async";
import { BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_COORDINATES, BUSINESS_HOURS, SITE_URL, SOCIAL_LINKS } from "@/lib/constants";

const SchemaOrg = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "BeautySalon", "HealthAndBeautyBusiness"],
        "@id": `${SITE_URL}/#business`,
        "name": "Zara Zaotya Beauté",
        "alternateName": "Zara Zaotya Beauty",
        "description": "Institut de beauté et spa de luxe à Cannes. Massages, soins du visage, coiffure, manucure, sauna infrarouge, jacuzzi, hammam et douche sensorielle. Spa privatif disponible.",
        "url": SITE_URL,
        "telephone": BUSINESS_PHONE,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_ADDRESS.street,
          "addressLocality": BUSINESS_ADDRESS.city,
          "postalCode": BUSINESS_ADDRESS.postalCode,
          "addressRegion": BUSINESS_ADDRESS.region,
          "addressCountry": "FR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": BUSINESS_COORDINATES.latitude,
          "longitude": BUSINESS_COORDINATES.longitude
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "19:00",
            "validFrom": "2025-09-11",
            "validThrough": "2026-05-09",
            "description": "Basse saison / Low season"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "23:00",
            "validFrom": "2026-05-10",
            "validThrough": "2026-09-10",
            "description": "Haute saison / High season"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "00:00",
            "closes": "00:00",
            "description": "Sur réservation uniquement"
          }
        ],
        "priceRange": "€€€",
        "image": `${SITE_URL}/og-image.jpg`,
        "sameAs": [
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.facebook
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Services de beauté et bien-être",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Massages", "description": "Massages de luxe à Cannes" }},
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Soins du visage", "description": "Soins du visage premium" }},
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Coiffure", "description": "Coiffure haut de gamme" }},
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Manucure & Pédicure", "description": "Soins des ongles" }},
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Spa privatif", "description": "Spa privé avec sauna, jacuzzi, hammam" }},
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Soins esthétiques", "description": "Maquillage, épilation, soins du corps" }}
          ]
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "6"
        },
        "areaServed": [
          { "@type": "City", "name": "Cannes" },
          { "@type": "AdministrativeArea", "name": "Côte d'Azur" }
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Zara Zaotya Beauté",
        "publisher": { "@id": `${SITE_URL}/#business` },
        "inLanguage": ["fr", "en", "it", "ar", "ru", "zh"]
      }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default SchemaOrg;
