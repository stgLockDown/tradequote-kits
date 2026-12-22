import { products, type TradeSlug } from "@/config/products";

export function KitUpsell({ trade }: { trade?: TradeSlug }) {
  const kit = trade ? products[trade] : null;
  const bundle = products["all-6-bundle"];

  return (
    <section className="no-print grid gap-4 md:grid-cols-2">
      {kit ? (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Single-trade kit</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">{kit.name}</h3>
          <p className="mt-2 text-3xl font-bold text-slate-900">${kit.priceUsd}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{kit.blurb}</p>
          <a
            href={kit.paymentUrl}
            className="mt-5 inline-flex rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Buy {kit.shortName} kit — ${kit.priceUsd}
          </a>
        </article>
      ) : null}
      <article className="rounded-2xl border border-amber-300 bg-amber-50 p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Best value</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-900">{bundle.name}</h3>
        <p className="mt-2 text-3xl font-bold text-slate-900">${bundle.priceUsd}</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{bundle.blurb}</p>
        <a
          href={bundle.paymentUrl}
          className="mt-5 inline-flex rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Buy all 6 kits — ${bundle.priceUsd}
        </a>
      </article>
    </section>
  );
}
