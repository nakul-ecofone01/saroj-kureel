"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, Calendar, Users, CheckCircle2, AlertCircle, Loader2, Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { GHATAMPUR_BLOCKS, GRIEVANCE_CATEGORIES, SITE_CONFIG } from "@/data/site";

type TabType = "grievance" | "appointment" | "volunteer";

export function ConnectClient() {
  const { locale } = usePortal();
  const { settings } = usePortalData();
  const router = useRouter();
  const params = useSearchParams();
  const rawTab = params.get("tab");
  const tab: TabType =
    rawTab === "appointment" || rawTab === "volunteer" ? rawTab : "grievance";

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    ticketId: string;
    mode: string;
    whatsappUrl: string;
    mailtoUrl: string;
    emailSent?: boolean;
  } | null>(null);

  // Common fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [block, setBlock] = useState(GHATAMPUR_BLOCKS[0].id);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!turnstileSiteKey) return;
    const renderWidget = () => {
      const w = window as unknown as {
        turnstile?: {
          render: (el: HTMLElement, opts: Record<string, unknown>) => string;
          remove: (id: string) => void;
        };
      };
      if (!w.turnstile || !turnstileRef.current || turnstileWidgetId.current) return;
      turnstileWidgetId.current = w.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        theme: "light",
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };
    renderWidget();
    const timer = window.setInterval(renderWidget, 300);
    return () => {
      window.clearInterval(timer);
      const w = window as unknown as { turnstile?: { remove: (id: string) => void } };
      if (turnstileWidgetId.current && w.turnstile) {
        w.turnstile.remove(turnstileWidgetId.current);
        turnstileWidgetId.current = null;
      }
    };
  }, [turnstileSiteKey]);

  // Tab-specific fields
  const [villageWard, setVillageWard] = useState("");
  const [category, setCategory] = useState(GRIEVANCE_CATEGORIES[0].id);
  const [description, setDescription] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [purpose, setPurpose] = useState("");
  const [ageGroup, setAgeGroup] = useState<"18-25" | "26-35" | "36-50" | "50+">("26-35");
  const [interestArea, setInterestArea] = useState("public-outreach");

  const switchTab = (next: TabType) => {
    setErrorMsg(null);
    setSuccessInfo(null);
    router.replace(`/connect?tab=${next}`, { scroll: false });
  };

  const buildMessageLines = (ticketId: string) => {
    const blockLabel =
      GHATAMPUR_BLOCKS.find((b) => b.id === block)?.[locale] || block;
    const catLabel =
      GRIEVANCE_CATEGORIES.find((c) => c.id === category)?.[locale] || category;

    return tab === "grievance"
      ? [
          locale === "hi"
            ? "218 घाटमपुर विधायक कार्यालय — जनशिकायत विवरण"
            : "218 Ghatampur MLA Office — Grievance Submission",
          `Ticket ID: ${ticketId}`,
          `${locale === "hi" ? "नाम" : "Name"}: ${fullName}`,
          `${locale === "hi" ? "मोबाइल" : "Mobile"}: +91 ${phone}`,
          ...(email.trim() ? [`${locale === "hi" ? "ईमेल" : "Email"}: ${email.trim()}`] : []),
          `${locale === "hi" ? "क्षेत्र / ब्लॉक" : "Area / Block"}: ${blockLabel}`,
          ...(villageWard.trim()
            ? [`${locale === "hi" ? "ग्राम / वार्ड" : "Village / Ward"}: ${villageWard.trim()}`]
            : []),
          `${locale === "hi" ? "श्रेणी" : "Category"}: ${catLabel}`,
          `${locale === "hi" ? "समस्या विवरण" : "Details"}: ${description.trim()}`,
        ]
      : tab === "appointment"
        ? [
            locale === "hi"
              ? "218 घाटमपुर विधायक कार्यालय — भेंट अनुरोध"
              : "218 Ghatampur MLA Office — Appointment Request",
            `Ticket ID: ${ticketId}`,
            `${locale === "hi" ? "नाम" : "Name"}: ${fullName}`,
            `${locale === "hi" ? "मोबाइल" : "Mobile"}: +91 ${phone}`,
            ...(email.trim() ? [`${locale === "hi" ? "ईमेल" : "Email"}: ${email.trim()}`] : []),
            `${locale === "hi" ? "क्षेत्र" : "Area"}: ${blockLabel}`,
            `${locale === "hi" ? "अपेक्षित तिथि" : "Preferred Date"}: ${preferredDate}`,
            `${locale === "hi" ? "उद्देश्य" : "Purpose"}: ${purpose.trim()}`,
          ]
        : [
            locale === "hi"
              ? "218 घाटमपुर विधायक कार्यालय — स्वयंसेवक पंजीकरण"
              : "218 Ghatampur MLA Office — Volunteer Registration",
            `Ticket ID: ${ticketId}`,
            `${locale === "hi" ? "नाम" : "Name"}: ${fullName}`,
            `${locale === "hi" ? "मोबाइल" : "Mobile"}: +91 ${phone}`,
            ...(email.trim() ? [`${locale === "hi" ? "ईमेल" : "Email"}: ${email.trim()}`] : []),
            `${locale === "hi" ? "क्षेत्र" : "Area"}: ${blockLabel}`,
            `${locale === "hi" ? "आयु वर्ग" : "Age Group"}: ${ageGroup}`,
            `${locale === "hi" ? "सहभागिता" : "Interest"}: ${interestArea}`,
          ];
  };

  const buildChannels = (ticketId: string) => {
    const body = buildMessageLines(ticketId).join("\n");
    const subject = `[${ticketId}] ${
      tab === "grievance"
        ? locale === "hi"
          ? "जनशिकायत"
          : "Grievance"
        : tab === "appointment"
          ? locale === "hi"
            ? "भेंट अनुरोध"
            : "Appointment"
          : locale === "hi"
            ? "स्वयंसेवक"
            : "Volunteer"
    } — ${fullName}`;
    return {
      whatsappUrl: `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(body)}`,
      mailtoUrl: `mailto:${settings.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessInfo(null);
    setSubmitting(true);

    const endpoint = `/api/${tab}`;
    const payload =
      tab === "grievance"
        ? { fullName, phone, email, block, villageWard, category, description, consent, website, turnstileToken }
        : tab === "appointment"
          ? { fullName, phone, email, block, preferredDate, purpose, consent, website, turnstileToken }
          : { fullName, phone, email, block, ageGroup, interestArea, consent, website, turnstileToken };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        const firstFieldErr = data?.details
          ? (Object.values(data.details).flat()[0] as string | undefined)
          : undefined;
        setErrorMsg(
          firstFieldErr ||
            data?.message ||
            data?.error ||
            (locale === "hi"
              ? "कृपया सभी आवश्यक जानकारी सही से भरें।"
              : "Please review all required fields and try again.")
        );
      } else {
        const { whatsappUrl, mailtoUrl } = buildChannels(data.ticketId);
        setSuccessInfo({
          ticketId: data.ticketId,
          mode: data.mode,
          whatsappUrl,
          mailtoUrl,
          emailSent: Boolean(data.emailSent),
        });
        if (tab === "grievance") {
          window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        }
        setFullName("");
        setPhone("");
        setEmail("");
        setVillageWard("");
        setDescription("");
        setPurpose("");
        setPreferredDate("");
        setConsent(false);
        setTurnstileToken("");
        const w = window as unknown as { turnstile?: { reset: (id: string) => void } };
        if (turnstileWidgetId.current && w.turnstile) {
          w.turnstile.reset(turnstileWidgetId.current);
        }
      }
    } catch {
      setErrorMsg(
        locale === "hi"
          ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const tabs: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "grievance", label: locale === "hi" ? "जनसमस्या दर्ज करें" : "Submit Grievance", icon: FileText },
    { id: "appointment", label: locale === "hi" ? "भेंट का समय लें" : "Book Appointment", icon: Calendar },
    { id: "volunteer", label: locale === "hi" ? "कार्यकर्ता बनें" : "Join as Volunteer", icon: Users },
  ];

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20";

  return (
    <div className="bg-surface-muted min-h-[75vh]">
      <section className="bg-navy-900 text-white py-12 lg:py-14">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "नागरिक सेवा केंद्र • 218 घाटमपुर" : "Citizen Desk • 218 Ghatampur"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {locale === "hi" ? "जनसंवाद एवं सहायता पोर्टल" : "Citizen Connect & Support Desk"}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "अपनी जनसमस्या, कार्यालय भेंट अनुरोध या जनसेवा सहभागिता सीधे विधायक कार्यालय तक पहुँचाएं।"
              : "Submit grievances, schedule an office visit, or register as a volunteer directly."}
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            {/* Tabs */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="tablist">
              {tabs.map((t) => {
                const active = tab === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchTab(t.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                      active
                        ? "bg-navy-900 text-white shadow-sm"
                        : "border border-border-subtle bg-white text-navy-900 hover:border-saffron-500"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-saffron-500" : "text-saffron-700"}`} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="portal-card mt-6 p-6 sm:p-8">
              {successInfo && (
                <div
                  className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div className="space-y-2.5">
                      <h2 className="font-bold">
                        {locale === "hi"
                          ? "आपका आवेदन कार्यालय पंजिका में सफलतापूर्वक दर्ज हुआ"
                          : "Your request has been recorded in the office register"}
                      </h2>
                      <p className="text-sm">
                        {locale === "hi" ? "संदर्भ संख्या (Ticket ID):" : "Reference Ticket ID:"}{" "}
                        <strong className="rounded bg-white px-2 py-0.5 font-mono text-navy-900 border border-emerald-200 tabular-nums">
                          {successInfo.ticketId}
                        </strong>
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={successInfo.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#16803C] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity sm:text-sm"
                        >
                          <span>
                            {locale === "hi"
                              ? `WhatsApp पर भेजें (${settings.phoneDisplay})`
                              : `Send on WhatsApp (${settings.phoneDisplay})`}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={successInfo.mailtoUrl}
                          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-saffron-700 transition-colors sm:text-sm"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {locale === "hi"
                              ? `ईमेल से भेजें (${settings.email})`
                              : `Send via Email (${settings.email})`}
                          </span>
                        </a>
                      </div>
                      {successInfo.emailSent ? (
                        <p className="text-xs text-emerald-800">
                          {locale === "hi"
                            ? "ईमेल सूचना कार्यालय को भेज दी गई है।"
                            : "Automatic email notification has also been dispatched to the office."}
                        </p>
                      ) : null}
                      {successInfo.mode === "demo" && (
                        <p className="text-xs text-emerald-800">
                          {locale === "hi"
                            ? "नोट: अभी डेटाबेस सेवा जोड़ी जानी शेष है (डेमो सत्यापन मोड)।"
                            : "Note: Running in validated demo mode without database connection."}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

          {errorMsg && (
            <div
              className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Hidden anti-spam honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website-field">Website</label>
              <input
                id="website-field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-navy-900">
                  {locale === "hi" ? "पूरा नाम *" : "Full Name *"}
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                  placeholder={locale === "hi" ? "अपना पूरा नाम लिखें" : "Enter your full name"}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-navy-900">
                  {locale === "hi" ? "मोबाइल नंबर (10 अंक) *" : "Mobile Number (10 digits) *"}
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className={inputClass}
                  placeholder="98XXXXXXXX"
                />
              </div>
            </div>

            <div>
              <label htmlFor="citizenEmail" className="block text-sm font-semibold text-navy-900">
                {locale === "hi" ? "ईमेल पता (वैकल्पिक — रसीद हेतु)" : "Email Address (optional — for confirmation)"}
              </label>
              <input
                id="citizenEmail"
                type="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="name@example.com"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="block" className="block text-sm font-semibold text-navy-900">
                  {locale === "hi" ? "क्षेत्र / ब्लॉक *" : "Area / Block *"}
                </label>
                <select
                  id="block"
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className={inputClass}
                >
                  {GHATAMPUR_BLOCKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b[locale]}
                    </option>
                  ))}
                </select>
              </div>

              {tab === "grievance" && (
                <div>
                  <label htmlFor="category" className="block text-sm font-semibold text-navy-900">
                    {locale === "hi" ? "समस्या की श्रेणी *" : "Issue Category *"}
                  </label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                  >
                    {GRIEVANCE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {tab === "appointment" && (
                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-semibold text-navy-900">
                    {locale === "hi" ? "संभावित भेंट तिथि *" : "Preferred Date *"}
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
              )}

              {tab === "volunteer" && (
                <div>
                  <label htmlFor="ageGroup" className="block text-sm font-semibold text-navy-900">
                    {locale === "hi" ? "आयु वर्ग *" : "Age Group *"}
                  </label>
                  <select
                    id="ageGroup"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value as typeof ageGroup)}
                    className={inputClass}
                  >
                    <option value="18-25">18–25</option>
                    <option value="26-35">26–35</option>
                    <option value="36-50">36–50</option>
                    <option value="50+">50+</option>
                  </select>
                </div>
              )}
            </div>

            {tab === "grievance" && (
              <>
                <div>
                  <label htmlFor="villageWard" className="block text-sm font-semibold text-navy-900">
                    {locale === "hi" ? "ग्राम पंचायत / वार्ड / मोहल्ला" : "Village / Ward / Locality"}
                  </label>
                  <input
                    id="villageWard"
                    type="text"
                    maxLength={120}
                    value={villageWard}
                    onChange={(e) => setVillageWard(e.target.value)}
                    className={inputClass}
                    placeholder={locale === "hi" ? "उदाहरण: वार्ड 5, घाटमपुर" : "e.g., Ward 5, Ghatampur"}
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-navy-900">
                    {locale === "hi" ? "समस्या का विवरण *" : "Issue Description *"}
                  </label>
                  <textarea
                    id="description"
                    required
                    rows={5}
                    maxLength={2000}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={inputClass}
                    placeholder={
                      locale === "hi"
                        ? "कृपया समस्या, स्थान और आवश्यक सहायता का स्पष्ट विवरण लिखें..."
                        : "Please describe the issue, exact location, and assistance requested..."
                    }
                  />
                </div>
              </>
            )}

            {tab === "appointment" && (
              <div>
                <label htmlFor="purpose" className="block text-sm font-semibold text-navy-900">
                  {locale === "hi" ? "भेंट का उद्देश्य *" : "Purpose of Visit *"}
                </label>
                <textarea
                  id="purpose"
                  required
                  rows={4}
                  maxLength={800}
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className={inputClass}
                  placeholder={
                    locale === "hi"
                      ? "भेंट का संक्षिप्त विषय लिखें..."
                      : "Briefly describe the topic for the meeting..."
                  }
                />
              </div>
            )}

            {tab === "volunteer" && (
              <div>
                <label htmlFor="interestArea" className="block text-sm font-semibold text-navy-900">
                  {locale === "hi" ? "सहभागिता का क्षेत्र" : "Area of Interest"}
                </label>
                <select
                  id="interestArea"
                  value={interestArea}
                  onChange={(e) => setInterestArea(e.target.value)}
                  className={inputClass}
                >
                  <option value="public-outreach">{locale === "hi" ? "जनसंपर्क एवं क्षेत्र भ्रमण" : "Public Outreach"}</option>
                  <option value="youth-wing">{locale === "hi" ? "युवा एवं छात्र संवाद" : "Youth Engagement"}</option>
                  <option value="women-wing">{locale === "hi" ? "महिला सशक्तिकरण" : "Women Empowerment"}</option>
                  <option value="digital-media">{locale === "hi" ? "डिजिटल एवं सोशल मीडिया" : "Digital & Social Media"}</option>
                  <option value="booth-coordination">{locale === "hi" ? "बूथ एवं ग्राम समन्वय" : "Village & Booth Coordination"}</option>
                </select>
              </div>
            )}

            {/* DPDP Act 2023 Explicit Consent Checkbox */}
            <label className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-muted p-4 text-xs text-text-secondary cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-navy-900"
                required
              />
              <span>
                {locale === "hi"
                  ? "मैं अपनी व्यक्तिगत जानकारी (नाम, मोबाइल नंबर, क्षेत्र) केवल जनसमस्या निवारण / भेंट समन्वय हेतु विधायक कार्यालय द्वारा उपयोग करने की सहमति देता/देती हूँ। "
                  : "I consent to the MLA office using my submitted contact details strictly for grievance redressal or appointment coordination. "}
                <Link href="/privacy" className="font-semibold text-saffron-700 underline">
                  {locale === "hi" ? "गोपनीयता नीति पढ़ें" : "Read Privacy Policy"}
                </Link>
              </span>
            </label>

            {turnstileSiteKey && (
              <>
                <Script
                  src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                  strategy="lazyOnload"
                />
                <div ref={turnstileRef} className="min-h-[65px]" />
              </>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-saffron-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-navy-900 disabled:opacity-60 transition-colors sm:w-auto"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {submitting
                  ? locale === "hi"
                    ? "भेजा जा रहा है..."
                    : "Submitting..."
                  : tab === "grievance"
                    ? locale === "hi"
                      ? "शिकायत दर्ज करें व WhatsApp पर भेजें"
                      : "Record Grievance & Open WhatsApp"
                    : locale === "hi"
                      ? "आवेदन जमा करें"
                      : "Submit Request"}
              </span>
            </button>
          </form>
            </div>
          </div>

          {/* Direct Support & Helpline Column */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-border-subtle border-t-4 border-t-navy-900 bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-navy-900">
                {locale === "hi"
                  ? "सहायता एवं सीधा कार्यालय संपर्क"
                  : "Direct Support & Office Helpline"}
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed sm:text-sm">
                {locale === "hi"
                  ? "ऑनलाइन शिकायत जमा करने पर विवरण स्वतः कार्यालय पंजिका में दर्ज होता है तथा WhatsApp पर भेजने हेतु तुरंत तैयार रहता है।"
                  : "Submitted grievances are saved directly in the constituency office register and prepared with full details for official WhatsApp follow-up."}
              </p>

              <div className="space-y-3 border-t border-border-subtle pt-4 text-sm">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <a href={settings.phoneHref} className="font-bold text-navy-900 tabular-nums hover:text-saffron-700">
                    {settings.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <a href={`mailto:${settings.email}`} className="font-semibold text-navy-900 hover:text-saffron-700">
                    {settings.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <span className="text-text-secondary">
                    {resolveSettingText(settings.officeAddress, SITE_CONFIG.contact.officeAddress, locale)}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <span className="text-text-secondary">
                    {resolveSettingText(settings.officeHours, SITE_CONFIG.contact.officeHours, locale)}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={settings.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16803C] px-4 py-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity"
                >
                  <span>
                    {locale === "hi" ? "WhatsApp सहायता डेस्क खोलें" : "Chat on Office WhatsApp"}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
