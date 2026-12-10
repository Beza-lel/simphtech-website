import type { Metadata } from "next";
import { VhsShelf } from "@/components/vhs-shelf";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  alternates: {
    canonical: "/work",
  },
  description:
    "Case studies from Simph Tech - brand identities, websites, and digital solutions for ambitious companies across Africa.",
  openGraph: {
    description:
      "Brand identities, websites, and digital solutions for ambitious companies across Africa.",
    title: "Our Work | Simph Tech",
    url: "/work",
  },
  title: "Our Work",
};

export default function WorkPage() {
  return <VhsShelf studies={caseStudies} />;
}
