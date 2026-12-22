"use client";

import { useSearchParams } from "next/navigation";
import { CUTIT_URL, isKitSlug, kitDownloadPath, products } from "@/config/products";

export function DownloadPortal() {
  const searchParams = useSearchParams();
  const kitParam = searchParams.get("kit");
  const product = isKitSlug(kitParam) ? products[kitParam] : null;

  if (!product) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Download your TradeQuote kit</h1>
        <p className="mt-3 text-slate-600">
          Open this page from your checkout confirmation so we can match the kit you purchased.
          Use a link like <code className="rounded bg-slate-100 px-1">/download/?kit=pressure-washing</code>.
        </p>
        <ul className="mt-5 grid gap-2 text-sm">
          {Object.values(products).map((item) => (
            <li key={item.slug}>
              <a className="font-medium text-emerald-700 hover:underline" href={`?kit=${item.slug}`}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const downloadHref = kitDownloadPath(product.zipFile);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Payment received</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Thank you — your kit is ready</h1>
        <p className="mt-3 text-slate-600">
          {product.name} is ready to download. Save the ZIP, unzip it, and start with the Excel calculator.
        </p>
        <a
          href={downloadHref}
          className="mt-6 inline-flex rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Download {product.zipFile}
        </a>
        <p className="mt-3 text-xs text-slate-500">Direct file: {downloadHref}</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Quick start</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
          <li>Unzip the kit and open the quote & profit calculator spreadsheet.</li>
          <li>Fill the blue input cells with the job quantities, your rates, labor, and target margin.</li>
          <li>Copy the final numbers into the quote / invoice template and send it the same day.</li>
          <li>Use the follow-up scripts at 48 hours and 7 days if the customer has not booked.</li>
        </ol>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="text-xl font-semibold text-slate-900">Next: get booked local jobs</h2>
        <p className="mt-2 text-slate-700">
          CutIt helps cleaning and trade pros organize jobs and customers. Platform fees start at 12% and drop as low as 4% as you grow.
        </p>
        <a
          href={CUTIT_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          Start CutIt pro onboarding
        </a>
      </div>
    </div>
  );
}
