import type { FaqItem } from "@/lib/calculators";

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="no-print mt-10">
      <h2 className="text-2xl font-semibold text-slate-900">FAQ</h2>
      <div className="mt-4 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.q} className="rounded-xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-medium text-slate-900">{faq.q}</summary>
            <p className="mt-2 text-sm leading-6 text-slate-600">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
