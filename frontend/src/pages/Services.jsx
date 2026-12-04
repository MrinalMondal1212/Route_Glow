import React from "react";
import {
  ArrowRight,
  Briefcase,
  BusFront,
  CalendarCheck,
  Check,
  Clock,
  Compass,
  HeartHandshake,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const SERVICES = [
  {
    id: 1,
    title: "Intercity Seat & Sleeper Booking",
    badge: "Daily Routes",
    icon: BusFront,
    description:
      "Reserve punctual A/C seater and sleeper tickets across major cities with live seat selection and instant e-tickets.",
    features: [
      "Live seat & berth selection",
      "Verified partner operators",
      "Instant SMS & email e-ticket",
    ],
    ctaLabel: "Explore Buses",
    to: "/buses",
  },
  {
    id: 2,
    title: "Wedding & Event Charter",
    badge: "Group Travel",
    icon: HeartHandshake,
    description:
      "Coordinate seamless guest transfers for weddings, receptions, and family celebrations with dedicated coaches.",
    features: [
      "Mini, standard & luxury coaches",
      "Custom pickup & drop schedules",
      "Experienced uniformed drivers",
    ],
    ctaLabel: "Book Charter",
    to: "/contact",
  },
  {
    id: 3,
    title: "Corporate & Staff Commute",
    badge: "Enterprise",
    icon: Briefcase,
    description:
      "Reliable daily office shuttles, offsites, and conference transfers designed around strict corporate timelines.",
    features: [
      "On-time dispatch guarantee",
      "Flexible hourly or daily plans",
      "Transparent monthly billing",
    ],
    ctaLabel: "Request Quote",
    to: "/contact",
  },
  {
    id: 4,
    title: "Holiday & Tour Packages",
    badge: "Getaways",
    icon: Compass,
    description:
      "Comfortable multi-day road trips to coastal spots, hill stations, and pilgrimage circuits with luggage space.",
    features: [
      "Spacious luggage compartments",
      "Route-familiar drivers",
      "All-inclusive trip options",
    ],
    ctaLabel: "View Routes",
    to: "/buses",
  },
  {
    id: 5,
    title: "Scheduled & Return Trips",
    badge: "Flexible",
    icon: CalendarCheck,
    description:
      "Plan round-trip itineraries and advance bookings ahead of peak weekends and festive travel seasons.",
    features: [
      "Advance seat blocking",
      "Easy rescheduling support",
      "Zero hidden booking fees",
    ],
    ctaLabel: "Plan Journey",
    to: "/buses",
  },
  {
    id: 6,
    title: "24/7 Trip Assistance & Safety",
    badge: "Protected",
    icon: ShieldCheck,
    description:
      "Round-the-clock support for boarding assistance, live trip updates, and well-maintained, safety-checked vehicles.",
    features: [
      "24/7 helpline & live updates",
      "Sanitized & inspected fleet",
      "Insured passenger coverage",
    ],
    ctaLabel: "Contact Support",
    to: "/contact",
  },
];

const HIGHLIGHTS = [
  { icon: Clock, label: "On-Time Departures" },
  { icon: Sparkles, label: "Clean & Maintained Coaches" },
  { icon: ShieldCheck, label: "100% Verified Operators" },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-white py-14 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
            <Minus size={16} /> What We Offer
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
            Our <span className="text-[#1DB954]">Services</span>
          </h1>

          <p className="text-[#B3B3B3] text-sm md:text-base mt-3 max-w-2xl">
            From daily intercity tickets to full-scale wedding, tour, and
            corporate charters, RouteGlow keeps every group and traveler moving
            smoothly.
          </p>

          {/* Highlight Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 bg-[#181818] border border-neutral-800 text-xs font-semibold text-[#B3B3B3] px-4 py-2 rounded-full"
              >
                <Icon size={15} className="text-[#1DB954]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center text-[#1DB954]">
                      <Icon size={22} />
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#121212] text-[#1DB954] border border-neutral-800">
                      {service.badge}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold text-white mb-2">
                    {service.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 border-t border-neutral-800/80 pt-4 text-xs text-[#B3B3B3]">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <Check
                          size={15}
                          className="text-[#1DB954] shrink-0"
                        />
                        <span className="text-white font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-800/80">
                  <NavLink
                    to={service.to}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs sm:text-sm py-2.5 px-4 bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Custom Charter Banner */}
        <div className="mt-14 bg-[#181818] border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#1DB954] text-xs font-bold uppercase tracking-widest mb-1">
              Custom Group Bookings
            </p>
            <h3 className="text-xl md:text-2xl font-extrabold text-white">
              Need a full bus for a custom route or event?
            </h3>
            <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">
              Share your pickup point, destination, and headcount to get a fast
              tailored quote.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <NavLink
              to="/buses"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#282828] hover:bg-[#333333] text-white border border-neutral-700 transition-colors"
            >
              Browse Fleet
            </NavLink>
            <NavLink
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
            >
              <span>Talk to Us</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;