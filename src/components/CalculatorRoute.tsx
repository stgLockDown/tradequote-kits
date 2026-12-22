import Link from "next/link";
import { CalculatorApp } from "@/components/CalculatorApp";
import { CutItCta } from "@/components/CutItCta";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { FaqList } from "@/components/FaqList";
import { KitUpsell } from "@/components/KitUpsell";
import { products, type TradeSlug } from "@/config/products";
import { getCalculator } from "@/lib/calculators";
import { guides } from "@/lib/guides";

export function CalculatorRoute({ slug }: { slug: TradeSlug }) {
  const config = getCalculator(slug);
  const product = products[slug];
  const guide = guides[slug];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <FaqJsonLd faqs={config.faqs} />
      <p className="no-print text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
        Free calculator
      </p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-slate-900">
        {config.headline}
      </h1>
      <p className="no-print mt-4 max-w-3xl text-lg leading-8 text-slate-600">{config.intro}</p>
      <p className="no-print mt-3 text-sm">
        <Link href={guide.path} className="font-medium text-emerald-700 hover:underline">
          Read the {product.shortName} pricing guide
        </Link>
      </p>
      <div className="mt-8">
        <CalculatorApp config={config} />
      </div>
      <div className="mt-10 space-y-6">
        <KitUpsell trade={slug} />
        <CutItCta compact />
        <FaqList faqs={config.faqs} />
      </div>
    </div>
  );
}
