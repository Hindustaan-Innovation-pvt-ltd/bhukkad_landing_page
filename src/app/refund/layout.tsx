import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Cancellation & Refund Policy";
const description =
  "Review Bhukkadh's clear and transparent policies on order cancellations, payment refunds, processing timelines, and customer compensation.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/refund",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh refund policy", "cancellation policy", "refund timeline"],
});

const refundJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/refund",
  breadcrumbLabel: "Cancellation & Refund",
});

export default function RefundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(refundJsonLd) }}
      />
      {children}
    </>
  );
}
