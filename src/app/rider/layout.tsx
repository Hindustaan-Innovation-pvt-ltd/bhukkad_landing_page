import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Become a Delivery Partner - Earn on Your Schedule";
const description =
  "Join the Bhukkadh delivery fleet. Deliver food with flexible working hours, weekly payouts, referral bonuses, and attractive incentives on every order.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/rider",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "delivery partner job",
    "rider registration",
    "earn money delivery",
    "part time delivery job",
    "Bhukkadh master",
  ],
});

const riderJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/rider",
  breadcrumbLabel: "Ride With Us",
});

export default function RiderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(riderJsonLd) }}
      />
      {children}
    </>
  );
}
