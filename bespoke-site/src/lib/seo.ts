import type { Metadata } from "next";

export const SITE_NAME = "BIT Spark Technologies";
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://bitspark-tech.pro.et";
export const SITE_URL = new URL(configuredSiteUrl).origin;
export const SITE_DESCRIPTION =
  "BIT Spark Technologies - Enterprise IT infrastructure, cloud, networking, cybersecurity, software and hardware solutions. Trusted partner for digital transformation since 2015.";
export const SITE_KEYWORDS =
  "enterprise IT, cloud computing, cybersecurity, data center, business automation, managed IT services, digital transformation, networking solutions";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type FAQEntry = {
  question: string;
  answer: string;
};

export function getAbsoluteUrl(pathname: string): string {
  return new URL(pathname.replace(/^\/+/, ""), `${SITE_URL}/`).toString();
}

export function createPageMetadata(
  title: string,
  description: string,
  pathname: string,
  options: { index?: boolean } = {}
): Metadata {
  const canonical = getAbsoluteUrl(pathname);
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical },
    ...(options.index === false ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_ET",
      images: [
        {
          url: getAbsoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} enterprise IT solutions`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [getAbsoluteUrl("/opengraph-image")],
    },
  };
}

export function createFAQPageStructuredData(items: readonly FAQEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function createBreadcrumbStructuredData(
  items: readonly BreadcrumbItem[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

// Organization structured data for GEO optimization
export function createOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: getAbsoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
    description: SITE_DESCRIPTION,
    foundingDate: "2015",
    areaServed: "Ethiopia & International",
    email: "info@bitspark.et",
    telephone: "+251 941 16 26 36",
    sameAs: [
      "https://linkedin.com/company/bitspark-technologies",
      "https://twitter.com/bitspark_et",
    ],
  };
}

// Website structured data for better search visibility
export function createWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    potentialAction: [
      {
        "@type": "SearchAction",
        targets: `${SITE_URL}?s={query}`,
        "query-input": "required name=query",
      },
    ],
  };
}

export function createServiceStructuredData(
  serviceData: {
    name: string;
    description: string;
    url: string;
    provider?: string;
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceData.name,
    description: serviceData.description,
    url: serviceData.url,
    provider: serviceData.provider
      ? {
          "@type": "Organization",
          name: serviceData.provider,
        }
      : {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
  };
}

// Breadcrumbs with enhanced structured data
export function createEnhancedBreadcrumbData(
  items: readonly BreadcrumbItem[],
  currentPath: string
) {
  const currentName =
    currentPath.split("/").filter(Boolean).pop()?.replace(/[-_]/g, " ") || "Home";

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: getAbsoluteUrl(item.path),
      })),
      {
        "@type": "ListItem",
        position: items.length + 1,
        name: currentName,
        item: getAbsoluteUrl(currentPath),
      },
    ],
  };
}

// Product/Service catalog structured data for GEO
export function createSolutionStructuredData(solution: {
  title: string;
  description: string;
  slug: string;
  services: string[];
  outcomes: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    description: solution.description,
    url: `${SITE_URL}/services/${solution.slug}`,
    serviceType: solution.services,
    outcome: solution.outcomes,
  };
}

// Industry structured data for GEO
export function createIndustryStructuredData(industry: {
  title: string;
  summary: string;
  slug: string;
  solutions: string[];
  outcomes: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.title} IT Solutions`,
    description: industry.summary,
    url: `${SITE_URL}/industries/${industry.slug}`,
    serviceType: industry.solutions,
    outcome: industry.outcomes,
  };
}

// ContactPage structured data
export function createContactStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    contactType: "customer service",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+251 941 16 26 36",
        contactType: "customer service",
        areaServed: "Ethiopia",
        availableLanguage: ["English", "Amharic"],
        contactOption: "customer service",
      },
      {
        "@type": "ContactPoint",
        telephone: "+251 948 177 757",
        contactType: "customer service",
        areaServed: "Ethiopia",
        availableLanguage: ["English", "Amharic"],
        contactOption: "customer service",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "Ethiopia",
      addressLocality: "Addis Ababa",
      addressRegion: "Lideta Subcity",
      addressStreet: "Woreda 9",
    },
  };
}