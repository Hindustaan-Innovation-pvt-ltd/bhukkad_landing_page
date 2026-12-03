import { buildPageJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo";

const title = "Order Food Online - Fastest Doorstep Delivery";
const description =
  "Browse top restaurants, popular cuisines, and delicious meals near you. Order food online with lightning-fast delivery and secure checkout on Bhukkadh.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/order",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "order food online",
    "food delivery Raipur",
    "best restaurants",
    "pizza delivery",
    "fast food order",
    "Bhukkadh food",
  ],
});

const orderJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/order",
  breadcrumbLabel: "Order Food",
  extraNodes: [
    {
      "@type": "Service",
      name: "Bhukkadh Online Food Ordering & Doorstep Delivery",
      serviceType: "Food Delivery",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${SITE_URL}/download`,
        servicePhone: "+91-771-299-4005",
      },
    },
  ],
});

export default function OrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orderJsonLd) }}
      />
      {children}
    </>
  );
}
