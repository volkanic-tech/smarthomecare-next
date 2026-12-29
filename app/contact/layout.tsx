import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Smart Home Care Services",
  description:
    "Contact Smart Home Care Services in Devonport, Tasmania for a free in-home consultation. Call 0403 103 555 or send an enquiry online.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
