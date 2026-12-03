import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatBot from "@/components/layout/ChatBot";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bhukkadh.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bhukkadh: Online Food Delivery & Restaurant Ordering App",
    template: "%s | Bhukkadh",
  },
  description:
    "Order fresh, hot, and hygienic food online from top local restaurants with Bhukkadh. Enjoy superfast doorstep delivery, real-time live order tracking, and exclusive discounts.",
  keywords: [
    "food delivery",
    "order food online",
    "Bhukkadh",
    "restaurants near me",
    "fast delivery",
    "food delivery app",
    "food delivery Raipur",
    "Hindustaan Innovations",
    "delivery partner",
    "restaurant partner",
  ],
  authors: [{ name: "Hindustaan Innovations Pvt. Ltd." }],
  creator: "Hindustaan Innovations Pvt. Ltd.",
  publisher: "Hindustaan Innovations Pvt. Ltd.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bhukkadh: Online Food Delivery & Restaurant Ordering App",
    description:
      "Order fresh, hot, and hygienic food online from top local restaurants with Bhukkadh. Enjoy superfast doorstep delivery, real-time live order tracking, and exclusive discounts.",
    url: siteUrl,
    siteName: "Bhukkadh",
    images: [
      {
        url: "/images/bhukkadh.png",
        width: 1000,
        height: 1000,
        alt: "Bhukkadh Food Delivery",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhukkadh: Online Food Delivery & Restaurant Ordering App",
    description:
      "Order fresh, hot, and hygienic food online from top local restaurants with Bhukkadh. Enjoy superfast doorstep delivery, real-time live order tracking, and exclusive discounts.",
    images: ["/images/bhukkadh.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/bhukkadh_background_removed.png" },
      { url: "/favicon.ico" },
    ],
    apple: "/images/bhukkadh_background_removed.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Bhukkadh",
      alternateName: "Bhukkadh Food Delivery",
      legalName: "Hindustaan Innovations Private Limited",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/bhukkadh.png`,
        width: 1000,
        height: 1000,
      },
      description:
        "Bhukkadh is an on-demand food delivery platform operated by Hindustaan Innovations Private Limited, connecting food lovers, restaurants, and delivery masters across India.",
      email: "support@hindustaan.in",
      telephone: "+91-771-299-4005",
      address: {
        "@type": "PostalAddress",
        streetAddress: "B-41, Sector-8A, Kamal-Vihar",
        addressLocality: "Raipur",
        addressRegion: "Chhattisgarh",
        postalCode: "492001",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Hindustaan Innovations Private Limited",
        url: "https://hindustaan.in/",
      },
      knowsAbout: [
        "Online Food Delivery",
        "Restaurant Discovery",
        "Live Order Tracking",
        "Restaurant Partner Onboarding",
        "Delivery Partner Fleet",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91-771-299-4005",
        email: "support@hindustaan.in",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        "https://bhukkadh.hindustaan.in",
        "https://www.instagram.com/bhukkadh.in/",
        "https://www.facebook.com/people/Bhukkadh/61594934807921/",
        "https://x.com/Hindustaan_in",
        "https://www.linkedin.com/company/bhukkadh/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Bhukkadh",
      description:
        "Official digital front door for Bhukkadh food delivery, restaurant onboarding, and delivery partner recruitment.",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "MobileApplication",
      "@id": `${siteUrl}/#app`,
      name: "Bhukkadh Food Delivery",
      operatingSystem: "Android, iOS",
      applicationCategory: "FoodAndDrinkApplication",
      installUrl: "https://play.google.com/store/apps/details?id=com.bhukkhad",
      downloadUrl: "https://apps.apple.com/us/app/bhukkadh/id6803089673",
      publisher: { "@id": `${siteUrl}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F4F4F5] dark:bg-[#090d16] text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          <Navbar />
          {children}
          <Footer />
          <ChatBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
