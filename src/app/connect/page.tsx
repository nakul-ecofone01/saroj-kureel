import { Suspense } from "react";
import { ConnectClient } from "@/components/forms/ConnectClient";

export default function ConnectPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-text-secondary">
          Loading citizen desk...
        </div>
      }
    >
      <ConnectClient />
    </Suspense>
  );
}
