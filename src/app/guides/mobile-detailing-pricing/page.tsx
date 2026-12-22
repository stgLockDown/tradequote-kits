import type { Metadata } from "next";
import { GuideRoute } from "@/components/GuideRoute";
import { guides } from "@/lib/guides";

const guide = guides["mobile-detailing"];

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
};

export default function Page() {
  return <GuideRoute slug="mobile-detailing" />;
}
