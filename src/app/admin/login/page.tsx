import React from "react";
import { LoginCard } from "@/components/admin/LoginCard";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  const showDemoHint =
    process.env.NODE_ENV !== "production" || process.env.SHOW_ADMIN_DEMO_HINT === "true";
  const demoEmail = process.env.ADMIN_EMAIL || "admin@sarojkreel.com";

  return <LoginCard showDemoHint={showDemoHint} demoEmail={demoEmail} />;
}
