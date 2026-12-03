import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Terms of Service";
const description =
  "Read the official Terms of Service governing your access and usage of the Bhukkadh food delivery platform and ecosystem applications.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/terms",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh terms", "terms of service", "user agreement"],
});

const termsJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/terms",
  breadcrumbLabel: "Terms of Service",
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsJsonLd) }}
      />
      {children}
    </>
  );
}
