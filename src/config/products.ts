export const BASE_PATH = "/tradequote-kits";
export const SITE_URL = "https://stglockdown.github.io/tradequote-kits";
export const CUTIT_URL = "https://cutit-production.up.railway.app";

export type TradeSlug =
  | "pressure-washing"
  | "window-cleaning"
  | "gutter-cleaning"
  | "roof-soft-wash"
  | "house-cleaning"
  | "mobile-detailing";

export type KitSlug = TradeSlug | "all-6-bundle";

export type Product = {
  slug: KitSlug;
  name: string;
  shortName: string;
  priceUsd: number;
  zipFile: string;
  paymentUrl: string;
  calculatorPath?: string;
  guidePath?: string;
  blurb: string;
};

export const TRADE_SLUGS: TradeSlug[] = [
  "pressure-washing",
  "window-cleaning",
  "gutter-cleaning",
  "roof-soft-wash",
  "house-cleaning",
  "mobile-detailing",
];

export const KIT_SLUGS: KitSlug[] = [...TRADE_SLUGS, "all-6-bundle"];

export const products: Record<KitSlug, Product> = {
  "pressure-washing": {
    slug: "pressure-washing",
    name: "Pressure Washing Quote Kit",
    shortName: "Pressure Washing",
    priceUsd: 15,
    zipFile: "pressure-washing-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/fZu6oI6zV84A3pu1F52kw00",
    calculatorPath: "/pressure-washing-calculator",
    guidePath: "/guides/pressure-washing-pricing",
    blurb:
      "Excel profit calculator, printable quote/invoice, 2026 pricing cheat sheet, and follow-up scripts for exterior washing jobs.",
  },
  "window-cleaning": {
    slug: "window-cleaning",
    name: "Window Cleaning Quote Kit",
    shortName: "Window Cleaning",
    priceUsd: 15,
    zipFile: "window-cleaning-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/dRm14of6r98E0dierR2kw01",
    calculatorPath: "/window-cleaning-calculator",
    guidePath: "/guides/window-cleaning-pricing",
    blurb:
      "Per-pane and per-window pricing, hard-water upsells, printable quotes, and review-request scripts for residential and storefront glass.",
  },
  "gutter-cleaning": {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning Quote Kit",
    shortName: "Gutter Cleaning",
    priceUsd: 15,
    zipFile: "gutter-cleaning-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/7sY7sMe2nckQf8cfvV2kw02",
    calculatorPath: "/gutter-cleaning-calculator",
    guidePath: "/guides/gutter-cleaning-pricing",
    blurb:
      "Linear-foot gutter pricing with story multipliers, downspout flush add-ons, repair upsells, and seasonal reactivation scripts.",
  },
  "roof-soft-wash": {
    slug: "roof-soft-wash",
    name: "Roof & Soft Washing Quote Kit",
    shortName: "Roof Soft Wash",
    priceUsd: 15,
    zipFile: "roof-soft-wash-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/eVq8wQ5vR5Wsd042J92kw03",
    calculatorPath: "/roof-soft-wash-calculator",
    guidePath: "/guides/roof-soft-wash-pricing",
    blurb:
      "Soft-wash roof pricing by square footage, moss severity, pitch, chemical cost, and plant-protection line items.",
  },
  "house-cleaning": {
    slug: "house-cleaning",
    name: "House Cleaning Quote Kit",
    shortName: "House Cleaning",
    priceUsd: 15,
    zipFile: "house-cleaning-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/9B67sM9M7esYe48bfF2kw04",
    calculatorPath: "/house-cleaning-calculator",
    guidePath: "/guides/house-cleaning-pricing",
    blurb:
      "Room-and-square-foot house cleaning quotes, deep vs. move-out multipliers, recurring frequency pricing, and add-on menus.",
  },
  "mobile-detailing": {
    slug: "mobile-detailing",
    name: "Mobile Detailing Quote Kit",
    shortName: "Mobile Detailing",
    priceUsd: 15,
    zipFile: "mobile-detailing-quote-kit.zip",
    paymentUrl: "https://buy.stripe.com/4gMeVecYj3Ok0di5Vl2kw05",
    calculatorPath: "/mobile-detailing-calculator",
    guidePath: "/guides/mobile-detailing-pricing",
    blurb:
      "Vehicle-size detailing packages, condition multipliers, ceramic and odor upsells, and a printable customer quote.",
  },
  "all-6-bundle": {
    slug: "all-6-bundle",
    name: "All-6 Trade Quote Kits Bundle",
    shortName: "All-6 Bundle",
    priceUsd: 29,
    zipFile: "all-6-trade-kits-bundle.zip",
    paymentUrl: "https://buy.stripe.com/5kQdRa4rNckQ3puerR2kw06",
    blurb:
      "Every trade kit in one download: six Excel calculators, six quote templates, six cheat sheets, and six follow-up script packs.",
  },
};

export function kitDownloadPath(zipFile: string): string {
  return `${BASE_PATH}/kits/${zipFile}`;
}

export function isKitSlug(value: string | null): value is KitSlug {
  return !!value && (KIT_SLUGS as string[]).includes(value);
}

export const tradeProducts = TRADE_SLUGS.map((slug) => products[slug]);
