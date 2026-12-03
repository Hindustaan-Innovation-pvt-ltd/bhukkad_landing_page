import { buildPageJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo";

const title = "Download Bhukkadh Apps - Customer, Partner & Master";
const description =
  "Download official Bhukkadh apps for Android and iOS. Dedicated mobile applications built for food lovers, restaurant owners, and delivery fleet.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/download",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "download Bhukkadh app",
    "food delivery app apk",
    "Bhukkadh partner app",
    "Bhukkadh master app",
  ],
});

const appsJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/download",
  breadcrumbLabel: "Download Apps",
  extraNodes: [
    {
      "@type": "MobileApplication",
      name: "Bhukkadh Food Delivery",
      operatingSystem: "Android, iOS",
      applicationCategory: "FoodAndDrinkApplication",
      installUrl: "https://play.google.com/store/apps/details?id=com.bhukkhad",
      downloadUrl: "https://apps.apple.com/us/app/bhukkadh/id6803089673",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "MobileApplication",
      name: "Bhukkadh Partner",
      operatingSystem: "Android",
      applicationCategory: "BusinessApplication",
      installUrl: "https://play.google.com/store/apps/details?id=com.bhukkadh.restaurant",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "MobileApplication",
      name: "Bhukkadh Master",
      operatingSystem: "Android",
      applicationCategory: "NavigationApplication",
      installUrl: "https://play.google.com/store/apps/details?id=com.bhukkadh.rider",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
  ],
});

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsJsonLd) }}
      />
      {children}
    </>
  );
}
