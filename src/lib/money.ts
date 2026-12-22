export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function money(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number.isFinite(value) ? value : 0);
}

export function pct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function num(value: string, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
