import type { Metadata } from "next";

import {
  company,
  faqs,
  reviews,
  services,
  socials,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: PageMetaInput): Metadata {
  const ogTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const ogImage = {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — клининг в Минске`,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      types: {
        "text/plain": [{ url: "/llms.txt", title: "LLM-friendly summary" }],
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

const businessId = `${siteConfig.url}/#business`;
const websiteId = `${siteConfig.url}/#website`;

export function businessJsonLd() {
  const offers = services.map((service) => {
    const price = service.prices?.[1] ?? service.windowPrices?.standard;
    return {
      "@type": "Offer",
      priceCurrency: company.currency,
      ...(price !== undefined
        ? {
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: price,
              priceCurrency: company.currency,
            },
          }
        : {}),
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: absoluteUrl(`/uslugi/${service.slug}`),
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: siteConfig.name,
    legalName: company.legal.name,
    taxID: company.legal.unp,
    description: company.description,
    slogan: company.tagline,
    url: siteConfig.url,
    telephone: company.phoneRaw,
    image: absoluteUrl("/opengraph-image.jpg"),
    logo: absoluteUrl("/icon.svg"),
    priceRange: "от 95 BYN",
    currenciesAccepted: company.currency,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: company.country,
    },
    areaServed: { "@type": "City", name: company.city },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "22:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: company.phoneRaw,
      contactType: "customer service",
      availableLanguage: ["ru", "be"],
      areaServed: company.country,
    },
    sameAs: socials
      .filter((social) => social.href.startsWith("http"))
      .map((social) => social.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Клининговые услуги",
      itemListElement: offers,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "ru-BY",
    publisher: { "@id": businessId },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Главная", path: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      }),
    ),
  };
}

export function serviceJsonLd(service: (typeof services)[number]) {
  const priceSpec = service.prices
    ? Object.entries(service.prices).map(([rooms, price]) => ({
        "@type": "UnitPriceSpecification",
        name: `${rooms}-комнатная квартира`,
        minPrice: price,
        priceCurrency: company.currency,
      }))
    : service.windowPrices
      ? [
          {
            "@type": "UnitPriceSpecification",
            name: "Створка окна, стандарт / генеральная",
            price: service.windowPrices.standard,
            priceCurrency: company.currency,
            unitText: "створка",
          },
          {
            "@type": "UnitPriceSpecification",
            name: "Створка окна после ремонта",
            price: service.windowPrices.afterRepair,
            priceCurrency: company.currency,
            unitText: "створка",
          },
        ]
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/uslugi/${service.slug}`)}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: absoluteUrl(`/uslugi/${service.slug}`),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: company.city },
    offers: {
      "@type": "Offer",
      priceCurrency: company.currency,
      availability: "https://schema.org/InStock",
      ...(priceSpec ? { priceSpecification: priceSpec } : {}),
      description: company.priceDisclaimer,
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function reviewsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Отзывы клиентов H2OClean",
    itemListElement: reviews.map((review, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Review",
        author: { "@type": "Person", name: review.author },
        reviewBody: review.text,
        itemReviewed: { "@id": businessId },
      },
    })),
  };
}
