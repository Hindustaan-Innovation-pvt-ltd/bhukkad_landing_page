import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Careers - Help Us Build the Future of Food Delivery";
const description =
  "Join our passionate team at Bhukkadh. Explore exciting job openings in engineering, operations, marketing, and product development.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/careers",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh careers", "jobs at Bhukkadh", "food tech jobs", "hiring"],
});

const careersJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/careers",
  breadcrumbLabel: "Careers",
});

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersJsonLd) }}
      />
      {children}
    </>
  );
}
