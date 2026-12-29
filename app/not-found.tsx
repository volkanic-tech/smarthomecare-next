import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Smart Home Care Services",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-gradient-to-br from-[#f6f6f6] via-white to-[#f6f6f6] pt-32 pb-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a9fe1]/10 rounded-full mb-6">
          <Compass className="text-[#0a9fe1]" size={16} />
          <span className="text-sm font-semibold text-[#0a9fe1]">
            404 — PAGE NOT FOUND
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-[#f370ae] mb-5">
          Page Not <span className="text-[#0a9fe1]">Found</span>
        </h1>
        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
          Sorry, we couldn&apos;t find the page you were looking for. It may
          have been moved or updated. Explore our services or reach out to our
          Tasmanian team below.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#0a9fe1] hover:bg-[#0883bb] text-white px-8 py-4 rounded-full font-bold text-base shadow-lg transition-all hover:scale-105"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0a9fe1] border-2 border-[#0a9fe1] hover:bg-[#0a9fe1] hover:text-white px-8 py-4 rounded-full font-bold text-base transition-all"
          >
            <Phone size={18} />
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
