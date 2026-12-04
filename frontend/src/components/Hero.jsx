import React, { useState } from "react";
import main from "../assets/main.png";
import {
  BusFront,
  CalendarDays,
  Check,
  Headphones,
  MapPin,
  MapPinned,
  Minus,
  Phone,
  Search,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const STATS = [
  { value: "500+", label: "Buses Available" },
  { value: "12k+", label: "Happy Customers" },
  { value: "50+", label: "Cities Covered" },
  { value: "8+", label: "Years Experience" },
];

const Hero = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!source.trim() || !destination.trim() || !journeyDate) {
      navigate("/buses");
      return;
    }

    navigate(
      `/buses?from=${encodeURIComponent(source)}&to=${encodeURIComponent(
        destination
      )}&date=${journeyDate}`
    );
  };

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat text-white py-16 md:py-20 px-4 md:px-8"
      style={{
        backgroundImage: `
          linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.78),
            rgba(18, 18, 18, 0.92) 75%,
            #121212 100%
          ),
          url(${main})
        `,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Minus size={16} /> Premium Bus Charter & Ticket Service
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Comfortable &{" "}
              <span className="text-[#1DB954]">Affordable</span> Bus Journeys
            </h1>

            <p className="text-[#B3B3B3] text-sm sm:text-base max-w-xl leading-relaxed">
              Book modern, air-conditioned sleeper and executive coaches for
              intercity travel, tours, weddings, and corporate events.
              Verified operators, live seat selection, and transparent pricing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap gap-4 pt-1">
              <NavLink
                to="/buses"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
              >
                <BusFront size={18} strokeWidth={2.5} />
                <span>View Fleet</span>
              </NavLink>

              <NavLink
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold bg-[#181818] hover:bg-[#282828] text-white border border-neutral-700 transition-colors"
              >
                <Phone size={17} className="text-[#1DB954]" />
                <span>Book Now</span>
              </NavLink>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="flex items-center gap-3">
                <div className="bg-[#1DB954]/15 border border-[#1DB954]/25 flex justify-center items-center h-11 w-11 rounded-xl shrink-0">
                  <ShieldCheck size={20} className="text-[#1DB954]" />
                </div>
                <p className="text-xs text-[#B3B3B3] leading-snug">
                  <span className="text-white font-semibold block">
                    100% Safe
                  </span>
                  Verified Fleet
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#1DB954]/15 border border-[#1DB954]/25 flex justify-center items-center h-11 w-11 rounded-xl shrink-0">
                  <Headphones size={20} className="text-[#1DB954]" />
                </div>
                <p className="text-xs text-[#B3B3B3] leading-snug">
                  <span className="text-white font-semibold block">
                    24/7 Support
                  </span>
                  Always Available
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#1DB954]/15 border border-[#1DB954]/25 flex justify-center items-center h-11 w-11 rounded-xl shrink-0">
                  <Tag size={20} className="text-[#1DB954]" />
                </div>
                <p className="text-xs text-[#B3B3B3] leading-snug">
                  <span className="text-white font-semibold block">
                    Best Price
                  </span>
                  Guaranteed
                </p>
              </div>
            </div>
          </div>

          {/* Right: Search Buses Card */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSearch}
              className="bg-[#181818]/95 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 sm:p-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-center gap-3 pb-2 border-b border-neutral-800">
                <div className="bg-[#1DB954] text-black flex justify-center items-center h-10 w-10 rounded-xl shrink-0">
                  <Search size={19} strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="font-bold text-base text-white">
                    Find Your Bus
                  </h2>
                  <p className="text-xs text-[#B3B3B3]">
                    Quick & easy seat booking
                  </p>
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-[#B3B3B3] uppercase mb-1.5">
                  Pickup Location
                </label>
                <div className="flex items-center gap-3 bg-[#282828] border border-neutral-700 focus-within:border-[#1DB954] px-3.5 py-3 rounded-xl transition-colors">
                  <MapPin size={17} className="text-[#1DB954] shrink-0" />
                  <input
                    type="text"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="Enter pickup city or address"
                    className="w-full bg-transparent text-sm text-white placeholder-[#6A6A6A] outline-none"
                  />
                </div>
              </div>

              {/* Drop Location */}
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-[#B3B3B3] uppercase mb-1.5">
                  Drop Location
                </label>
                <div className="flex items-center gap-3 bg-[#282828] border border-neutral-700 focus-within:border-[#1DB954] px-3.5 py-3 rounded-xl transition-colors">
                  <MapPinned size={17} className="text-[#1DB954] shrink-0" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Enter destination"
                    className="w-full bg-transparent text-sm text-white placeholder-[#6A6A6A] outline-none"
                  />
                </div>
              </div>

              {/* Journey Date */}
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-[#B3B3B3] uppercase mb-1.5">
                  Journey Date
                </label>
                <div className="flex items-center gap-3 bg-[#282828] border border-neutral-700 focus-within:border-[#1DB954] px-3.5 py-3 rounded-xl transition-colors">
                  <CalendarDays size={17} className="text-[#1DB954] shrink-0" />
                  <input
                    type="date"
                    value={journeyDate}
                    onChange={(e) => setJourneyDate(e.target.value)}
                    min={new Date().toLocaleDateString("en-CA")}
                    className="w-full bg-transparent text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 bg-[#1DB954] hover:bg-[#1ED760] text-black font-bold text-sm py-3.5 rounded-full transition-colors cursor-pointer mt-2"
              >
                <Search size={17} strokeWidth={2.5} />
                <span>Search Available Buses</span>
              </button>

              <div className="flex items-center justify-center gap-5 text-xs text-[#B3B3B3] pt-1">
                <span className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#1DB954]" />
                  Free Cancellation
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#1DB954]" />
                  No Hidden Charges
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl py-5 px-4 flex flex-col justify-center items-center text-center"
            >
              <h3 className="text-[#1DB954] text-3xl sm:text-4xl font-extrabold">
                {stat.value}
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;