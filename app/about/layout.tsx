import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Smart Home Care Services",
  description:
    "Learn about Smart Home Care Services Pty Ltd — a 100% Tasmanian local provider delivering compassionate, reliable in-home aged care.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
