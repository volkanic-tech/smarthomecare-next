import Link from "next/link";
import Image from "next/image";
import Logo from "../../public/Logo.png";
import {
  Facebook,
  Mail,
  Phone,
  MapPin,
  Send,
  Award,
  Shield,
  Clock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f6f6f6] to-white"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#0a9fe1]/5 to-[#f370ae]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#f370ae]/5 to-[#0a9fe1]/5 rounded-full blur-3xl"></div>

      <div className="relative">
        {/* Newsletter Section */}
        <div className="border-b border-gray-200">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0a9fe1]/10 to-[#f370ae]/10 px-4 py-2 rounded-full mb-4">
                <Award className="text-[#0a9fe1]" size={18} />
                <span className="text-sm font-semibold bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] bg-clip-text text-transparent">
                  Trilogy Care Partnership Notice
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">
                Maximise Your Home Care Package
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                We proudly partner with Trilogy Care, Australia&apos;s leading
                Home Care Package (HCP) management provider. Enjoy low
                management fees, greater flexibility, and more hours of direct,
                high-quality local care.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto justify-center">
                <Link
                  href="/home-care-packages"
                  className="bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] text-white px-8 py-3.5 rounded-full font-semibold hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Learn More About HCP</span>
                  <Send
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
            {/* Company Info - Spans 4 columns on large screens */}
            <div className="lg:col-span-4">
              <Link href="/" className="flex items-center space-x-3 mb-6 group">
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg bg-white p-1 group-hover:scale-110 transition-transform">
                  <Image
                    src={Logo}
                    alt="Smart Home Care Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-[#0a9fe1] to-[#f370ae] bg-clip-text text-transparent">
                    Smart Home Care
                  </h3>
                  <p className="text-xs text-gray-600 font-medium">
                    Empowering Independence, Enriching Lives
                  </p>
                </div>
              </Link>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                At Smart Home Care Services, we believe that growing older
                should never mean giving up independence, dignity, or the
                comfort of home. We are dedicated to providing compassionate,
                reliable, and tailored home care across Tasmania.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-100">
                  <Shield className="text-[#0a9fe1]" size={16} />
                  <span className="text-xs font-semibold text-gray-700">
                    100% Tasmanian Local
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-100">
                  <Clock className="text-[#f370ae]" size={16} />
                  <span className="text-xs font-semibold text-gray-700">
                    Tailored Care Plans
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  {
                    icon: Facebook,
                    href: "https://www.facebook.com/share/19JW1Nn8H8/",
                    label: "Facebook",
                  },
                  // { icon: Instagram, href: "#", label: "Instagram" },
                  // { icon: Twitter, href: "#", label: "Twitter" },
                  // { icon: Linkedin, href: "#", label: "LinkedIn" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-gradient-to-r hover:from-[#0a9fe1] hover:to-[#f370ae] hover:border-transparent transition-all hover:scale-110"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-lg font-bold text-gray-900 mb-4 relative inline-block">
                Quick Links
                <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-[#0a9fe1] to-[#f370ae]"></span>
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about" },
                  { name: "Home Care Packages", href: "/home-care-packages" },
                  { name: "Service Areas", href: "/areas" },
                  { name: "Contact Us", href: "/contact" },
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-[#0a9fe1] transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-[#0a9fe1] transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-bold text-gray-900 mb-4 relative inline-block">
                Our Services
                <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-[#0a9fe1] to-[#f370ae]"></span>
              </h4>
              <ul className="space-y-3">
                {[
                  {
                    name: "Home Safety & Maintenance",
                    href: "/services#home-safety",
                  },
                  {
                    name: "Personal Care Support",
                    href: "/services#personal-care",
                  },
                  { name: "Assisted Transport", href: "/services#transport" },
                  { name: "Garden & Outdoor Care", href: "/services#garden" },
                  { name: "Home Cleaning", href: "/services#cleaning" },
                  {
                    name: "Social Companionship",
                    href: "/services#companionship",
                  },
                  { name: "Linen & Laundry Care", href: "/services#laundry" },
                  { name: "Meal Preparation", href: "/services#meals" },
                  { name: "Shopping & Errands", href: "/services#shopping" },
                ].map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      className="text-gray-600 hover:text-[#0a9fe1] transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-[#0a9fe1] transition-colors"></span>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-bold text-gray-900 mb-4 relative inline-block">
                Get In Touch
                <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-[#0a9fe1] to-[#f370ae]"></span>
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:0403103555"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0a9fe1]/10 to-[#f370ae]/10 flex items-center justify-center group-hover:from-[#0a9fe1] group-hover:to-[#f370ae] transition-all flex-shrink-0">
                      <Phone
                        size={18}
                        className="text-[#0a9fe1] group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">
                        Call Us Now
                      </p>
                      <p className="font-semibold text-gray-900 group-hover:text-[#0a9fe1] transition-colors">
                        0403 103 555
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@smartcareservices.com.au"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0a9fe1]/10 to-[#f370ae]/10 flex items-center justify-center group-hover:from-[#0a9fe1] group-hover:to-[#f370ae] transition-all flex-shrink-0">
                      <Mail
                        size={18}
                        className="text-[#f370ae] group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Email Us</p>
                      <p className="font-semibold text-gray-900 group-hover:text-[#0a9fe1] transition-colors break-all">
                        info@smartcareservices.com.au
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0a9fe1]/10 to-[#f370ae]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-[#0a9fe1]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Location</p>
                      <p className="font-semibold text-gray-900">Head Office</p>
                      <p className="text-xs text-gray-500 mt-1">
                        45 Forbes St, Devonport TAS 7310
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-200/80">
            <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 text-center md:text-left">
              <p className="whitespace-nowrap text-[clamp(10px,2.9vw,14px)] md:text-sm text-gray-500 font-medium tracking-tight sm:tracking-normal">
                &copy; {new Date().getFullYear()} Smart Home Care Services. All
                rights reserved.
              </p>
              <nav
                aria-label="Legal"
                className="flex items-center justify-center gap-2 sm:gap-3"
              >
                <Link
                  href="/privacy"
                  className="whitespace-nowrap text-xs sm:text-sm font-medium text-gray-600 hover:text-[#0a9fe1] bg-white/80 hover:bg-[#0a9fe1]/5 px-3.5 py-1.5 rounded-full border border-gray-200/80 hover:border-[#0a9fe1]/30 transition-all shadow-xs"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="whitespace-nowrap text-xs sm:text-sm font-medium text-gray-600 hover:text-[#0a9fe1] bg-white/80 hover:bg-[#0a9fe1]/5 px-3.5 py-1.5 rounded-full border border-gray-200/80 hover:border-[#0a9fe1]/30 transition-all shadow-xs"
                >
                  Terms &amp; Conditions
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
