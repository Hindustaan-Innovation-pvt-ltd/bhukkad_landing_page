import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bhukkadh.com";

export const DEFAULT_OG_IMAGE = {
  url: "/images/bhukkadh.png",
  width: 1000,
  height: 1000,
  alt: "Bhukkadh Food Delivery",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImageAlt?: string;
  robots?: Metadata["robots"];
}

/**
 * Build consistent Next.js page metadata with canonical URL, Open Graph, and Twitter tags.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImageAlt,
  robots,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${normalizedPath}`;
  const ogTitle = `${title} | Bhukkadh`;

  return {
    title,
    description,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: fullUrl,
      siteName: "Bhukkadh",
      images: [
        {
          ...DEFAULT_OG_IMAGE,
          alt: ogImageAlt || ogTitle,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
  };
}

interface PageJsonLdOptions {
  name: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  extraNodes?: Record<string, unknown>[];
}

/**
 * Build schema.org JSON-LD graph containing WebPage and BreadcrumbList for AEO/SEO.
 */
export function buildPageJsonLd({
  name,
  description,
  path,
  breadcrumbLabel,
  pageType = "WebPage",
  extraNodes = [],
}: PageJsonLdOptions) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const pageUrl = `${SITE_URL}${normalizedPath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
      ...extraNodes,
    ],
  };
}
