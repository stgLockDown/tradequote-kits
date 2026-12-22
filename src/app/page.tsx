import Link from "next/link";
import { CutItCta } from "@/components/CutItCta";
import { products, tradeProducts } from "@/config/products";
import { guides } from "@/lib/guides";

export default function HomePage() {
  const bundle = products["all-6-bundle"];

  return (
    <div>
      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              TradeQuote Kits
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Price every job profitably in 60 seconds
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Free in-browser calculators for six trades, plus one-time quote kits with Excel profit math, printable invoices, and follow-up scripts. No $19–$49/mo subscription required.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/pressure-washing-calculator"
                className="rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Open a free calculator
              </Link>
              <a
                href="#kits"
                className="rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-amber-300"
              >
                See $15 kits & $29 bundle
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">What you get</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
              <li>Live quote, tax, deposit, and profit-per-hour math</li>
              <li>Good / Better / Best package prices</li>
              <li>Printable customer quote from the browser</li>
              <li>Paid kits with spreadsheets and scripts you keep forever</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="calculators" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-slate-900">Six free pricing calculators</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Each calculator uses 2026 starter rates, condition multipliers, add-ons, and a profit dashboard. Adjust the numbers to your market.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tradeProducts.map((product) => (
            <Link
              key={product.slug}
              href={product.calculatorPath ?? "/"}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-400"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Free tool</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{product.shortName}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{product.blurb}</p>
              <p className="mt-4 text-sm font-semibold text-emerald-700">Open calculator →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="kits" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl font-bold text-slate-900">$15 kits vs. $19–$49/mo quoting software</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Subscription quoting tools often cost $19–$49 every month. TradeQuote Kits are a one-time download: calculators, invoices, cheat sheets, and follow-up scripts you own.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-3 pr-4">Option</th>
                  <th className="py-3 pr-4">Price</th>
                  <th className="py-3">What you keep</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-900">Free calculators</td>
                  <td className="py-3 pr-4">$0</td>
                  <td className="py-3">Live browser quotes and printable previews</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-900">Single-trade kit</td>
                  <td className="py-3 pr-4 font-semibold">$15 once</td>
                  <td className="py-3">Excel calculator, invoice template, cheat sheet, scripts</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-900">All-6 bundle</td>
                  <td className="py-3 pr-4 font-semibold">$29 once</td>
                  <td className="py-3">Every trade kit in one ZIP</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-900">Typical quoting subscription</td>
                  <td className="py-3 pr-4">$19–$49 / mo</td>
                  <td className="py-3">Access only while you keep paying</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tradeProducts.map((product) => (
              <article key={product.slug} className="rounded-2xl border border-slate-200 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                <p className="mt-2 text-3xl font-bold">${product.priceUsd}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{product.blurb}</p>
                <a
                  href={product.paymentUrl}
                  className="mt-4 inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Buy kit — ${product.priceUsd}
                </a>
              </article>
            ))}
            <article className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
              <h3 className="text-lg font-semibold text-slate-900">{bundle.name}</h3>
              <p className="mt-2 text-3xl font-bold">${bundle.priceUsd}</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{bundle.blurb}</p>
              <a
                href={bundle.paymentUrl}
                className="mt-4 inline-flex rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
              >
                Buy bundle — ${bundle.priceUsd}
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <CutItCta />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-bold text-slate-900">2026 pricing guides</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tradeProducts.map((product) => (
            <Link
              key={product.slug}
              href={guides[product.slug as keyof typeof guides].path}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-emerald-400"
            >
              <h3 className="font-semibold text-slate-900">{product.shortName} pricing</h3>
              <p className="mt-2 text-sm text-slate-600">Rates, mistakes, upsells, and calculator CTAs.</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
