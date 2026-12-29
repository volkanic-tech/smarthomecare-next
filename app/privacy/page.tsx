import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  FileText,
  Cookie,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Smart Home Care Services",
  description:
    "Learn how Smart Home Care Services Pty Ltd collects, stores, uses, and protects your personal and health information in accordance with Australian Privacy Principles.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-[#f6f6f6] pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0a9fe1]/10 to-[#f370ae]/10 rounded-full mb-6">
            <ShieldCheck className="text-[#0a9fe1]" size={16} />
            <span className="text-sm font-semibold bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] bg-clip-text text-transparent">
              PRIVACY &amp; DATA PROTECTION
            </span>
          </div>
          <h1 className="text-[#f370ae] text-4xl md:text-6xl font-bold mb-5">
            Privacy <span className="text-[#0a9fe1]">Policy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Smart Home Care Services Pty Ltd is committed to protecting the
            privacy, dignity, and confidentiality of our clients, families,
            carers, and website visitors across Tasmania.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: December 2026
          </p>
        </div>
      </section>

      {/* Main Policy Content */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl space-y-8">
          {/* Introduction */}
          <div className="bg-[#f8fbff] rounded-3xl p-8 border border-blue-100/70">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              1. Our Commitment to Your Privacy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Smart Home Care Services Pty Ltd (&ldquo;Smart Home Care
              Services&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) respects your privacy and handles personal and
              health information in accordance with the{" "}
              <strong>Privacy Act 1988 (Cth)</strong> and the{" "}
              <strong>Australian Privacy Principles (APPs)</strong>, as well as
              applicable aged care standards and Tasmanian health privacy
              obligations. This Privacy Policy explains how we collect, use,
              store, and disclose your information when you use our website (
              <Link
                href="/"
                className="text-[#0a9fe1] hover:underline font-medium"
              >
                smartcareservices.com.au
              </Link>
              ) or engage our in-home care services.
            </p>
          </div>

          {/* Collection of Personal Information */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a9fe1]/10 flex items-center justify-center text-[#0a9fe1]">
                <FileText size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                2. Collection of Personal Information
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              We collect personal information that is reasonably necessary to
              respond to enquiries, arrange consultations, and deliver safe,
              personalised in-home aged care services. Depending on how you
              interact with us, this may include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              <li>
                Your full name, residential address, email address, and phone
                number.
              </li>
              <li>
                Details of family members, representatives, carers, or emergency
                contacts nominated by you.
              </li>
              <li>
                Information submitted through our website contact forms, phone
                calls, emails, or in-home consultations.
              </li>
              <li>
                Home Care Package (HCP) level, My Aged Care referral details,
                funding preferences, and billing information.
              </li>
              <li>
                Employment application details (such as qualifications, police
                checks, and references) if you apply to join our care team.
              </li>
            </ul>
          </div>

          {/* Collection and Handling of Health Information */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#f370ae]/10 flex items-center justify-center text-[#f370ae]">
                <UserCheck size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                3. Collection &amp; Handling of Sensitive &amp; Health Information
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Because we provide in-home aged care and personal support, we may
              collect sensitive information—particularly{" "}
              <strong>health information</strong>—with your consent (or the
              consent of your authorised representative), or as otherwise
              permitted by law. This may include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4">
              <li>
                Medical history, mobility needs, dietary requirements,
                allergies, and medication support instructions.
              </li>
              <li>
                Aged Care Assessment Team (ACAT) assessments, individual care
                plans, risk assessments, and progress notes.
              </li>
              <li>
                Contact details for your general practitioner (GP), allied
                health professionals, or hospital discharge teams.
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Health information is treated with the highest level of
              confidentiality and is accessed strictly by authorised staff and
              care coordinators who need it to provide safe, effective care.
            </p>
          </div>

          {/* Use and Disclosure */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Use &amp; Disclosure of Personal Information
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use and disclose your personal and health information only for
              the primary purpose for which it was collected, or for a closely
              related purpose you would reasonably expect, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4">
              <li>
                Responding to your enquiries and scheduling free in-home
                consultations.
              </li>
              <li>
                Developing, delivering, and reviewing tailored in-home care
                plans and support rosters.
              </li>
              <li>
                Coordinating Home Care Package administration and invoicing with
                your chosen package management partner (such as Trilogy Care),
                where authorised by you.
              </li>
              <li>
                Communicating with your nominated family members, advocates, or
                healthcare professionals with your consent, or in a medical
                emergency to protect your health and safety.
              </li>
              <li>
                Meeting our legal, regulatory, insurance, and aged care quality
                reporting obligations in Australia.
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              We do <strong>not</strong> sell, rent, or trade your personal
              information to third-party marketers.
            </p>
          </div>

          {/* Data Protection and Storage */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a9fe1]/10 flex items-center justify-center text-[#0a9fe1]">
                <Lock size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                5. Data Protection, Security &amp; Storage
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              We take reasonable technical, physical, and administrative steps
              to safeguard personal and health information against misuse,
              interference, loss, unauthorised access, modification, or
              disclosure. These safeguards include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4">
              <li>
                Secure HTTPS encryption for all data transmitted through our
                website.
              </li>
              <li>
                Role-based access controls and password-protected digital
                systems restricted to authorised personnel.
              </li>
              <li>
                Confidentiality agreements and privacy training for our support
                workers and administrative staff.
              </li>
              <li>
                Secure storage and destruction or de-identification of records
                once they are no longer required under Australian legal and aged
                care record-keeping obligations.
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              While we primarily store client records in Australia, some website
              and analytics service providers (such as Google) may process
              non-clinical website usage data on servers located overseas in
              accordance with their respective privacy safeguards.
            </p>
          </div>

          {/* Cookies and Website Tracking */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#f370ae]/10 flex items-center justify-center text-[#f370ae]">
                <Cookie size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                6. Cookies &amp; Website Tracking
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our website uses cookies and analytics technologies—including{" "}
              <strong>Google Analytics (GA4)</strong>—to understand how visitors
              use our website (such as pages viewed, approximate location,
              device type, and referring links). This helps us improve our
              website performance and make information easier to find.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Cookies used for analytics do not store your clinical care records
              or contact form messages. You can manage, restrict, or disable
              cookies at any time through your web browser settings, or opt out
              of Google Analytics using Google&apos;s browser opt-out add-on.
            </p>
          </div>

          {/* Access and Correction */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Accessing &amp; Correcting Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You have the right to request access to the personal and health
              information we hold about you, and to ask us to correct any
              details that are inaccurate, out of date, incomplete, or
              misleading. To make a request, please contact us using the details
              below. We will verify your identity and respond within a
              reasonable timeframe in accordance with the Australian Privacy
              Principles.
            </p>
          </div>

          {/* Privacy Enquiries and Complaints */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a9fe1]/10 flex items-center justify-center text-[#0a9fe1]">
                <AlertCircle size={20} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                8. Privacy Enquiries &amp; Complaints
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, or if you
              believe we have not handled your personal or health information in
              accordance with Australian privacy laws, please contact our
              Privacy Officer directly. We take all privacy concerns seriously,
              will acknowledge your enquiry promptly, and aim to resolve any
              complaint fairly and transparently.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you are not satisfied with our response, you may also escalate
              a privacy complaint to the{" "}
              <strong>
                Office of the Australian Information Commissioner (OAIC)
              </strong>{" "}
              at{" "}
              <a
                href="https://www.oaic.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0a9fe1] hover:underline font-medium"
              >
                www.oaic.gov.au
              </a>{" "}
              or by phone on 1300 363 992.
            </p>
          </div>

          {/* Contact Information Card */}
          <div className="bg-gradient-to-br from-[#0a9fe1] to-[#0883bb] rounded-3xl p-8 md:p-10 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-3">
              9. Business Contact Information
            </h2>
            <p className="text-white/90 mb-6 leading-relaxed">
              For privacy enquiries, access requests, or complaints, please
              contact Smart Home Care Services Pty Ltd:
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
