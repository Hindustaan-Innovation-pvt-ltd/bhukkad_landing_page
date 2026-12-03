import { createPageMetadata } from "@/lib/seo";

const title = "Track Support Ticket";
const description =
  "Track the live status, review progress, and agent responses for your Bhukkadh support ticket.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/support/track",
  ogImageAlt: `${title} - Bhukkadh`,
  robots: { index: false, follow: true },
});

export default function TrackSupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
