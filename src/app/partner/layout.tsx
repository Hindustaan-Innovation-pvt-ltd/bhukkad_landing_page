import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Partner With Bhukkadh - Grow Your Restaurant Revenue";
const description =
  "List your restaurant on Bhukkadh with 0% commission for the first 30 days. Reach thousands of hungry customers and boost your daily orders with weekly payouts.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/partner",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "restaurant partner",
    "list restaurant online",
    "grow restaurant sales",
    "food delivery partner",
    "Bhukkadh partner onboarding",
  ],
});

const partnerJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/partner",
  breadcrumbLabel: "Partner With Us",
});

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerJsonLd) }}
      />
      {children}
    </>
  );
}
