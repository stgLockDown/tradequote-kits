import type { TradeSlug } from "@/config/products";

export type LineItemDef = {
  id: string;
  label: string;
  unit: string;
  defaultQty: number;
  defaultRate: number;
  qtyStep?: number;
  rateStep?: number;
};

export type AddonDef = LineItemDef & {
  defaultInclude: boolean;
  tier: "Better" | "Best";
};

export type MultiplierDef = {
  id: string;
  label: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
};

export type CostDef = {
  id: string;
  label: string;
  defaultValue: number;
};

export type FaqItem = { q: string; a: string };

export type TradeCalculator = {
  slug: TradeSlug;
  title: string;
  tradeName: string;
  headline: string;
  description: string;
  intro: string;
  lineItems: LineItemDef[];
  addons: AddonDef[];
  multipliers: MultiplierDef[];
  materials: CostDef[];
  defaults: {
    travelMiles: number;
    costPerMile: number;
    overhead: number;
    crewSize: number;
    hours: number;
    wage: number;
    minFee: number;
    discountPct: number;
    taxPct: number;
    depositPct: number;
    targetMarginPct: number;
  };
  packageCopy: { good: string; better: string; best: string };
  faqs: FaqItem[];
  showRecurring?: boolean;
};

export const calculators: Record<TradeSlug, TradeCalculator> = {
  "pressure-washing": {
    slug: "pressure-washing",
    title: "Pressure Washing Pricing Calculator",
    tradeName: "Pressure Washing",
    headline: "Price a pressure washing job in under a minute",
    description:
      "Free 2026 pressure washing quote calculator. Enter square footage, rates, add-ons, labor, and margin to get a profitable customer price.",
    intro:
      "Use typical 2026 U.S. starting rates, then adjust for your market. Multipliers apply to core surfaces. The minimum job fee protects small driveways and one-off washes.",
    lineItems: [
      { id: "siding", label: "House / siding soft wash", unit: "sq ft", defaultQty: 2200, defaultRate: 0.2, qtyStep: 50, rateStep: 0.01 },
      { id: "driveway", label: "Driveway & flat concrete", unit: "sq ft", defaultQty: 700, defaultRate: 0.25, qtyStep: 25, rateStep: 0.01 },
      { id: "deck", label: "Deck or patio", unit: "sq ft", defaultQty: 300, defaultRate: 0.35, qtyStep: 25, rateStep: 0.01 },
      { id: "fence", label: "Fence (per side)", unit: "lin ft", defaultQty: 100, defaultRate: 1.5, qtyStep: 5, rateStep: 0.05 },
      { id: "walkways", label: "Walkways & steps", unit: "sq ft", defaultQty: 150, defaultRate: 0.2, qtyStep: 10, rateStep: 0.01 },
      { id: "garage", label: "Garage floor", unit: "sq ft", defaultQty: 0, defaultRate: 0.3, qtyStep: 10, rateStep: 0.01 },
    ],
    addons: [
      { id: "gutter-bright", label: "Gutter exterior brightening", unit: "lin ft", defaultQty: 160, defaultRate: 1.5, defaultInclude: true, tier: "Better" },
      { id: "oil", label: "Oil stain treatment", unit: "spots", defaultQty: 2, defaultRate: 25, defaultInclude: true, tier: "Better" },
      { id: "rust", label: "Rust / fertilizer stain removal", unit: "spots", defaultQty: 2, defaultRate: 35, defaultInclude: false, tier: "Best" },
      { id: "seal", label: "Concrete sealing", unit: "sq ft", defaultQty: 0, defaultRate: 0.45, defaultInclude: false, tier: "Best" },
      { id: "gum", label: "Gum / paint removal", unit: "job", defaultQty: 0, defaultRate: 40, defaultInclude: false, tier: "Best" },
      { id: "hot", label: "Hot-water / degreaser treatment", unit: "job", defaultQty: 0, defaultRate: 50, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Surface condition / buildup (1.00 light – 1.35 heavy)", defaultValue: 1.1, min: 1, max: 1.5, step: 0.05 },
      { id: "stories", label: "Stories / access (1.00 one story – 1.20 three story)", defaultValue: 1, min: 1, max: 1.3, step: 0.05 },
      { id: "difficulty", label: "Other difficulty (obstacles, delicate surfaces)", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "chem", label: "Detergents / SH solution", defaultValue: 32 },
      { id: "consumables", label: "Surface cleaner & consumables", defaultValue: 14 },
      { id: "fuel", label: "Fuel for machines & water recovery", defaultValue: 10 },
    ],
    defaults: {
      travelMiles: 20, costPerMile: 0.7, overhead: 25, crewSize: 2, hours: 3.5, wage: 20,
      minFee: 150, discountPct: 0, taxPct: 7, depositPct: 25, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Core surfaces washed",
      better: "+ gutter brightening & oil stain treatment",
      best: "+ rust removal, sealing & degreasing options",
    },
    faqs: [
      { q: "What is a typical pressure washing price per square foot in 2026?", a: "Most U.S. residential house washes land around $0.15–$0.30 per sq ft, with flat concrete often $0.20–$0.35. Heavy organic growth, two-story access, and stain work push the ticket higher." },
      { q: "Should I charge a minimum job fee?", a: "Yes. A $125–$200 minimum covers travel, setup, chemicals, and insurance even when the measured square footage is small." },
      { q: "Do multipliers apply to add-ons?", a: "In this calculator, condition and access multipliers apply to core surfaces only. Add-ons stay at their unit rates so stain and sealing work stays easy to explain." },
    ],
  },
  "window-cleaning": {
    slug: "window-cleaning",
    title: "Window Cleaning Pricing Calculator",
    tradeName: "Window Cleaning",
    headline: "Quote interior and exterior windows without guessing",
    description:
      "Free window cleaning quote calculator for 2026. Price panes, doors, screens, tracks, and hard-water restoration with live profit math.",
    intro:
      "Count panes or windows the way you actually bid. Add screens, tracks, and hard-water work as upsells. Story and post-construction multipliers keep awkward jobs profitable.",
    lineItems: [
      { id: "exterior", label: "Exterior windows", unit: "windows", defaultQty: 22, defaultRate: 7, rateStep: 0.5 },
      { id: "interior", label: "Interior windows", unit: "windows", defaultQty: 22, defaultRate: 6, rateStep: 0.5 },
      { id: "sliders", label: "Sliding glass doors", unit: "doors", defaultQty: 2, defaultRate: 18, rateStep: 1 },
      { id: "skylights", label: "Skylights", unit: "each", defaultQty: 1, defaultRate: 25, rateStep: 1 },
      { id: "french", label: "French / divided-light panes", unit: "panes", defaultQty: 8, defaultRate: 5, rateStep: 0.5 },
      { id: "storm", label: "Storm windows", unit: "each", defaultQty: 0, defaultRate: 15, rateStep: 1 },
    ],
    addons: [
      { id: "screens", label: "Screen cleaning", unit: "screens", defaultQty: 18, defaultRate: 3.5, defaultInclude: true, tier: "Better" },
      { id: "tracks", label: "Track & sill detailing", unit: "windows", defaultQty: 22, defaultRate: 4, defaultInclude: true, tier: "Better" },
      { id: "hardwater", label: "Hard-water stain removal", unit: "windows", defaultQty: 2, defaultRate: 20, defaultInclude: false, tier: "Best" },
      { id: "high", label: "High / third-story access", unit: "job", defaultQty: 0, defaultRate: 60, defaultInclude: false, tier: "Best" },
      { id: "mirrors", label: "Mirrors & interior glass", unit: "job", defaultQty: 1, defaultRate: 30, defaultInclude: false, tier: "Better" },
      { id: "gutters", label: "Gutter brightening (exterior faces)", unit: "lin ft", defaultQty: 150, defaultRate: 1.5, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Glass condition (1.00 normal – 1.30 post-construction)", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
      { id: "stories", label: "Stories / access (1.00 one story – 1.25 three story)", defaultValue: 1.1, min: 1, max: 1.35, step: 0.05 },
      { id: "difficulty", label: "Other difficulty (security bars, awkward access)", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "soap", label: "Soap, pure-water resin & solutions", defaultValue: 12 },
      { id: "rubber", label: "Squeegee rubber, towels & consumables", defaultValue: 8 },
      { id: "filters", label: "Water-fed pole filters & equipment wear", defaultValue: 6 },
    ],
    defaults: {
      travelMiles: 16, costPerMile: 0.7, overhead: 15, crewSize: 2, hours: 3, wage: 18,
      minFee: 125, discountPct: 0, taxPct: 7, depositPct: 0, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Interior & exterior glass",
      better: "+ screens, tracks & sills, mirrors",
      best: "+ hard-water removal & high-access options",
    },
    faqs: [
      { q: "How much should I charge per window in 2026?", a: "Residential exterior panes often run $5–$10 each, interiors $4–$8, and sliding doors $15–$25. French panes, storms, and post-construction film cost more." },
      { q: "Should screens and tracks be included?", a: "Many pros put glass in the Good package and sell screens, tracks, and sills as Better. That keeps the base quote competitive and raises the average ticket." },
      { q: "When do I add a hard-water restoration fee?", a: "If mineral etching needs a razor, polish, or dedicated restorer, price it per affected pane instead of burying it in the wash rate." },
    ],
  },
  "gutter-cleaning": {
    slug: "gutter-cleaning",
    title: "Gutter Cleaning Pricing Calculator",
    tradeName: "Gutter Cleaning",
    headline: "Price gutter cleaning by the foot, story, and debris load",
    description:
      "Free gutter cleaning quote calculator. Linear-foot rates, downspout flushes, story multipliers, and repair upsells with live profit.",
    intro:
      "Measure linear feet, count downspouts, and bump the price for packed debris or second-story work. Offer brightening and minor repairs as package upgrades.",
    lineItems: [
      { id: "gutters", label: "Gutter cleaning & debris removal", unit: "lin ft", defaultQty: 180, defaultRate: 1.35, qtyStep: 5, rateStep: 0.05 },
      { id: "downspouts", label: "Downspout flush / unclog", unit: "downspouts", defaultQty: 6, defaultRate: 10, rateStep: 1 },
      { id: "blowoff", label: "Roof debris blow-off (valleys, edges)", unit: "job", defaultQty: 1, defaultRate: 40, rateStep: 5 },
      { id: "wipe", label: "Gutter exterior wipe-down", unit: "lin ft", defaultQty: 0, defaultRate: 0.75, qtyStep: 5, rateStep: 0.05 },
      { id: "guards", label: "Gutter guard removal & reinstall", unit: "lin ft", defaultQty: 0, defaultRate: 0.6, qtyStep: 5, rateStep: 0.05 },
      { id: "haul", label: "Haul-away of heavy debris", unit: "job", defaultQty: 1, defaultRate: 20, rateStep: 5 },
    ],
    addons: [
      { id: "extensions", label: "Downspout extension / splash block install", unit: "each", defaultQty: 2, defaultRate: 25, defaultInclude: false, tier: "Better" },
      { id: "repair", label: "Minor gutter repair (reseal joints, hangers)", unit: "job", defaultQty: 1, defaultRate: 45, defaultInclude: true, tier: "Better" },
      { id: "brighten", label: "Gutter brightening (tiger-stripe removal)", unit: "lin ft", defaultQty: 180, defaultRate: 1.5, defaultInclude: false, tier: "Best" },
      { id: "guard-install", label: "Gutter guard install", unit: "lin ft", defaultQty: 0, defaultRate: 7, defaultInclude: false, tier: "Best" },
      { id: "moss", label: "Roof moss / debris treatment", unit: "job", defaultQty: 0, defaultRate: 75, defaultInclude: false, tier: "Best" },
      { id: "seasonal", label: "Seasonal maintenance plan (2nd visit prepaid)", unit: "visit", defaultQty: 0, defaultRate: 150, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Debris load (1.00 light – 1.40 packed / heavy)", defaultValue: 1.15, min: 1, max: 1.5, step: 0.05 },
      { id: "stories", label: "Stories (1.00 one story – 1.20 two story – 1.40 three story)", defaultValue: 1.2, min: 1, max: 1.5, step: 0.05 },
      { id: "difficulty", label: "Roof pitch / access difficulty", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "disposal", label: "Bags, tarps & disposal fees", defaultValue: 15 },
      { id: "parts", label: "Sealant, hangers & small parts", defaultValue: 10 },
      { id: "wear", label: "Ladder / blower wear", defaultValue: 8 },
    ],
    defaults: {
      travelMiles: 18, costPerMile: 0.7, overhead: 15, crewSize: 2, hours: 2, wage: 20,
      minFee: 125, discountPct: 0, taxPct: 7, depositPct: 0, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Clean gutters, flush downspouts, haul debris",
      better: "+ minor repairs & downspout extensions",
      best: "+ brightening, guards & seasonal plan options",
    },
    faqs: [
      { q: "What is a fair gutter cleaning rate per linear foot?", a: "In 2026 many U.S. markets charge about $1.00–$2.00 per linear foot, with a $125–$175 minimum. Two-story homes and packed debris sit at the high end." },
      { q: "Should downspout flushing be extra?", a: "Either include a standard flush in the per-foot rate or list each downspout. What matters is that clogs are not free labor." },
      { q: "How do I price gutter guards?", a: "Charge extra to remove and reinstall guards. New guard installs are a separate product, often $5–$12 per linear foot depending on the system." },
    ],
  },
  "roof-soft-wash": {
    slug: "roof-soft-wash",
    title: "Roof Soft Wash Pricing Calculator",
    tradeName: "Roof Soft Wash",
    headline: "Quote a roof soft wash with chemical cost and pitch built in",
    description:
      "Free roof and soft wash pricing calculator for 2026. Square-foot rates, moss severity, pitch, plant protection, and profit margin.",
    intro:
      "Soft washing is chemical work, not high pressure. Price by roof type and square footage, then add moss removal, inhibitor, and plant protection so the job stays safe and profitable.",
    lineItems: [
      { id: "shingle", label: "Asphalt shingle roof soft wash", unit: "sq ft", defaultQty: 2000, defaultRate: 0.35, qtyStep: 50, rateStep: 0.01 },
      { id: "tile", label: "Tile / slate / specialty roof area", unit: "sq ft", defaultQty: 0, defaultRate: 0.5, qtyStep: 50, rateStep: 0.01 },
      { id: "metal", label: "Metal roof low-pressure wash", unit: "sq ft", defaultQty: 0, defaultRate: 0.45, qtyStep: 50, rateStep: 0.01 },
      { id: "blowoff", label: "Roof debris blow-off", unit: "job", defaultQty: 1, defaultRate: 50, rateStep: 5 },
      { id: "moss", label: "Moss removal (manual, gentle)", unit: "sq ft", defaultQty: 200, defaultRate: 0.3, qtyStep: 25, rateStep: 0.01 },
      { id: "gutter-flush", label: "Gutter debris flush after wash", unit: "job", defaultQty: 1, defaultRate: 35, rateStep: 5 },
    ],
    addons: [
      { id: "inhibitor", label: "Post-treatment moss / algae inhibitor", unit: "sq ft", defaultQty: 2000, defaultRate: 0.08, defaultInclude: true, tier: "Better" },
      { id: "gutter-clean", label: "Gutter cleaning", unit: "job", defaultQty: 1, defaultRate: 150, defaultInclude: false, tier: "Better" },
      { id: "zinc", label: "Zinc / copper strips install", unit: "lin ft", defaultQty: 0, defaultRate: 4, defaultInclude: false, tier: "Best" },
      { id: "brighten", label: "Gutter brightening", unit: "lin ft", defaultQty: 160, defaultRate: 1.5, defaultInclude: false, tier: "Best" },
      { id: "plants", label: "Plant & landscaping protection / rinse", unit: "job", defaultQty: 1, defaultRate: 40, defaultInclude: true, tier: "Better" },
      { id: "touchup", label: "Annual maintenance touch-up visit", unit: "visit", defaultQty: 0, defaultRate: 175, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Algae / moss severity (1.00 light streaks – 1.40 heavy moss)", defaultValue: 1.15, min: 1, max: 1.5, step: 0.05 },
      { id: "stories", label: "Stories / roof height (1.00 one story – 1.20 two+ story)", defaultValue: 1.1, min: 1, max: 1.3, step: 0.05 },
      { id: "difficulty", label: "Roof pitch (1.00 walkable – 1.30 steep 9/12+)", defaultValue: 1.1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "sh", label: "Sodium hypochlorite & surfactant mix", defaultValue: 65 },
      { id: "protect", label: "Plant protection, tarps & neutralizer", defaultValue: 20 },
      { id: "wear", label: "Pump, hose & equipment wear", defaultValue: 20 },
    ],
    defaults: {
      travelMiles: 24, costPerMile: 0.75, overhead: 40, crewSize: 2, hours: 4, wage: 22,
      minFee: 300, discountPct: 0, taxPct: 7, depositPct: 30, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Soft wash, moss removal, debris blow-off",
      better: "+ inhibitor treatment & plant protection",
      best: "+ gutter cleaning, zinc strips & touch-up plan",
    },
    faqs: [
      { q: "How much does a roof soft wash cost in 2026?", a: "Asphalt shingle soft washes commonly run about $0.30–$0.50 per sq ft, with a $300+ minimum. Tile, steep pitch, and heavy moss cost more because the work is slower and riskier." },
      { q: "Why is the chemical cost higher than a house wash?", a: "Roof mixes use more sodium hypochlorite and surfactant, plus plant protection and rinse time. If chemicals are underpriced, margin disappears on large roofs." },
      { q: "Should I take a deposit on roof work?", a: "A 25–30% deposit is common. Soft-wash jobs need chemical planning, weather windows, and crew time that you cannot easily resell last-minute." },
    ],
  },
  "house-cleaning": {
    slug: "house-cleaning",
    title: "House Cleaning Pricing Calculator",
    tradeName: "House Cleaning",
    headline: "Build a house cleaning quote from rooms, condition, and frequency",
    description:
      "Free house cleaning quote calculator. Price square footage, bedrooms, baths, deep-clean multipliers, add-ons, and recurring visit discounts.",
    intro:
      "Start with living area plus rooms, then apply condition and service-type multipliers. Recurring weekly and bi-weekly visits can take a planned discount without dropping below your target margin.",
    showRecurring: true,
    lineItems: [
      { id: "living", label: "Living area cleaning", unit: "sq ft", defaultQty: 1800, defaultRate: 0.08, qtyStep: 50, rateStep: 0.01 },
      { id: "bedrooms", label: "Bedrooms", unit: "rooms", defaultQty: 3, defaultRate: 18, rateStep: 1 },
      { id: "baths", label: "Bathrooms", unit: "rooms", defaultQty: 2, defaultRate: 30, rateStep: 1 },
      { id: "kitchen", label: "Kitchen", unit: "room", defaultQty: 1, defaultRate: 40, rateStep: 1 },
      { id: "laundry", label: "Laundry / mudroom", unit: "room", defaultQty: 1, defaultRate: 15, rateStep: 1 },
      { id: "stairs", label: "Stairs / hallways", unit: "flights", defaultQty: 0, defaultRate: 15, rateStep: 1 },
    ],
    addons: [
      { id: "oven", label: "Inside oven", unit: "each", defaultQty: 1, defaultRate: 30, defaultInclude: true, tier: "Better" },
      { id: "fridge", label: "Inside refrigerator", unit: "each", defaultQty: 1, defaultRate: 25, defaultInclude: false, tier: "Better" },
      { id: "cabinets", label: "Inside cabinets", unit: "set", defaultQty: 1, defaultRate: 40, defaultInclude: false, tier: "Best" },
      { id: "windows", label: "Interior windows", unit: "windows", defaultQty: 12, defaultRate: 6, defaultInclude: false, tier: "Best" },
      { id: "baseboards", label: "Baseboards & doors detail", unit: "job", defaultQty: 1, defaultRate: 45, defaultInclude: true, tier: "Better" },
      { id: "laundry-fold", label: "Laundry wash & fold", unit: "loads", defaultQty: 0, defaultRate: 12, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Home condition (1.00 maintained – 1.50 heavy buildup)", defaultValue: 1.1, min: 1, max: 1.6, step: 0.05 },
      { id: "stories", label: "Service type (1.00 standard – 1.40 deep – 1.60 move-out)", defaultValue: 1, min: 1, max: 1.7, step: 0.05 },
      { id: "difficulty", label: "Pets / clutter factor", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "chem", label: "Cleaning chemicals & solutions", defaultValue: 10 },
      { id: "cloths", label: "Cloths, mop pads, gloves & consumables", defaultValue: 6 },
      { id: "wear", label: "Supplies restock / equipment wear", defaultValue: 4 },
    ],
    defaults: {
      travelMiles: 14, costPerMile: 0.7, overhead: 10, crewSize: 2, hours: 3.5, wage: 17,
      minFee: 120, discountPct: 0, taxPct: 0, depositPct: 0, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Standard clean of listed rooms",
      better: "+ inside oven & baseboard detail",
      best: "+ fridge, cabinets, windows & laundry options",
    },
    faqs: [
      { q: "How do house cleaners price a standard visit in 2026?", a: "Many independents combine a square-foot living-area rate with per-room charges for beds, baths, and kitchen. A 1,800 sq ft, 3-bed / 2-bath standard clean often lands around $160–$280 depending on market and condition." },
      { q: "How much more is a deep clean or move-out?", a: "Deep cleans commonly run 30–50% above a maintenance clean. Move-out and post-renovation jobs can be 50–70% higher because of cabinets, appliances, and detail work." },
      { q: "Should recurring clients get a discount?", a: "A 10–20% recurring discount is common if the home stays in maintenance condition. Price the first visit as a deep or reset clean, then drop to the recurring rate." },
    ],
  },
  "mobile-detailing": {
    slug: "mobile-detailing",
    title: "Mobile Detailing Pricing Calculator",
    tradeName: "Mobile Detailing",
    headline: "Quote a mobile detail with vehicle size and condition included",
    description:
      "Free mobile detailing quote calculator. Package pricing, SUV and truck multipliers, ceramic and odor upsells, and live profit per hour.",
    intro:
      "Pick the services on the ticket, then apply condition and vehicle-size multipliers. Present Good / Better / Best so a maintenance wash can upgrade into a full detail.",
    lineItems: [
      { id: "wash", label: "Exterior hand wash & dry", unit: "vehicle", defaultQty: 1, defaultRate: 60, rateStep: 5 },
      { id: "interior", label: "Interior vacuum & wipe-down", unit: "vehicle", defaultQty: 1, defaultRate: 65, rateStep: 5 },
      { id: "full-ext", label: "Full exterior detail (wash, clay, seal)", unit: "vehicle", defaultQty: 0, defaultRate: 140, rateStep: 5 },
      { id: "full-int", label: "Full interior detail (shampoo, steam)", unit: "vehicle", defaultQty: 0, defaultRate: 160, rateStep: 5 },
      { id: "wheels", label: "Wheels, tires & wheel wells", unit: "vehicle", defaultQty: 1, defaultRate: 25, rateStep: 5 },
      { id: "extra", label: "Additional vehicles (same visit)", unit: "vehicles", defaultQty: 0, defaultRate: 120, rateStep: 5 },
    ],
    addons: [
      { id: "engine", label: "Engine bay cleaning", unit: "vehicle", defaultQty: 1, defaultRate: 60, defaultInclude: true, tier: "Better" },
      { id: "headlights", label: "Headlight restoration", unit: "pair", defaultQty: 0, defaultRate: 60, defaultInclude: false, tier: "Better" },
      { id: "pet", label: "Pet hair removal", unit: "vehicle", defaultQty: 1, defaultRate: 40, defaultInclude: true, tier: "Better" },
      { id: "ozone", label: "Ozone odor removal", unit: "vehicle", defaultQty: 0, defaultRate: 100, defaultInclude: false, tier: "Best" },
      { id: "clay", label: "Clay bar treatment", unit: "vehicle", defaultQty: 1, defaultRate: 120, defaultInclude: false, tier: "Best" },
      { id: "ceramic", label: "Ceramic spray sealant / coating", unit: "vehicle", defaultQty: 0, defaultRate: 150, defaultInclude: false, tier: "Best" },
    ],
    multipliers: [
      { id: "condition", label: "Vehicle condition (1.00 maintained – 1.40 heavily soiled)", defaultValue: 1.1, min: 1, max: 1.5, step: 0.05 },
      { id: "stories", label: "Vehicle size (1.00 sedan – 1.20 SUV – 1.35 truck/van)", defaultValue: 1.2, min: 1, max: 1.45, step: 0.05 },
      { id: "difficulty", label: "Other difficulty (3rd row, stains, sand)", defaultValue: 1, min: 1, max: 1.4, step: 0.05 },
    ],
    materials: [
      { id: "chem", label: "Soap, dressings, interior chemicals", defaultValue: 14 },
      { id: "towels", label: "Microfiber towels, pads & consumables", defaultValue: 8 },
      { id: "equip", label: "Water tank, generator & equipment wear", defaultValue: 6 },
    ],
    defaults: {
      travelMiles: 22, costPerMile: 0.7, overhead: 12, crewSize: 1, hours: 3, wage: 22,
      minFee: 95, discountPct: 0, taxPct: 7, depositPct: 0, targetMarginPct: 50,
    },
    packageCopy: {
      good: "Maintenance wash: exterior + interior vacuum",
      better: "+ engine bay & pet hair removal",
      best: "+ odor removal, clay bar & sealant options",
    },
    faqs: [
      { q: "What should a mobile detail cost in 2026?", a: "A maintenance wash-and-vac often starts around $120–$180 for a sedan. Full interior/exterior details commonly run $250–$450, with SUVs, trucks, and heavy soil priced higher." },
      { q: "How do I price SUVs and trucks?", a: "Use a size multiplier or a separate menu. Third-row seating, larger glass, and extra carpet time are real labor, not a courtesy." },
      { q: "Which add-ons raise the ticket fastest?", a: "Pet hair, engine bay, clay, odor treatment, and ceramic sealant are easy to explain and usually take less time than a full re-detail." },
    ],
  },
};

export function getCalculator(slug: TradeSlug): TradeCalculator {
  return calculators[slug];
}
