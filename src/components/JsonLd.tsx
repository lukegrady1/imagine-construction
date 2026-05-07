interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Imagine Construction, Inc.",
  description:
    "Full-service kitchen and bathroom remodels by a small Massachusetts team built on real craftsmanship.",
  url: "https://imagineconstruction.com",
  telephone: "+19786603629",
  email: "imagineconstruction01@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sterling",
    addressRegion: "MA",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.4376,
    longitude: -71.7612,
  },
  areaServed: {
    "@type": "State",
    name: "Massachusetts",
  },
  priceRange: "$$-$$$$",
  openingHours: "Mo-Sa 07:00-18:00",
  sameAs: [],
};
