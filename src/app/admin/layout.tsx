import type { Metadata } from "next";
import { Libre_Baskerville, Public_Sans } from "next/font/google";
import "./admin.css";
import { LangProvider } from "@/components/admin/LangProvider";
import { getPublicPortalData } from "@/lib/portalData";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karyalaya — Constituency Office Panel",
  description: "Administrative register for 218 Ghatampur (SC) MLA Office — Smt. Saroj Kureel.",
  robots: { index: false, follow: false },
};

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const portal = await getPublicPortalData();
  const initialLang = portal.settings.defaultLanguage === "hi" ? "hi" : "en";

  return (
    <div className={`${libreBaskerville.variable} ${publicSans.variable}`}>
      <LangProvider initialLang={initialLang}>{children}</LangProvider>
    </div>
  );
}
