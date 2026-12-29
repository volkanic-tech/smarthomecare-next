import type { Metadata } from "next";
import Link from "next/link";
import { Compass, ArrowRight, FileCode2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Sitemap | Smart Home Care Services",
  description:
    "Browse all pages, aged care services, Tasmanian service areas, and legal information on the Smart Home Care Services website.",
  alternates: {
    canonical: "/sitemap",
  },
};

export default function HtmlSitemapPage() {
  const mainPages = [
    {
      name: "Home",
      href: "/",
      description:
        "Overview of Smart Home Care Services across Tasmania and our Trilogy Care partnership.",
    },
    {
      name: "About Us",
      href: "/about",
      description:
        "Our Tasmanian story, core values, mission, and commitment to empowering independence.",
    },
    {
      name: "Our Services",
      href: "/services",
      description:
        "Explore all nine tailored in-home aged care and domestic support services.",
    },
    {
      name: "Home Care Packages (HCP)",
      href: "/home-care-packages",
      description:
        "Package levels 1–4, quarterly funding guide, Trilogy Care partnership, and how to get started.",
    },
    {
      name: "Service Areas",
      href: "/areas",
      description:
        "Coverage across North-West Tasmania, Northern Tasmania, and Southern Tasmania.",
    },
    {
      name: "Contact Us",
      href: "/contact",
      description:
        "Book a free in-home consultation, call our local office, or send a direct enquiry.",
    },
  ];

  const services = [
    { name: "Home Safety & Maintenance", href: "/services#home-safety" },
    { name: "Personal Care Support", href: "/services#personal-care" },
    { name: "Assisted Transport", href: "/services#transport" },
    { name: "Garden & Outdoor Care", href: "/services#garden" },
    { name: "Home Cleaning", href: "/services#cleaning" },
    { name: "Social Companionship", href: "/services#companionship" },
    { name: "Linen & Laundry Care", href: "/services#laundry" },
    { name: "Meal Preparation", href: "/services#meals" },
    { name: "Shopping & Errands", href: "/services#shopping" },
  ];

  const legalPages = [
    {
      name: "Privacy Policy",
      href: "/privacy",
      description:
        "How we collect, store, and protect personal and health information.",
    },
    {
      name: "Terms & Conditions",
      href: "/terms",
      description: "Website terms of use and service disclaimers.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-[#f6f6f6] pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0a9fe1]/10 to-[#f370ae]/10 rounded-full mb-6">
            <Compass className="text-[#0a9fe1]" size={16} />
            <span className="text-sm font-semibold bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] bg-clip-text text-transparent">
              SITE DIRECTORY
            </span>
          </div>
          <h1 className="text-[#f370ae] text-4xl md:text-6xl font-bold mb-5">
            Website <span className="text-[#0a9fe1]">Sitemap</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Quickly find any page, service, or policy across Smart Home Care
            Services.
          </p>
        </div>
      </section>

      {/* Sitemap Links */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl space-y-12">
          {/* Main Pages */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">
              Main Pages
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainPages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group bg-[#f8fbff] hover:bg-white rounded-2xl p-6 border border-blue-100/70 hover:border-[#0a9fe1] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#0a9fe1] group-hover:text-[#f370ae] transition-colors flex items-center justify-between mb-2">
                      {page.name}
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {page.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Care Services */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">
              In-Home Care Services
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex items-center justify-between bg-white rounded-xl px-5 py-4 border border-gray-100 hover:border-[#f370ae] shadow-sm hover:shadow transition-all"
                >
                  <span className="font-semibold text-gray-800 group-hover:text-[#0a9fe1] transition-colors text-sm">
                    {service.name}
                  </span>
                  <ArrowRight
                    size={15}
                    className="text-gray-400 group-hover:text-[#f370ae] group-hover:translate-x-1 transition-all shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Legal & Technical */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5 pb-2 border-b border-gray-100">
                Legal &amp; Policies
              </h2>
              <div className="space-y-4">
                {legalPages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className="group block bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#0a9fe1] shadow-sm hover:shadow-md transition-all"
                  >
                    <h3 className="font-bold text-gray-900 group-hover:text-[#0a9fe1] transition-colors flex items-center justify-between mb-1">
                      {page.name}
                      <ArrowRight size={16} />
                    </h3>
                    <p className="text-sm text-gray-600">{page.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5 pb-2 border-b border-gray-100">
                Search Engine Resources
              </h2>
              <a
                href="/sitemap.xml"
                className="group block bg-[#fff9fb] rounded-2xl p-5 border border-pink-100 hover:border-[#f370ae] shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-[#f370ae]/10 text-[#f370ae] flex items-center justify-center">
                    <FileCode2 size={18} />
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-[#f370ae] transition-colors">
                    XML Sitemap (/sitemap.xml)
                  </h3>
                </div>
                <p className="text-sm text-gray-600">
                  Structured XML sitemap used by Google and other search engines
                  to index our pages.
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
