"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { usePortalData } from "@/components/providers/PortalDataContext";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { settings } = usePortalData();

  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      {settings.showAnnouncement && settings.announcement.trim() ? (
        <div className="bg-navy-950 text-white border-b border-saffron-500/70 px-4 py-2 text-center text-xs sm:text-sm font-medium">
          <span className="inline-block rounded bg-saffron-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy-950 mr-2">
            Notice
          </span>
          <span>{settings.announcement}</span>
        </div>
      ) : null}
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
