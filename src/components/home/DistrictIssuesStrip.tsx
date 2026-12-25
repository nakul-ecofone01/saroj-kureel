"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, AlertCircle, MapPin } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import type { PublicDistrictIssue } from "@/lib/portalData";

type FilterMode = "all" | "resolved" | "active";

const CATEGORY_HI: Record<string, string> = {
  Roads: "सड़क एवं नाली",
  "Drinking water": "पेयजल",
  Electricity: "विद्युत",
  Health: "स्वास्थ्य",
  Pension: "पेंशन एवं राशन",
  "Land records": "राजस्व व भूमि",
  Other: "अन्य जनसमस्या",
};

export function DistrictIssuesStrip({ issues }: { issues: PublicDistrictIssue[] }) {
  const { locale } = usePortal();
  const [filter, setFilter] = useState<FilterMode>("all");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "resolved") return issues.filter((i) => i.status === "resolved");
    if (filter === "active") return issues.filter((i) => i.status !== "resolved");
    return issues;
  }, [issues, filter]);

  const activeList = filtered.length > 0 ? filtered : issues;
  const safeIndex = activeList.length > 0 ? index % activeList.length : 0;
  const current = activeList[safeIndex];

  useEffect(() => {
    if (paused || activeList.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % activeList.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, activeList.length]);

  if (!current) return null;

  const resolvedCount = issues.filter((i) => i.status === "resolved").length;
  const activeCount = issues.length - resolvedCount;

  const statusMeta =
    current.status === "resolved"
      ? {
          icon: CheckCircle2,
          badgeClass: "border-emerald-700/30 bg-emerald-50 text-emerald-800",
          label: locale === "hi" ? "निस्तारित" : "Resolved",
        }
      : current.status === "in_progress"
        ? {
            icon: Clock3,
            badgeClass: "border-amber-700/30 bg-amber-50 text-amber-800",
            label: locale === "hi" ? "कार्यवाही प्रगति पर" : "In Progress",
          }
        : {
            icon: AlertCircle,
            badgeClass: "border-saffron-700/30 bg-saffron-50 text-saffron-700",
            label: locale === "hi" ? "जिला शिकायत दर्ज" : "Reported",
          };

  const StatusIcon = statusMeta.icon;
  const catLabel = locale === "hi" ? CATEGORY_HI[current.category] || current.category : current.category;

  return (
    <div
      className="w-full overflow-hidden border-t border-border-subtle bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Unified Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-navy-900 px-4 py-2.5 text-white sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-saffron-500" aria-hidden="true" />
          <span>
            {locale === "hi"
              ? "जनपद समस्या एवं निस्तारण पटल"
              : "District Issues & Resolution Tracker"}
          </span>
          <span className="hidden text-xs font-normal text-white/70 sm:inline">
            {paused
              ? locale === "hi"
                ? "(पढ़ने हेतु रुका)"
                : "(paused to read)"
              : locale === "hi"
                ? "(रोकने हेतु कर्सर रखें)"
                : "(hold to read)"}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs" role="tablist" aria-label="Filter district issues">
          {(
            [
              { id: "all", label: locale === "hi" ? `सभी (${issues.length})` : `All (${issues.length})` },
              { id: "resolved", label: locale === "hi" ? `निस्तारित (${resolvedCount})` : `Resolved (${resolvedCount})` },
              { id: "active", label: locale === "hi" ? `प्रगति पर (${activeCount})` : `Active (${activeCount})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setIndex(0);
                }}
                className={`rounded px-2.5 py-1 font-semibold transition-colors ${
                  active
                    ? "bg-saffron-500 text-navy-950"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Slide Content */}
      <div
        key={current.id}
        className="grid gap-3 px-4 py-4 sm:grid-cols-12 sm:items-center sm:px-8 lg:px-12 animate-fadeIn"
      >
        <div className="sm:col-span-8 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-bold ${statusMeta.badgeClass}`}
            >
              <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{statusMeta.label}</span>
            </span>
            <span className="font-mono text-xs font-bold text-navy-900 tabular-nums">
              {current.ticketNo}
            </span>
            <span className="inline-flex items-center gap-1 text-text-secondary font-medium">
              <MapPin className="h-3 w-3 text-saffron-700" aria-hidden="true" />
              <span>{current.village}</span>
            </span>
            <span className="text-text-secondary">• {catLabel}</span>
          </div>

          <h3 className="text-sm font-bold text-navy-900 sm:text-base leading-snug">
            {current.subject}
          </h3>

          {current.resolutionNote ? (
            <p className="text-xs text-text-secondary leading-relaxed sm:text-sm">
              <strong className="text-navy-900">
                {locale === "hi" ? "कार्यालय कार्यवाही: " : "Office Action: "}
              </strong>
              {current.resolutionNote}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-4 flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <span className="text-xs font-medium text-text-secondary tabular-nums">
            {safeIndex + 1} / {activeList.length} • {current.date}
          </span>
          <Link
            href="/connect?tab=grievance"
            className="inline-flex items-center rounded border border-navy-900/20 px-3 py-1.5 text-xs font-bold text-navy-900 hover:border-saffron-500 hover:bg-saffron-50 transition-colors"
          >
            {locale === "hi" ? "अपनी समस्या दर्ज करें" : "Report an Issue"}
          </Link>
        </div>
      </div>

      {/* Subtle Slide Indicator Strip */}
      <div className="grid grid-flow-col gap-0.5 bg-surface-muted px-4 pb-2.5 sm:px-8 lg:px-12" aria-hidden="true">
        {activeList.map((item, i) => (
          <div
            key={item.id}
            className={`h-1 rounded-full transition-colors ${
              i === safeIndex ? "bg-saffron-500" : "bg-border-subtle"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
