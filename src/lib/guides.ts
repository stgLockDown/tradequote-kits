import type { TradeSlug } from "@/config/products";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PricingGuide = {
  slug: TradeSlug;
  path: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
};

export const guides: Record<TradeSlug, PricingGuide> = {
  "pressure-washing": {
    slug: "pressure-washing",
    path: "/guides/pressure-washing-pricing",
    title: "Pressure Washing Pricing Guide (2026)",
    description:
      "Practical 2026 U.S. pressure washing prices: house wash, concrete, decks, minimum fees, mistakes, and upsells.",
    intro:
      "Profitable pressure washing quotes start with measured surfaces, a real minimum fee, and add-ons that customers already expect. Use these 2026 U.S. ranges as a starting point, then run the numbers in the free calculator.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Most residential operators still quote by the square foot or linear foot, then enforce a minimum so small jobs cover travel and setup.",
        ],
        bullets: [
          "House / siding soft wash: about $0.15–$0.30 per sq ft",
          "Driveways and flat concrete: about $0.20–$0.35 per sq ft",
          "Decks and patios: about $0.30–$0.50 per sq ft",
          "Fences: about $1.00–$2.50 per linear foot, per side",
          "Typical minimum job fee: $125–$200",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Measure every surface you will actually clean. Apply a condition multiplier for algae, oil, or oxidation, and an access multiplier for two- and three-story work. Keep stain treatment, sealing, and gutter brightening as separate lines so the customer can see the upgrade.",
          "Price labor, chemicals, fuel, and travel before you discount. A 45–55% gross margin is a healthy target for owner-operators once wages and overhead are counted.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "The fastest way to lose money is quoting from the curb with no minimum, no chemical budget, and no second-story charge.",
        ],
        bullets: [
          "Using one flat “whole house” price for every property",
          "Including rust, oil, and sealing in the base wash",
          "Ignoring water access, hose runs, and reclaim requirements",
          "Discounting before you know labor hours",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Gutter brightening, oil-spot treatment, concrete sealing, and a yearly maintenance wash are easy to explain after the customer sees dirty surfaces. Present Good / Better / Best instead of a single take-it-or-leave-it number.",
        ],
      },
    ],
  },
  "window-cleaning": {
    slug: "window-cleaning",
    path: "/guides/window-cleaning-pricing",
    title: "Window Cleaning Pricing Guide (2026)",
    description:
      "2026 window cleaning prices per pane, door, and screen, plus post-construction, hard-water, and high-access charges.",
    intro:
      "Window cleaning looks simple until you count divided lights, screens, tracks, and hard-water etching. Price the glass first, then sell the detail work that actually takes time.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Residential bids are usually per window or per pane. Storefront work is often priced per pane or per hour with a trip minimum.",
        ],
        bullets: [
          "Exterior windows: about $5–$10 each",
          "Interior windows: about $4–$8 each",
          "Sliding glass doors: about $15–$25 each",
          "Screens: about $2–$5 each",
          "Track and sill detailing: about $3–$6 per window",
          "Typical minimum: $99–$150",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Count what you will touch. French panes, storms, skylights, and post-construction film should never ride free on a standard pane rate. Add a story multiplier when ladders, poles, or roof access slow the crew.",
          "Hard-water restoration is a specialty line. If you need a razor, polish, or dedicated compound, price it per affected pane.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "Window cleaners often undercharge because the glass “doesn’t look that dirty” until screens, tracks, and interior sills are included.",
        ],
        bullets: [
          "Quoting interiors and exteriors at the same rushed rate",
          "Cleaning screens and tracks without listing them",
          "Skipping a post-construction multiplier",
          "Doing third-story work at first-story prices",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Screens, tracks, mirrors, hard-water removal, and gutter-face brightening turn a glass-only visit into a full exterior detail. Recurring quarterly or biannual plans keep the route dense.",
        ],
      },
    ],
  },
  "gutter-cleaning": {
    slug: "gutter-cleaning",
    path: "/guides/gutter-cleaning-pricing",
    title: "Gutter Cleaning Pricing Guide (2026)",
    description:
      "2026 gutter cleaning prices per linear foot, story multipliers, downspout flushing, guard handling, and repair upsells.",
    intro:
      "Gutter cleaning is a linear-foot trade with a safety premium. Measure the runs, count downspouts, and charge for height, debris load, and guards instead of guessing a whole-house number.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Most residential gutter jobs are priced per linear foot with a minimum. Two-story homes and packed debris belong at the top of the range.",
        ],
        bullets: [
          "Standard cleaning: about $1.00–$2.00 per linear foot",
          "Downspout flush: about $8–$15 each, or included with a clear policy",
          "Guard removal and reinstall: about $0.40–$0.80 per linear foot extra",
          "Typical minimum: $125–$175",
          "Two-story multiplier: often 15–25% above one-story work",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Walk or satellite-measure the gutter runs. Note inside corners, steep pitch, and whether debris is dry leaves or compacted sludge. Flush every downspout and say so on the quote.",
          "If hangers are loose or joints leak, offer a minor repair line instead of doing unpaid punch-list work.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "Gutter jobs go sideways when the crew discovers guards, clogs, or a third story after the price is already promised.",
        ],
        bullets: [
          "Not charging extra to remove and reinstall guards",
          "Leaving downspout clogs as “we’ll see when we get there”",
          "Using a one-story rate on a tall colonial",
          "Hauling heavy debris with no disposal fee",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Gutter brightening, downspout extensions, minor resealing, guard installs, and a prepaid second seasonal visit are natural add-ons. Pair gutter work with a roof blow-off when valleys are loaded.",
        ],
      },
    ],
  },
  "roof-soft-wash": {
    slug: "roof-soft-wash",
    path: "/guides/roof-soft-wash-pricing",
    title: "Roof Soft Wash Pricing Guide (2026)",
    description:
      "2026 roof soft wash prices per square foot, moss treatment, chemical cost, pitch multipliers, and deposit guidance.",
    intro:
      "Roof soft washing is slower, wetter, and riskier than a driveway rinse. Price the roof type, moss load, pitch, chemicals, and plant protection as first-class line items.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Asphalt shingle roofs are the volume product. Tile, slate, metal, and steep pitches need their own rates.",
        ],
        bullets: [
          "Asphalt shingle soft wash: about $0.30–$0.50 per sq ft",
          "Tile / slate / specialty: about $0.45–$0.70 per sq ft",
          "Manual moss removal: about $0.25–$0.45 per affected sq ft",
          "Post-treatment inhibitor: about $0.06–$0.12 per sq ft",
          "Typical minimum: $300–$450",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Use roof square footage, not the home’s living area. Add severity, height, and pitch multipliers. Budget sodium hypochlorite, surfactant, plant rinse, and pump wear before you quote.",
          "A 25–30% deposit is reasonable. Weather delays and chemical setup make last-minute cancellations expensive.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "Roof work loses money when operators copy house-wash rates or skip plant protection.",
        ],
        bullets: [
          "Using high pressure on shingles to “save time”",
          "Ignoring steep-pitch safety and extra crew time",
          "Underestimating chemical cost on large roofs",
          "Leaving moss treatment and inhibitor as free extras",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Inhibitor treatments, zinc strips, gutter cleaning after the wash, and an annual touch-up visit protect the result and create repeat revenue.",
        ],
      },
    ],
  },
  "house-cleaning": {
    slug: "house-cleaning",
    path: "/guides/house-cleaning-pricing",
    title: "House Cleaning Pricing Guide (2026)",
    description:
      "2026 house cleaning prices for standard, deep, and move-out visits, plus recurring discounts and add-on menus.",
    intro:
      "House cleaning quotes work when the first visit, the recurring visit, and the add-on menu are priced separately. Condition and clutter change labor hours more than square footage alone.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Independents often mix a living-area rate with room charges. Markets vary, but these ranges are a practical 2026 starting point.",
        ],
        bullets: [
          "Standard clean, 3 bed / 2 bath: about $160–$280",
          "Deep clean: typically 30–50% above standard",
          "Move-out / post-renovation: typically 50–70% above standard",
          "Inside oven or fridge: about $25–$40 each",
          "Typical minimum: $110–$150",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Ask for square footage, bedroom and bath count, pets, and last professional clean. Price the first visit as a reset if the home is not already maintained. Then offer weekly, bi-weekly, or monthly rates.",
          "Keep oven, fridge, cabinets, interior windows, and laundry as optional lines so a maintenance client can add them without rewriting the whole quote.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "Hourly guessing feels flexible until a heavy first clean runs long and the recurring rate never recovers the loss.",
        ],
        bullets: [
          "Charging a recurring rate for a first-time deep clean",
          "Ignoring pets, dishes, and clutter",
          "Including inside appliances in every visit",
          "Discounting weekly service below labor cost",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Baseboard detailing, interior windows, inside cabinets, and laundry are easy yeses on a first visit. Recurring clients buy consistency; sell the plan, not a one-off bargain.",
        ],
      },
    ],
  },
  "mobile-detailing": {
    slug: "mobile-detailing",
    path: "/guides/mobile-detailing-pricing",
    title: "Mobile Detailing Pricing Guide (2026)",
    description:
      "2026 mobile detailing package prices, SUV and truck multipliers, condition charges, and ceramic or odor upsells.",
    intro:
      "Mobile detailing quotes should separate a maintenance wash from a full detail, then adjust for vehicle size and soil. Travel, water, and power are part of the job cost, not a favor.",
    sections: [
      {
        heading: "2026 U.S. price ranges",
        paragraphs: [
          "Package names vary, but customers understand a maintenance visit versus a full interior and exterior detail.",
        ],
        bullets: [
          "Maintenance wash + interior vacuum, sedan: about $120–$180",
          "Full interior and exterior detail, sedan: about $250–$450",
          "SUV / truck uplift: often 15–35%",
          "Pet hair, engine bay, clay, or odor: about $40–$150 each",
          "Typical minimum: $95–$150",
        ],
      },
      {
        heading: "How to build the quote",
        paragraphs: [
          "Ask for year, make, size, third-row seating, pets, stains, and last detail. Apply condition and size multipliers to the core package. Keep ceramic, clay, and odor work as upgrades.",
          "Count travel miles and setup. A cheap ticket 25 miles away can erase the hour you thought you sold.",
        ],
      },
      {
        heading: "Common pricing mistakes",
        paragraphs: [
          "Detailers lose margin when every vehicle is treated like a clean sedan in the driveway.",
        ],
        bullets: [
          "One price for sedans, SUVs, and work trucks",
          "Doing pet hair or sand extraction for free",
          "Skipping a heavily soiled multiplier",
          "Not charging for a second vehicle on the same visit",
        ],
      },
      {
        heading: "Upsells that raise the ticket",
        paragraphs: [
          "Engine bay cleaning, headlight restoration, clay, odor treatment, and ceramic sealant are visible upgrades. Present them as Better and Best packages so the customer chooses a higher ticket.",
        ],
      },
    ],
  },
};
