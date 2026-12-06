import type { Metadata } from "next";
import { caseStudies } from "@/lib/case-studies";
import { VHSShelf } from "@/components/VHSShelf";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Case studies from Simph Tech - brand identities, websites, and digital solutions for ambitious companies across Africa.",
};

export default function WorkPage() {
  return <VHSShelf studies={caseStudies} />;
}
