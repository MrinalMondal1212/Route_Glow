import {
  BusFront,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const FLEET_LINKS = [
  "Mini Bus (15-20 seats)",
  "Standard Coach (30-35 seats)",
  "Luxury Coach (40-50 seats)",
  "Sleeper Coach (40-50 seats)",
];

const SERVICE_LINKS = [
  "Wedding Transport",
  "Destination Travel",
  "Tour Packages",
  "Daily Commute Ride",
];

const COMPANY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Explore Buses", to: "/buses" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
];

const TRUST_ITEMS = [
  { icon: Shield, label: "100% Safe & Insured" },
  { icon: CreditCard, label: "Secure Payment" },
  { icon: Check, label: "Free Cancellation" },
  { icon: Users, label: "12,000+ Happy Clients" },
  { icon: Clock, label: "On-Time Guarantee" },
];

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-neutral-800/80 pt-16 pb-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Socials */}
          <div className="space-y-5">
            <NavLink to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1DB954] flex justify-center items-center rounded-xl text-black">
                <BusFront size={22} strokeWidth={2.5} />
              </div>
              <span className="text-white text-2xl font-extrabold tracking-tight">
                Route<span className="text-[#1DB954]">Glow</span>
              </span>
            </NavLink>

            <p className="text-sm text-[#B3B3B3] leading-relaxed">
              Premium bus charter and intercity ticket services since 2016.
              Serving 50+ cities with a modern fleet of 500+ vehicles. Safe,
              comfortable, and always on time.
            </p>

            <div>
              <p className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
                  (Icon, idx) => (
                    <a
                      key={idx}
                      href="#social"
                      onClick={(e) => e.preventDefault()}
                      className="w-10 h-10 rounded-full border border-neutral-800 bg-[#181818] text-[#B3B3B3] hover:text-black hover:bg-[#1DB954] hover:border-[#1DB954] flex justify-center items-center transition-colors"
                    >
                      <Icon size={16} />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Fleet & Services */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-bold text-base mb-3">Our Fleet</h3>
              <ul className="space-y-2.5 text-sm text-[#B3B3B3]">
                {FLEET_LINKS.map((item) => (
                  <li key={item}>
                    <NavLink
                      to="/buses"
                      className="flex items-center gap-2 hover:text-[#1DB954] transition-colors"
                    >
                      <ChevronRight size={15} className="text-[#1DB954]" />
                      <span>{item}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-base mb-3">Services</h3>
              <ul className="space-y-2.5 text-sm text-[#B3B3B3]">
                {SERVICE_LINKS.map((item) => (
                  <li key={item}>
                    <NavLink
                      to="/services"
                      className="flex items-center gap-2 hover:text-[#1DB954] transition-colors"
                    >
                      <ChevronRight size={15} className="text-[#1DB954]" />
                      <span>{item}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-white font-bold text-base mb-3">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#B3B3B3]">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    className="flex items-center gap-2 hover:text-[#1DB954] transition-colors"
                  >
                    <ChevronRight size={15} className="text-[#1DB954]" />
                    <span>{link.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Card */}
          <div>
            <h3 className="text-white font-bold text-base mb-3">Contact Us</h3>
            <div className="bg-[#181818] border border-neutral-800/80 p-5 rounded-xl space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-[#1DB954]/15 rounded-lg flex justify-center items-center shrink-0 mt-0.5">
                  <MapPin className="text-[#1DB954]" size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    Head Office
                  </p>
                  <p className="text-xs text-[#B3B3B3] mt-1 leading-relaxed">
                    1250 Charter Blvd, Suite 400, New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-[#1DB954]/15 rounded-lg flex justify-center items-center shrink-0 mt-0.5">
                  <Phone className="text-[#1DB954]" size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    24/7 Hotline
                  </p>
                  <p className="text-xs text-[#B3B3B3] mt-1">
                    +91 7548034453
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-[#1DB954]/15 rounded-lg flex justify-center items-center shrink-0 mt-0.5">
                  <Mail className="text-[#1DB954]" size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    Email Us
                  </p>
                  <p className="text-xs text-[#B3B3B3] mt-1 break-all">
                    mrinalmondal9883@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-12 bg-[#181818] border border-neutral-800/80 rounded-xl px-6 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2.5 text-xs font-semibold text-[#B3B3B3]"
            >
              <Icon size={17} className="text-[#1DB954] shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6A6A6A]">
          <p>© {new Date().getFullYear()} RouteGlow. All rights reserved.</p>
          <p>Safe, comfortable & reliable journeys across India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;