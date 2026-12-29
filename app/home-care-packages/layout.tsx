import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Care Packages (HCP) | Smart Home Care Services",
  description:
    "Maximise your Home Care Package funding in Tasmania through our partnership with Trilogy Care. View Level 1–4 quarterly budgets and care hours.",
  alternates: {
    canonical: "/home-care-packages",
  },
};

export default function HomeCarePackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
