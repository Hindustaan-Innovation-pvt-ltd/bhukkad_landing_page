import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Contact Us - Customer Care & Partner Support";
const description =
  "Have questions about your order, restaurant onboarding, or payments? Contact the Bhukkadh team via email, phone, or live enquiry form.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/contact",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: [
    "contact Bhukkadh",
    "customer care number",
    "Bhukkadh helpdesk",
    "support email",
  ],
});

const contactJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/contact",
  breadcrumbLabel: "Contact Us",
  pageType: "ContactPage",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
