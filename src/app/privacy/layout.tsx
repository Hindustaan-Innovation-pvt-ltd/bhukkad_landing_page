import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Privacy Policy";
const description =
  "Learn how Bhukkadh and Hindustaan Innovations Pvt. Ltd. protect, handle, and secure your personal data, transaction information, and location data.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/privacy",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh privacy policy", "data security", "user privacy"],
});

const privacyJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/privacy",
  breadcrumbLabel: "Privacy Policy",
});

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd) }}
      />
      {children}
    </>
  );
}
