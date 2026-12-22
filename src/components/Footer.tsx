import Link from "next/link";
import { CUTIT_URL, tradeProducts } from "@/config/products";

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">TradeQuote Kits</p>
          <p className="mt-2 text-sm leading-6">
            Free trade calculators and one-time quote kits for contractors who want profitable jobs without another monthly software bill.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Calculators</p>
          <ul className="mt-3 space-y-2 text-sm">
            {tradeProducts.map((product) => (
              <li key={product.slug}>
                <Link href={product.calculatorPath ?? "/"} className="hover:text-white">
                  {product.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Guides & partners</p>
          <ul className="mt-3 space-y-2 text-sm">
            {tradeProducts.map((product) => (
              <li key={product.slug}>
                <Link href={product.guidePath ?? "/"} className="hover:text-white">
                  {product.shortName} pricing
                </Link>
              </li>
            ))}
            <li>
              <a href={CUTIT_URL} className="hover:text-white" target="_blank" rel="noreferrer">
                CutIt Pro
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 TradeQuote Kits. Calculators are planning tools; confirm local rates, tax, and licensing before you bid.
      </div>
    </footer>
  );
}
