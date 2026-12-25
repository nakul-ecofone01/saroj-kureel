"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminJson, setStoredToken } from "@/lib/adminApiClient";
import { useAdminLang } from "./LangProvider";

export function SessionGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t } = useAdminLang();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    adminJson<{ admin: { id: string; email: string; name: string } }>("/api/auth/me")
      .then(() => {
        if (active) setChecked(true);
      })
      .catch(() => {
        setStoredToken(null);
        if (active) router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  if (!checked) {
    return (
      <div className="karyalaya-admin">
        <div className="login-wrap">
          <div className="card" style={{ minWidth: 280, textAlign: "center" }}>
            <div className="eyebrow">{t.brand.title}</div>
            <p style={{ margin: "8px 0 0", fontSize: "0.92rem" }}>{t.common.loading}</p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
