import type { Metadata } from "next";
import { Suspense } from "react";
import { DownloadPortal } from "@/components/DownloadPortal";

export const metadata: Metadata = {
  title: "Download your kit",
  description: "Download your TradeQuote kit after checkout.",
  robots: { index: false, follow: false },
};

export default function DownloadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
            Loading your download…
          </div>
        }
      >
        <DownloadPortal />
      </Suspense>
    </div>
  );
}
