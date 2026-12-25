"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Building2 } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { SITE_CONFIG } from "@/data/site";

export default function ContactPage() {
  const { locale } = usePortal();
  const { settings } = usePortalData();
  const candidateName = resolveSettingText(settings.mlaName, SITE_CONFIG.candidateName, locale);
  const constituency = resolveSettingText(settings.constituency, SITE_CONFIG.constituency, locale);
  const officeAddress = resolveSettingText(settings.officeAddress, SITE_CONFIG.contact.officeAddress, locale);
  const officeHours = resolveSettingText(settings.officeHours, SITE_CONFIG.contact.officeHours, locale);

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "सीधा संपर्क" : "Direct Contact"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {locale === "hi" ? "जनसंपर्क कार्यालय एवं संपर्क विवरण" : "Office Address & Contact Details"}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            {candidateName} — {constituency}
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="portal-card p-6 sm:p-8 border-t-4 border-t-saffron-500 space-y-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-saffron-700" />
              <h2 className="text-xl font-bold text-navy-900">
                {locale === "hi" ? "घाटमपुर जनसंपर्क कार्यालय" : "Ghatampur Constituency Office"}
              </h2>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              {officeAddress}
            </p>
            <div className="space-y-2.5 pt-2 text-sm">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-navy-900" />
                <a href={settings.phoneHref} className="font-semibold text-navy-900 tabular-nums hover:text-saffron-700">
                  {settings.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-navy-900" />
                <a href={`mailto:${settings.email}`} className="font-semibold text-navy-900 hover:text-saffron-700">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 text-navy-900" />
                <span className="text-text-secondary">{officeHours}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={settings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#166534] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/connect?tab=grievance"
                className="inline-flex items-center rounded-lg bg-saffron-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-900"
              >
                {locale === "hi" ? "ऑनलाइन शिकायत दर्ज करें" : "File Online Grievance"}
              </Link>
            </div>
          </div>

          <div className="portal-card p-6 sm:p-8 border-t-4 border-t-navy-900 space-y-4">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-navy-900" />
              <h2 className="text-xl font-bold text-navy-900">
                {locale === "hi" ? "लखनऊ विधानसभा संपर्क" : "Lucknow Vidhan Sabha Contact"}
              </h2>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              {SITE_CONFIG.contact.lucknowAddress[locale]}
            </p>
            <div className="rounded-xl bg-saffron-50 border border-saffron-100 p-4 text-xs text-text-secondary leading-relaxed">
              {locale === "hi"
                ? "जनसंपर्क एवं भेंट के लिए कृपया कार्यालय समय में फोन (+91 97938 85730) या WhatsApp पर संपर्क करें अथवा ऑनलाइन भेंट अनुरोध दर्ज करें।"
                : "For public outreach and meetings, please reach the office during visiting hours on +91 97938 85730 (Call/WhatsApp) or submit an online appointment request."}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
