"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { tradeProducts } from "@/config/products";

const navLinks = [
  { href: "/#calculators", label: "Calculators" },
  { href: "/#kits", label: "Kits" },
  { href: "/guides/pressure-washing-pricing", label: "Pricing guides" },
];

export function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }, [pathname]);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-sm font-bold text-amber-300">
            TQ
          </span>
          <span className="text-lg">TradeQuote Kits</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-emerald-700">
              {link.label}
            </Link>
          ))}
          <Link
            href={tradeProducts[0].calculatorPath ?? "/"}
            className="rounded-md bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700"
          >
            Price a job
          </Link>
        </nav>
        <details ref={menuRef} className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
            <div className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-md px-2 py-2 hover:bg-slate-50"
                >
                  {link.label}
                </Link>
              ))}
              {tradeProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={product.calculatorPath ?? "/"}
                  onClick={closeMenu}
                  className="rounded-md px-2 py-2 hover:bg-slate-50"
                >
                  {product.shortName} calculator
                </Link>
              ))}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
