import type { Metadata } from "next";
import { CalculatorRoute } from "@/components/CalculatorRoute";
import { getCalculator } from "@/lib/calculators";

const config = getCalculator("roof-soft-wash");

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
};

export default function Page() {
  return <CalculatorRoute slug="roof-soft-wash" />;
}
