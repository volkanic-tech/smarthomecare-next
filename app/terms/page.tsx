import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  Scale,
  ShieldAlert,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions | Smart Home Care Services",
  description:
    "Read the Website Terms and Conditions for Smart Home Care Services Pty Ltd in Tasmania, Australia.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-[#f6f6f6] pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0a9fe1]/10 to-[#f370ae]/10 rounded-full mb-6">
            <Scale className="text-[#0a9fe1]" size={16} />
            <span className="text-sm font-semibold bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] bg-clip-text text-transparent">
              WEBSITE TERMS OF USE
            </span>
          </div>
          <h1 className="text-[#f370ae] text-4xl md:text-6xl font-bold mb-5">
            Terms &amp; <span className="text-[#0a9fe1]">Conditions</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Please read these Terms and Conditions carefully before using the
            Smart Home Care Services website.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: December 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl space-y-8">
          <div className="bg-[#f8fbff] rounded-3xl p-8 border border-blue-100/70">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              This website (
              <Link
                href="/"
                className="text-[#0a9fe1] hover:underline font-medium"
              >
                smartcareservices.com.au
              </Link>
              ) is owned and operated by{" "}
              <strong>Smart Home Care Services Pty Ltd</strong> (&ldquo;we&rdquo;,
              &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing or using
              this website, you agree to be bound by these Terms and Conditions
              and our{" "}
              <Link
                href="/privacy"
                className="text-[#0a9fe1] hover:underline font-medium"
              >
                Privacy Policy
              </Link>
              . If you do not agree with these terms, please refrain from using
              this website.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a9fe1]/10 flex items-center justify-center text-[#0a9fe1]">
                <FileText size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                2. General Information &amp; Service Agreements
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The content on this website is provided for general informational
              purposes about our in-home aged care services, service areas
              across Tasmania, and Home Care Package (HCP) support options. It
              does not constitute medical, clinical, financial, or legal advice.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Submitting an enquiry or requesting a consultation via our website
              does not create a binding care agreement. All actual care
              services, schedules, fees, and Home Care Package arrangements are
              governed by a separate written service agreement tailored to your
              individual care plan.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Home Care Package Estimates &amp; Partnerships
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Any funding figures, quarterly budgets, or estimated care hours
              displayed on our{" "}
              <Link
                href="/home-care-packages"
                className="text-[#0a9fe1] hover:underline font-medium"
              >
                Home Care Packages
              </Link>{" "}
              page are indicative guides only. Actual government subsidies,
              applicable fees, and available care hours depend on current
              Australian Government aged care funding rates, eligibility
              assessments, and your individual package management agreement
              (including packages managed in partnership with Trilogy Care).
            </p>
            <p className="text-gray-700 leading-relaxed">
              We strive to keep all website details accurate and up to date,
              however service availability in specific Tasmanian suburbs may
              vary and should be confirmed directly with our local care team.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Acceptable Website Use
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              When using our website and contact forms, you agree that you will
              not:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              <li>
                Use the website for any unlawful, fraudulent, or harmful
                purpose.
              </li>
              <li>
                Submit false, misleading, or unauthorised personal details
                through our contact form.
              </li>
              <li>
                Attempt to disrupt, interfere with, scrape, or gain unauthorised
                access to our website, servers, or systems.
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Intellectual Property
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Unless otherwise indicated, all text, graphics, logos, design
              elements, and content on this website are the property of Smart
              Home Care Services Pty Ltd or used under licence (such as partner
              branding). You may view and print pages for personal,
              non-commercial reference, but you must not reproduce, republish,
              or commercially exploit any content without our prior written
              permission.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#f370ae]/10 flex items-center justify-center text-[#f370ae]">
                <ExternalLink size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                6. Third-Party Links
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Our website may include links to external websites (such as Google
              Maps, social media platforms, or partner resources) for your
              convenience. We do not control and are not responsible for the
              content, availability, or privacy practices of third-party
              websites.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a9fe1]/10 flex items-center justify-center text-[#0a9fe1]">
                <ShieldAlert size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                7. Limitation of Liability
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nothing in these Terms and Conditions excludes, restricts, or
              modifies any consumer guarantees, rights, or remedies you may have
              under the <strong>Australian Consumer Law</strong> or other
              applicable legislation that cannot be lawfully excluded.
            </p>
            <p className="text-gray-700 leading-relaxed">
              To the extent permitted by law, Smart Home Care Services Pty Ltd
              is not liable for any indirect, incidental, or consequential loss
              arising out of your access to, use of, or inability to use this
              website, or any temporary interruption to website availability.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Changes to These Terms &amp; Governing Law
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may update these Terms and Conditions from time to time by
              publishing the revised version on this page. Continued use of the
              website after changes are posted constitutes acceptance of the
              updated terms.
            </p>
            <p className="text-gray-700 leading-relaxed">
              These Terms and Conditions are governed by the laws of{" "}
              <strong>Tasmania, Australia</strong>, and any disputes are subject
              to the non-exclusive jurisdiction of the courts of Tasmania.
            </p>
          </div>

          {/* Contact Box */}
          <div className="bg-gradient-to-br from-[#0a9fe1] to-[#0883bb] rounded-3xl p-8 md:p-10 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-3">9. Contact Us</h2>
            <p className="text-white/90 mb-6 leading-relaxed">
              If you have any questions about these Terms and Conditions or our
              services, please get in touch with our Tasmanian team:
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Phone
                  </p>
                  <a
                    href="tel:0403103555"
                    className="font-bold hover:underline"
                  >
                    0403 103 555
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Email
                  </p>
                  <a
                    href="mailto:info@smartcareservices.com.au"
                    className="font-bold hover:underline break-all text-sm"
                  >
                    info@smartcareservices.com.au
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Head Office
                  </p>
                  <p className="font-bold text-sm">
                    45 Forbes St, Devonport TAS 7310
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
