import type { Metadata } from "next";
import { CalculatorRoute } from "@/components/CalculatorRoute";
import { getCalculator } from "@/lib/calculators";

const config = getCalculator("gutter-cleaning");

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
};

export default function Page() {
  return <CalculatorRoute slug="gutter-cleaning" />;
}
