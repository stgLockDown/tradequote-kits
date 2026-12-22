import { CUTIT_URL } from "@/config/products";

export function CutItCta({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`no-print rounded-2xl border border-emerald-200 bg-emerald-50 ${
        compact ? "p-5" : "p-6 md:p-8"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
        CutIt Pro Partner
      </p>
      <h2 className={`mt-2 font-semibold text-slate-900 ${compact ? "text-xl" : "text-2xl md:text-3xl"}`}>
        Want booked local jobs without paying 20–30% marketplace fees?
      </h2>
      <p className="mt-3 max-w-3xl text-slate-700">
        Join CutIt — platform fees start at 12% and drop as low as 4% as you grow.
      </p>
      <a
        href={CUTIT_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex rounded-md bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Join CutIt Pro
      </a>
    </aside>
  );
}
