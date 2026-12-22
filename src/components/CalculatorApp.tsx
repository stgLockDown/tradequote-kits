"use client";

import { useMemo, useState } from "react";
import type { TradeCalculator } from "@/lib/calculators";
import { money, num, pct, round2 } from "@/lib/money";

type QtyRate = { qty: number; rate: number };
type AddonState = QtyRate & { include: boolean };

function Field({
  label,
  value,
  onChange,
  step = 1,
  min,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  suffix?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="number"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none ring-emerald-600 focus:ring-2"
          value={Number.isFinite(value) ? value : 0}
          step={step}
          min={min}
          onChange={(event) => onChange(num(event.target.value))}
        />
        {suffix ? <span className="shrink-0 text-xs text-slate-500">{suffix}</span> : null}
      </span>
    </label>
  );
}

export function CalculatorApp({ config }: { config: TradeCalculator }) {
  const [lines, setLines] = useState<Record<string, QtyRate>>(() =>
    Object.fromEntries(
      config.lineItems.map((item) => [item.id, { qty: item.defaultQty, rate: item.defaultRate }]),
    ),
  );
  const [addons, setAddons] = useState<Record<string, AddonState>>(() =>
    Object.fromEntries(
      config.addons.map((item) => [
        item.id,
        { qty: item.defaultQty, rate: item.defaultRate, include: item.defaultInclude },
      ]),
    ),
  );
  const [multipliers, setMultipliers] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.multipliers.map((item) => [item.id, item.defaultValue])),
  );
  const [materials, setMaterials] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.materials.map((item) => [item.id, item.defaultValue])),
  );
  const [travelMiles, setTravelMiles] = useState(config.defaults.travelMiles);
  const [costPerMile, setCostPerMile] = useState(config.defaults.costPerMile);
  const [overhead, setOverhead] = useState(config.defaults.overhead);
  const [crewSize, setCrewSize] = useState(config.defaults.crewSize);
  const [hours, setHours] = useState(config.defaults.hours);
  const [wage, setWage] = useState(config.defaults.wage);
  const [minFee, setMinFee] = useState(config.defaults.minFee);
  const [discountPct, setDiscountPct] = useState(config.defaults.discountPct);
  const [taxPct, setTaxPct] = useState(config.defaults.taxPct);
  const [depositPct, setDepositPct] = useState(config.defaults.depositPct);
  const [targetMarginPct, setTargetMarginPct] = useState(config.defaults.targetMarginPct);
  const [businessName, setBusinessName] = useState("Your Company Name");
  const [customerName, setCustomerName] = useState("Sample Customer");

  const result = useMemo(() => {
    const coreLines = config.lineItems.map((item) => {
      const qty = lines[item.id]?.qty ?? 0;
      const rate = lines[item.id]?.rate ?? 0;
      return { ...item, qty, rate, total: round2(qty * rate) };
    });
    const addonLines = config.addons.map((item) => {
      const state = addons[item.id];
      const qty = state?.qty ?? 0;
      const rate = state?.rate ?? 0;
      const include = state?.include ?? false;
      return { ...item, qty, rate, include, total: round2(qty * rate * (include ? 1 : 0)) };
    });

    const coreSubtotal = round2(coreLines.reduce((sum, line) => sum + line.total, 0));
    const multiplier = round2(
      config.multipliers.reduce((product, item) => product * (multipliers[item.id] ?? 1), 1) * 10000,
    ) / 10000;
    const adjustedCore = round2(coreSubtotal * multiplier);
    const addonsTotal = round2(addonLines.reduce((sum, line) => sum + line.total, 0));
    const subtotal = round2(adjustedCore + addonsTotal);
    const afterMinimum = Math.max(subtotal, minFee);
    const minimumAdjustment = round2(Math.max(0, minFee - subtotal));
    const discount = round2(afterMinimum * (discountPct / 100));
    const beforeTax = round2(afterMinimum - discount);
    const tax = round2(beforeTax * (taxPct / 100));
    const finalQuote = round2(beforeTax + tax);
    const deposit = round2(finalQuote * (depositPct / 100));
    const materialsTotal = round2(
      config.materials.reduce((sum, item) => sum + (materials[item.id] ?? 0), 0),
    );
    const travel = round2(travelMiles * costPerMile);
    const laborHours = crewSize * hours;
    const labor = round2(laborHours * wage);
    const costs = round2(materialsTotal + travel + labor + overhead);
    const profit = round2(beforeTax - costs);
    const margin = beforeTax > 0 ? profit / beforeTax : 0;
    const profitPerHour = laborHours > 0 ? round2(profit / laborHours) : 0;
    const targetMargin = targetMarginPct / 100;
    const suggested =
      targetMargin >= 1 ? 0 : round2(Math.max(costs / (1 - targetMargin), minFee));

    const betterAddons = round2(
      config.addons
        .filter((item) => item.tier === "Better")
        .reduce((sum, item) => sum + (addons[item.id]?.qty ?? 0) * (addons[item.id]?.rate ?? 0), 0),
    );
    const bestAddons = round2(
      config.addons.reduce(
        (sum, item) => sum + (addons[item.id]?.qty ?? 0) * (addons[item.id]?.rate ?? 0),
        0,
      ),
    );

    function packagePrice(addonAmount: number) {
      const pkgSubtotal = round2(adjustedCore + addonAmount);
      const pkgAfterMin = Math.max(pkgSubtotal, minFee);
      const pkgDiscount = round2(pkgAfterMin * (discountPct / 100));
      const pkgBeforeTax = round2(pkgAfterMin - pkgDiscount);
      const pkgTax = round2(pkgBeforeTax * (taxPct / 100));
      return {
        beforeTax: pkgBeforeTax,
        total: round2(pkgBeforeTax + pkgTax),
      };
    }

    return {
      coreLines,
      addonLines,
      coreSubtotal,
      multiplier,
      adjustedCore,
      addonsTotal,
      subtotal,
      afterMinimum,
      minimumAdjustment,
      discount,
      beforeTax,
      tax,
      finalQuote,
      deposit,
      balance: round2(finalQuote - deposit),
      materialsTotal,
      travel,
      labor,
      laborHours,
      costs,
      profit,
      margin,
      profitPerHour,
      suggested,
      packages: {
        good: packagePrice(0),
        better: packagePrice(betterAddons),
        best: packagePrice(bestAddons),
      },
      recurring: config.showRecurring
        ? [
            { label: "One-time / first visit", factor: 1 },
            { label: "Monthly", factor: 0.9 },
            { label: "Bi-weekly", factor: 0.85 },
            { label: "Weekly", factor: 0.8 },
          ].map((row) => ({
            ...row,
            price: round2(beforeTax * row.factor),
          }))
        : [],
    };
  }, [
    addons,
    config,
    costPerMile,
    crewSize,
    depositPct,
    discountPct,
    hours,
    lines,
    materials,
    minFee,
    multipliers,
    overhead,
    targetMarginPct,
    taxPct,
    travelMiles,
    wage,
  ]);

  const marginLabel =
    result.beforeTax <= 0
      ? "Enter job details"
      : result.margin >= targetMarginPct / 100
        ? "Good — at or above target"
        : result.margin >= 0.3
          ? "OK — below target"
          : "Low — raise price or cut costs";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
      <div className="no-print space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Core services</h2>
          <div className="mt-4 space-y-4">
            {config.lineItems.map((item) => (
              <div key={item.id} className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
                <p className="self-center font-medium text-slate-800">{item.label}</p>
                <Field
                  label={`Qty (${item.unit})`}
                  value={lines[item.id]?.qty ?? 0}
                  step={item.qtyStep ?? 1}
                  min={0}
                  onChange={(qty) =>
                    setLines((current) => ({ ...current, [item.id]: { ...current[item.id], qty } }))
                  }
                />
                <Field
                  label="Rate"
                  value={lines[item.id]?.rate ?? 0}
                  step={item.rateStep ?? 0.5}
                  min={0}
                  suffix="$"
                  onChange={(rate) =>
                    setLines((current) => ({ ...current, [item.id]: { ...current[item.id], rate } }))
                  }
                />
                <p className="self-end pb-2 text-right text-lg font-semibold text-slate-900">
                  {money((lines[item.id]?.qty ?? 0) * (lines[item.id]?.rate ?? 0))}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Add-ons & upsells</h2>
          <div className="mt-4 space-y-4">
            {config.addons.map((item) => (
              <div key={item.id} className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-[auto_1.3fr_1fr_1fr]">
                <label className="flex items-center gap-2 self-center text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={addons[item.id]?.include ?? false}
                    onChange={(event) =>
                      setAddons((current) => ({
                        ...current,
                        [item.id]: { ...current[item.id], include: event.target.checked },
                      }))
                    }
                  />
                  Include
                </label>
                <p className="self-center font-medium text-slate-800">
                  {item.label}{" "}
                  <span className="text-xs font-normal text-slate-500">({item.tier})</span>
                </p>
                <Field
                  label={`Qty (${item.unit})`}
                  value={addons[item.id]?.qty ?? 0}
                  min={0}
                  onChange={(qty) =>
                    setAddons((current) => ({ ...current, [item.id]: { ...current[item.id], qty } }))
                  }
                />
                <Field
                  label="Rate"
                  value={addons[item.id]?.rate ?? 0}
                  step={0.5}
                  min={0}
                  suffix="$"
                  onChange={(rate) =>
                    setAddons((current) => ({ ...current, [item.id]: { ...current[item.id], rate } }))
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Condition, costs & quote settings</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {config.multipliers.map((item) => (
              <Field
                key={item.id}
                label={item.label}
                value={multipliers[item.id] ?? item.defaultValue}
                step={item.step}
                min={item.min}
                onChange={(value) => setMultipliers((current) => ({ ...current, [item.id]: value }))}
              />
            ))}
            {config.materials.map((item) => (
              <Field
                key={item.id}
                label={item.label}
                value={materials[item.id] ?? 0}
                min={0}
                suffix="$"
                onChange={(value) => setMaterials((current) => ({ ...current, [item.id]: value }))}
              />
            ))}
            <Field label="Travel miles (round trip)" value={travelMiles} min={0} onChange={setTravelMiles} />
            <Field label="Vehicle cost per mile" value={costPerMile} step={0.05} min={0} suffix="$" onChange={setCostPerMile} />
            <Field label="Job overhead allocation" value={overhead} min={0} suffix="$" onChange={setOverhead} />
            <Field label="Crew size" value={crewSize} min={1} onChange={setCrewSize} />
            <Field label="On-site hours per person" value={hours} step={0.25} min={0} onChange={setHours} />
            <Field label="Labor wage per hour" value={wage} min={0} suffix="$" onChange={setWage} />
            <Field label="Minimum job fee" value={minFee} min={0} suffix="$" onChange={setMinFee} />
            <Field label="Discount %" value={discountPct} min={0} onChange={setDiscountPct} />
            <Field label="Sales tax %" value={taxPct} step={0.1} min={0} onChange={setTaxPct} />
            <Field label="Deposit %" value={depositPct} min={0} onChange={setDepositPct} />
            <Field label="Target gross margin %" value={targetMarginPct} min={0} onChange={setTargetMarginPct} />
          </div>
        </section>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <section className="no-print rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Customer quote</p>
          <p className="mt-2 text-4xl font-bold tracking-tight">{money(result.finalQuote)}</p>
          <dl className="mt-4 space-y-2 text-sm text-slate-200">
            <div className="flex justify-between gap-4"><dt>Adjusted core</dt><dd>{money(result.adjustedCore)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Add-ons</dt><dd>{money(result.addonsTotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Minimum adjustment</dt><dd>{money(result.minimumAdjustment)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Price before tax</dt><dd>{money(result.beforeTax)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Tax</dt><dd>{money(result.tax)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Deposit</dt><dd>{money(result.deposit)}</dd></div>
          </dl>
        </section>

        <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Profit dashboard</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{money(result.profit)}</p>
          <p className="text-sm text-slate-600">{pct(result.margin)} gross margin · {money(result.profitPerHour)} / labor hour</p>
          <p className="mt-2 text-sm font-medium text-slate-800">{marginLabel}</p>
          <p className="mt-2 text-sm text-slate-600">Suggested price at target margin: {money(result.suggested)} before tax</p>
          <dl className="mt-4 space-y-1 text-sm text-slate-600">
            <div className="flex justify-between"><dt>Materials</dt><dd>{money(result.materialsTotal)}</dd></div>
            <div className="flex justify-between"><dt>Travel</dt><dd>{money(result.travel)}</dd></div>
            <div className="flex justify-between"><dt>Labor</dt><dd>{money(result.labor)}</dd></div>
            <div className="flex justify-between"><dt>Overhead</dt><dd>{money(overhead)}</dd></div>
          </dl>
        </section>

        <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Good / Better / Best</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {(["good", "better", "best"] as const).map((tier) => (
              <div key={tier} className="rounded-lg bg-slate-50 p-2">
                <p className="text-xs font-semibold uppercase text-slate-500">{tier}</p>
                <p className="mt-1 text-lg font-bold text-emerald-700">{money(result.packages[tier].total)}</p>
              </div>
            ))}
          </div>
        </section>

        {result.recurring.length > 0 ? (
          <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Recurring frequency</p>
            <ul className="mt-3 space-y-2 text-sm">
              {result.recurring.map((row) => (
                <li key={row.label} className="flex justify-between">
                  <span>{row.label}</span>
                  <span className="font-semibold">{money(row.price)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </aside>

      <section className="quote-print-root rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
        <div className="no-print mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Preview printable quote</h2>
            <p className="text-sm text-slate-600">Add names, then print or save as PDF from the browser.</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Print quote
          </button>
        </div>
        <div className="no-print mb-4 grid gap-3 md:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Business name</span>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2"
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Customer name</span>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
            />
          </label>
        </div>
        <div className="border-b-4 border-slate-900 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Quote</p>
          <h3 className="text-2xl font-bold text-slate-900">{businessName || "Your Company Name"}</h3>
          <p className="text-sm text-slate-600">{config.tradeName} services</p>
        </div>
        <p className="mt-4 text-sm"><span className="font-semibold">Prepared for:</span> {customerName || "Customer"}</p>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {result.coreLines.filter((line) => line.qty > 0).map((line) => (
              <tr key={line.id} className="border-b border-slate-100">
                <td className="py-2">{line.label}</td>
                <td className="py-2 text-right">{line.qty} {line.unit}</td>
                <td className="py-2 text-right">{money(line.rate)}</td>
                <td className="py-2 text-right">{money(line.total)}</td>
              </tr>
            ))}
            {result.multiplier !== 1 ? (
              <tr className="border-b border-slate-100">
                <td className="py-2">Condition & access adjustment (×{result.multiplier.toFixed(2)})</td>
                <td className="py-2 text-right" />
                <td className="py-2 text-right" />
                <td className="py-2 text-right">{money(result.adjustedCore - result.coreSubtotal)}</td>
              </tr>
            ) : null}
            {result.addonLines.filter((line) => line.include && line.qty > 0).map((line) => (
              <tr key={line.id} className="border-b border-slate-100">
                <td className="py-2">{line.label}</td>
                <td className="py-2 text-right">{line.qty} {line.unit}</td>
                <td className="py-2 text-right">{money(line.rate)}</td>
                <td className="py-2 text-right">{money(line.total)}</td>
              </tr>
            ))}
            {result.minimumAdjustment > 0 ? (
              <tr className="border-b border-slate-100">
                <td className="py-2">Minimum job adjustment</td>
                <td className="py-2 text-right" />
                <td className="py-2 text-right" />
                <td className="py-2 text-right">{money(result.minimumAdjustment)}</td>
              </tr>
            ) : null}
          </tbody>
        </table>
        <div className="mt-4 ml-auto max-w-xs space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{money(result.beforeTax)}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>{money(result.tax)}</span></div>
          <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{money(result.finalQuote)}</span></div>
        </div>
        <div className="mt-5 grid gap-2 md:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="text-xs font-semibold uppercase">Good</p>
            <p className="text-xl font-bold text-emerald-700">{money(result.packages.good.total)}</p>
            <p className="text-xs text-slate-500">{config.packageCopy.good}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="text-xs font-semibold uppercase">Better</p>
            <p className="text-xl font-bold text-emerald-700">{money(result.packages.better.total)}</p>
            <p className="text-xs text-slate-500">{config.packageCopy.better}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="text-xs font-semibold uppercase">Best</p>
            <p className="text-xl font-bold text-emerald-700">{money(result.packages.best.total)}</p>
            <p className="text-xs text-slate-500">{config.packageCopy.best}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
