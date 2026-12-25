import React from "react";
import { SessionGate } from "@/components/admin/SessionGate";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGate>
      <AdminShell>{children}</AdminShell>
    </SessionGate>
  );
}
