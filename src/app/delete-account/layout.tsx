import { createPageMetadata } from "@/lib/seo";

const title = "Delete Account & Personal Data";
const description =
  "Submit an account deletion request for your Bhukkadh customer, restaurant, or master profile and associated personal data.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/delete-account",
  ogImageAlt: `${title} - Bhukkadh`,
  robots: { index: false, follow: true },
});

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
