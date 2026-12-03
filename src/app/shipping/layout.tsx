import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Shipping & Delivery Policy";
const description =
  "Understand Bhukkadh's delivery timelines, delivery charges, service areas, live GPS tracking, and contactless delivery processes.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/shipping",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh delivery policy", "shipping charges", "delivery timeline"],
});

const shippingJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/shipping",
  breadcrumbLabel: "Shipping & Delivery",
});

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingJsonLd) }}
      />
      {children}
    </>
  );
}
