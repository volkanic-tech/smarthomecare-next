import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Areas Across Tasmania | Smart Home Care Services",
  description:
    "Local Tasmanian aged care support across North-West Tasmania (Devonport & Burnie), Northern Tasmania (Launceston), and Southern Tasmania (Hobart).",
  alternates: {
    canonical: "/areas",
  },
};

export default function AreasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
