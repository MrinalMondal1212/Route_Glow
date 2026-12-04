
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ArrowRightLeft,
  CalendarDays,
  CircleDot,
  Clock,
  MapPin,
  MapPinned,
  Search,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getPublicTrips } from "@/features/bus/tripSlice";

const ExploreBuses = () => {
  const dispatch = useDispatch();

  const { publicTrips, loading } = useSelector(
    (state) => state.trip
  );

  const [journeyDate, setJourneyDate] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [price, setPrice] = useState(2000);
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    dispatch(getPublicTrips());
  }, [dispatch]);

  const handleSwap = () => {
    setSource(destination);
    setDestination(source);
  };

  // Format time
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    }).toUpperCase();
  };

  // Calculate journey duration
  const getDuration = (departure, arrival) => {
    const difference =
      new Date(arrival).getTime() - new Date(departure).getTime();

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor(
      (difference % (1000 * 60 * 60)) / (1000 * 60)
    );

    return `${hours}h ${minutes}m`;
  };

  // Filter trips
  const filteredBuses = publicTrips.filter((trip) => {
    const bus = trip.busId;

    if (!bus) return false;

    const matchesSource =
      !source.trim() ||
      bus.source?.toLowerCase().includes(source.trim().toLowerCase());

    const matchesDestination =
      !destination.trim() ||
      bus.destination?.toLowerCase().includes(destination.trim().toLowerCase());

    const matchesDate =
      !journeyDate ||
      new Date(trip.departureDateTime).toLocaleDateString("en-CA") === journeyDate;

    const matchesPrice = Number(trip.fare) <= price;

    const category = bus.category?.toLowerCase();
    const busType = bus.busType?.toLowerCase();

    let matchesType = true;

    if (selectedType === "AC") {
      matchesType = category === "ac";
    } else if (selectedType === "Non AC") {
      matchesType = category === "non ac" || category === "non-ac";
    } else if (selectedType === "Seater") {
      matchesType = busType === "seater";
    } else if (selectedType === "Sleeper") {
      matchesType = busType === "sleeper";
    } else if (selectedType === "Semi-Sleeper") {
      matchesType = busType === "semi-sleeper";
    }

    return (
      matchesSource &&
      matchesDestination &&
      matchesDate &&
      matchesPrice &&
      matchesType
    );
  });

  const resetFilters = () => {
    setSource("");
    setDestination("");
    setJourneyDate("");
    setPrice(5000);
    setSelectedType("All");
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white w-full">

      {/* Search Section */}
      <div className="w-full bg-black border-b border-neutral-800 px-4 md:px-8 py-7">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_44px_1fr_1fr_140px] gap-4 items-end">

            {/* FROM */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold tracking-widest text-[#B3B3B3]">
                FROM
              </label>

              <div className="flex items-center gap-3 h-12 px-4 rounded-xl bg-[#181818] border border-neutral-800 focus-within:border-[#1DB954] transition-colors">
                <MapPin size={18} className="text-[#1DB954] shrink-0" />
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Select source city..."
                  className="w-full bg-transparent outline-none text-white text-sm placeholder:text-[#6A6A6A]"
                />
              </div>
            </div>

            {/* SWAP */}
            <div className="flex justify-center items-center">
              <button
                type="button"
                onClick={handleSwap}
                className="w-11 h-11 rounded-full border border-neutral-800 bg-[#181818] text-[#1DB954] flex items-center justify-center hover:bg-[#282828] transition-all duration-300 hover:rotate-180"
                title="Swap locations"
              >
                <ArrowRightLeft size={18} />
              </button>
            </div>

            {/* TO */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold tracking-widest text-[#B3B3B3]">
                TO
              </label>

              <div className="flex items-center gap-3 h-12 px-4 rounded-xl bg-[#181818] border border-neutral-800 focus-within:border-[#1DB954] transition-colors">
                <MapPinned size={18} className="text-[#1DB954] shrink-0" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Select destination..."
                  className="w-full bg-transparent outline-none text-white text-sm placeholder:text-[#6A6A6A]"
                />
              </div>
            </div>

            {/* DATE */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold tracking-widest text-[#B3B3B3]">
                JOURNEY DATE
              </label>

              <div className="flex items-center gap-3 h-12 px-4 rounded-xl bg-[#181818] border border-neutral-800 focus-within:border-[#1DB954] transition-colors">
                <CalendarDays size={18} className="text-[#1DB954] shrink-0" />
                <input
                  type="date"
                  value={journeyDate}
                  onChange={(e) => setJourneyDate(e.target.value)}
                  min={new Date().toLocaleDateString("en-CA")}
                  className="w-full bg-transparent outline-none text-white text-sm"
                />
              </div>
            </div>

            {/* SEARCH */}
            <button
              type="button"
              onClick={() => {
                if (!source.trim() || !destination.trim() || !journeyDate) {
                  alert("Please enter source, destination and journey date");
                }
              }}
              className="w-full h-12 text-black font-bold text-sm bg-[#1DB954] hover:bg-[#1ED760] flex justify-center items-center gap-2 rounded-full transition-colors"
            >
              <Search size={17} strokeWidth={2.5} />
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            Explore Buses
          </h1>

          <p className="text-sm text-[#B3B3B3] mt-1">
            Showing {filteredBuses.length} of {publicTrips.length} available trips
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* Filters Sidebar */}
          <aside className="w-full lg:w-[250px] shrink-0 lg:sticky lg:top-6 p-5 bg-[#181818] border border-neutral-800/80 rounded-xl">

            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <p className="text-xs font-bold tracking-wider text-white uppercase">
                Filters
              </p>

              <button
                type="button"
                className="text-xs font-semibold text-[#1DB954] hover:text-[#1ED760]"
                onClick={resetFilters}
              >
                Reset All
              </button>
            </div>

            {/* Bus Type */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B3B3B3] mb-3">
                Bus Type
              </p>

              <div className="space-y-1">
                {[
                  "All",
                  "AC",
                  "Non AC",
                  "Seater",
                  "Sleeper",
                  "Semi-Sleeper",
                ].map((type) => {
                  const active = selectedType === type;

                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`w-full flex gap-2.5 items-center px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#282828] text-white"
                          : "text-[#B3B3B3] hover:bg-[#282828]/60 hover:text-white"
                      }`}
                    >
                      <CircleDot
                        size={15}
                        className={active ? "text-[#1DB954]" : "text-[#6A6A6A]"}
                      />
                      {type}
                    </button>
                  );
                })}
              </div>

              {/* Price Filter */}
              <div className="border-t border-neutral-800 mt-5 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B3B3B3] mb-3">
                  Max Price
                </p>

                <div className="flex justify-between text-xs mb-2">
                  <span className="text-[#B3B3B3]">₹200</span>
                  <span className="text-[#1DB954] font-bold text-sm">
                    ₹{price}
                  </span>
                </div>

                <input
                  type="range"
                  min="200"
                  max="5000"
                  step="100"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full accent-[#1DB954] cursor-pointer"
                />

                <div className="flex justify-between text-[11px] text-[#6A6A6A] mt-1">
                  <span>₹200</span>
                  <span>₹5000</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Bus Cards */}
          <div className="flex-1 min-w-0 w-full">

            {loading ? (
              <div className="bg-[#181818] border border-neutral-800 rounded-xl p-10 text-center">
                Loading available trips...
              </div>
            ) : filteredBuses.length === 0 ? (
              <div className="bg-[#181818] border border-neutral-800 rounded-xl p-10 text-center">
                <p className="text-base font-semibold text-white">
                  No buses match your filters
                </p>
                <p className="text-sm text-[#B3B3B3] mt-1">
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {filteredBuses.map((trip) => {
                  const bus = trip.busId;

                  return (
                    <div
                      key={trip._id}
                      className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl p-5 flex flex-col justify-between gap-4"
                    >

                      {/* Header */}
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="text-base font-bold text-white leading-snug">
                            {trip.companyId?.companyName ||
                              trip.companyId?.name ||
                              bus.busName}
                          </h2>

                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1DB954]/15 text-[#1DB954] shrink-0">
                            {bus.category}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[#B3B3B3] mt-1.5">
                          <span>{bus.busType}</span>

                          <span className="flex items-center gap-1">
                            <Users size={13} />
                            {trip.availableSeats} left
                          </span>
                        </div>
                      </div>

                      {/* Timing and Route */}
                      <div className="bg-[#121212] rounded-lg p-3.5 border border-neutral-800/80 space-y-2.5">

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-extrabold text-white">
                              {formatTime(trip.departureDateTime)}
                            </p>

                            <p className="text-[11px] text-[#B3B3B3]">
                              {formatDate(trip.departureDateTime)}
                            </p>
                          </div>

                          <div className="flex flex-col items-center px-2">
                            <span className="text-[11px] text-[#B3B3B3] flex items-center gap-1">
                              <Clock size={11} className="text-[#1DB954]" />
                              {getDuration(
                                trip.departureDateTime,
                                trip.arrivalDateTime
                              )}
                            </span>

                            <div className="w-12 h-[1px] bg-neutral-700 my-1" />
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-extrabold text-white">
                              {formatTime(trip.arrivalDateTime)}
                            </p>

                            <p className="text-[11px] text-[#B3B3B3]">
                              {formatDate(trip.arrivalDateTime)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[#B3B3B3] pt-2 border-t border-neutral-800/80 gap-2">
                          <span className="truncate">{bus.source}</span>
                          <span className="text-[#1DB954]">→</span>
                          <span className="truncate text-right">
                            {bus.destination}
                          </span>
                        </div>
                      </div>

                      {/* Fare and Select Seats */}
                      <div className="flex items-center justify-between pt-1">
                        <div>
                          <p className="text-[11px] text-[#B3B3B3]">
                            Ticket Fare
                          </p>

                          <p className="text-lg font-extrabold text-white">
                            ₹{trip.fare}
                          </p>
                        </div>

                        <NavLink
                          to="/select-seats"
                          state={{
                            tripId: trip._id,
                            busId: bus._id,
                            bus: {
                              name: bus.busName,
                              type: bus.busType,
                              category: bus.category,
                              from: bus.source,
                              to: bus.destination,
                              departure: formatTime(trip.departureDateTime),
                              arrival: formatTime(trip.arrivalDateTime),
                              fare: trip.fare,
                              date: formatDate(trip.departureDateTime),
                            },
                          }}
                          className="px-5 py-2.5 rounded-full font-bold text-xs bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
                        >
                          Select Seats
                        </NavLink>
                      </div>
                    </div>
                  );
                })}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreBuses;
