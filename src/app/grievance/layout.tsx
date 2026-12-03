import { buildPageJsonLd, createPageMetadata } from "@/lib/seo";

const title = "Grievance Redressal Mechanism";
const description =
  "Official grievance redressal process and designated Grievance Officer contact details for Bhukkadh in compliance with applicable laws.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/grievance",
  ogImageAlt: `${title} - Bhukkadh`,
  keywords: ["Bhukkadh grievance", "grievance officer", "consumer rights"],
});

const grievanceJsonLd = buildPageJsonLd({
  name: `${title} | Bhukkadh`,
  description,
  path: "/grievance",
  breadcrumbLabel: "Grievance Redressal",
});

export default function GrievanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(grievanceJsonLd) }}
      />
      {children}
    </>
  );
}
