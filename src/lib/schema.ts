import { siteConfig } from "./utils";

function extractLocality(address: string): string {
  const parts = address.split(",").map((p) => p.trim());
  return parts[parts.length - 1] || "Lahore";
}

function extractRegion(address: string): string {
  if (address.toLowerCase().includes("punjab")) return "Punjab";
  return "Punjab";
}

const locality = extractLocality(siteConfig.address);
const region = extractRegion(siteConfig.address);

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.split(",")[0] || siteConfig.address,
      addressLocality: locality,
      addressRegion: region,
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      email: siteConfig.email,
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.split(",")[0] || siteConfig.address,
      addressLocality: locality,
      addressRegion: region,
      addressCountry: "PK",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
  };
}

export function serviceSchemas() {
  const services = [
    {
      name: "Digital Printing",
      description: "High-resolution reactive and disperse digital printing for cotton and polyester fabrics.",
    },
    {
      name: "Sublimation Printing",
      description: "Advanced sublimation printing with premium color transfer technology for polyester fabrics.",
    },
    {
      name: "Fabric Dyeing",
      description: "Professional reactive and disperse dyeing services with consistent shade reproduction.",
    },
  ];

  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    description: service.description,
    areaServed: "Worldwide",
  }));
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What types of digital printing do you offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer both Reactive Digital Printing for cotton fabrics and Disperse Digital Printing for polyester fabrics, ensuring vibrant colors and sharp details.",
        },
      },
      {
        "@type": "Question",
        name: "What is the minimum order quantity?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We cater to both small and large orders. Contact our sales team for specific minimum order quantities based on your requirements.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer international shipping?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we export to multiple countries worldwide with reliable shipping and logistics partnerships.",
        },
      },
      {
        "@type": "Question",
        name: "What quality certifications do you have?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We maintain international quality standards with rigorous testing including color accuracy, wash fastness, and fabric strength testing.",
        },
      },
    ],
  };
}
