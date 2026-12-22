import Link from "next/link";
import { CutItCta } from "@/components/CutItCta";
import { KitUpsell } from "@/components/KitUpsell";
import { products, type TradeSlug } from "@/config/products";
import { guides } from "@/lib/guides";

export function GuideRoute({ slug }: { slug: TradeSlug }) {
  const guide = guides[slug];
  const product = products[slug];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">2026 pricing guide</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{guide.title}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">{guide.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={product.calculatorPath ?? "/"}
          className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Open free calculator
        </Link>
        <a
          href={product.paymentUrl}
          className="rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Buy {product.shortName} kit — ${product.priceUsd}
        </a>
      </div>
      <div className="mt-10 space-y-8">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7 text-slate-700">
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
      <div className="mt-10 space-y-6">
        <KitUpsell trade={slug} />
        <CutItCta compact />
      </div>
    </article>
  );
}
