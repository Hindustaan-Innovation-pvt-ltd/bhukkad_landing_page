import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "About Us - Empowering Food Communities Across India";
const description =
  "Learn about Bhukkadh by Hindustaan Innovations Pvt. Ltd. Connecting food lovers, local restaurants, and delivery fleets through cutting-edge technology.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/about",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "about Bhukkadh",
    "Hindustaan Innovations",
    "food delivery company",
    "our mission",
  ],
});

const aboutJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/about",
  breadcrumbLabel: "About Us",
  pageType: "AboutPage",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
