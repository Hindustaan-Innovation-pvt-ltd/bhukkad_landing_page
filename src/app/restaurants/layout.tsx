import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Restaurant Onboarding & Merchant Registration";
const description =
  "Join thousands of restaurants scaling their business on Bhukkadh. Simple onboarding, 0% commission for 30 days, and guaranteed on-time weekly payouts.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/restaurants",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "restaurant registration",
    "merchant onboarding",
    "Bhukkadh merchant",
    "food business growth",
  ],
});

const restaurantsJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/restaurants",
  breadcrumbLabel: "Restaurants",
});

export default function RestaurantsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantsJsonLd) }}
      />
      {children}
    </>
  );
}
