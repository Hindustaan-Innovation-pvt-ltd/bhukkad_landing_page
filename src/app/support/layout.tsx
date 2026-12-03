import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Support Center & Helpdesk";
const description =
  "Get quick assistance with order tracking, refunds, partner support, or general queries at the official Bhukkadh Support Center.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/support",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh support", "order help", "refund help", "helpdesk"],
});

const supportJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/support",
  breadcrumbLabel: "Support",
});

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(supportJsonLd) }}
      />
      {children}
    </>
  );
}
