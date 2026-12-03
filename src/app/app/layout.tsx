import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Get the Bhukkadh Mobile App";
const description =
  "Experience lightning-fast food ordering, live GPS tracking, and exclusive discounts right on your smartphone with the official Bhukkadh app.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/app",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh mobile app", "food ordering app", "order food smartphone"],
});

const appJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/app",
  breadcrumbLabel: "Mobile App",
});

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      {children}
    </>
  );
}
