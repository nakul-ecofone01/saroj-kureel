import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Inter } from "next/font/google";
import "./globals.css";
import { PortalProviders } from "@/components/providers/PortalProviders";
import { PortalDataProvider } from "@/components/providers/PortalDataContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { SITE_CONFIG } from "@/data/site";
import { getPublicPortalData } from "@/lib/portalData";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "श्रीमती सरोज कुरील | विधायक 218 घाटमपुर (कानपुर नगर) — अपना दल (एस)",
    template: "%s | श्रीमती सरोज कुरील — विधायक 218 घाटमपुर",
  },
  description:
    "218 घाटमपुर (अनुसूचित जाति), कानपुर नगर की माननीय विधायक श्रीमती सरोज कुरील (अपना दल - एस) का आधिकारिक पोर्टल। जनसमस्या दर्ज करें, भेंट का समय लें, विधानसभा एवं क्षेत्रीय अपडेट देखें।",
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: "en_IN",
    title: "श्रीमती सरोज कुरील | विधायक 218 घाटमपुर, कानपुर नगर",
    description:
      "अपना दल (एस) विधायक श्रीमती सरोज कुरील का आधिकारिक जनसंपर्क एवं जनसेवा पोर्टल।",
    images: [{ url: "/images/brand/og-share.jpg", width: 1200, height: 630, alt: "Smt. Saroj Kureel, MLA 218 Ghatampur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "श्रीमती सरोज कुरील | विधायक 218 घाटमपुर",
    images: ["/images/brand/og-share.jpg"],
  },
  manifest: "/manifest.json",
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const portalData = await getPublicPortalData();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Smt. Saroj Kureel",
    alternateName: "श्रीमती सरोज कुरील",
    jobTitle: "Member of Legislative Assembly (MLA), 218 Ghatampur (SC), Uttar Pradesh",
    memberOf: {
      "@type": "PoliticalParty",
      name: "Apna Dal (S)",
    },
    workLocation: {
      "@type": "Place",
      name: "Ghatampur, Kanpur Nagar, Uttar Pradesh, India",
    },
    image: `${SITE_CONFIG.domain}/images/brand/og-share.jpg`,
    url: SITE_CONFIG.domain,
  };

  return (
    <html lang="hi" className={`${notoDevanagari.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PortalProviders>
          <PortalDataProvider initialData={portalData}>
            <SiteChrome>{children}</SiteChrome>
          </PortalDataProvider>
        </PortalProviders>
      </body>
    </html>
  );
}
