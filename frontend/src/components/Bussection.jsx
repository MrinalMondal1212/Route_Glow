import { ArrowRight, Box, Check, Minus } from "lucide-react";
import React, { useEffect } from "react";
import minibus from "../assets/minibus.avif";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getPublicBus } from "@/features/bus/busSlice";

const Bussection = () => {
  const dispatch = useDispatch();
  const { publicBuses, loading, error } = useSelector((state) => state.bus);

  useEffect(() => {
    dispatch(getPublicBus());
  }, [dispatch]);

  const visibleBuses = Array.isArray(publicBuses)
    ? publicBuses.slice(0, 9)
    : [];

  return (
    <section className="bg-[#161616] text-white py-20 px-4 md:px-8 border-y border-neutral-800/70">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase flex items-center gap-1">
            <Minus size={16} /> Our Fleet
          </p>
          <h2 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight mt-2">
            Choose Your <span className="text-[#1DB954]">Perfect Bus</span>
          </h2>
          <p className="text-[#B3B3B3] text-sm md:text-base mt-3 max-w-xl">
            From compact mini buses to full luxury coaches — we have the right
            vehicle for every journey.
          </p>
        </div>

        {/* Status States */}
        {loading && (
          <p className="text-center text-sm text-[#B3B3B3] py-10">
            Loading fleet...
          </p>
        )}

        {error && (
          <p className="text-center text-sm text-red-400 py-10">{error}</p>
        )}

        {/* 3x3 Bus Grid (up to 9 cards) */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleBuses.map((bus) => {
              const amenitiesList = Array.isArray(bus.amenities)
                ? bus.amenities.join(", ")
                : bus.amenities;

              return (
                <div
                  key={bus._id}
                  className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={
                        bus.destinationImage?.startsWith("http")
                          ? bus.destinationImage
                          : minibus
                      }
                      alt={bus.busName || "Bus"}
                      className="w-full h-48 object-cover bg-[#282828]"
                    />

                    <div className="p-5 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-lg text-white leading-snug">
                          {bus.busName}
                        </h3>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#1DB954]/15 text-[#1DB954] shrink-0">
                          {bus.totalSeats} Seats
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-sm font-bold text-white bg-[#121212] px-3.5 py-2.5 rounded-lg border border-neutral-800/80">
                        <span className="truncate">{bus.source}</span>
                        <ArrowRight size={16} className="text-[#1DB954] shrink-0" />
                        <span className="truncate text-right">
                          {bus.destination}
                        </span>
                      </div>

                      {bus.description && (
                        <p className="text-sm text-[#B3B3B3] line-clamp-2">
                          {bus.description}
                        </p>
                      )}

                      <div className="text-xs text-[#B3B3B3] space-y-1">
                        <p>
                          Bus Number:{" "}
                          <span className="text-white font-medium">
                            {bus.busNumber}
                          </span>
                        </p>
                        {amenitiesList && (
                          <p className="truncate">Amenities: {amenitiesList}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {bus.category && (
                          <span className="text-xs font-semibold flex items-center gap-1 bg-[#1DB954]/15 text-[#1DB954] px-3 py-1 rounded-full">
                            <Check size={14} />
                            {bus.category}
                          </span>
                        )}
                        {bus.busType && (
                          <span className="text-xs font-semibold flex items-center gap-1 bg-[#282828] text-white px-3 py-1 rounded-full border border-neutral-700">
                            <Check size={14} className="text-[#1DB954]" />
                            {bus.busType}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <NavLink
                      to={`/buses/${bus._id}`}
                      className="w-full inline-flex justify-center items-center rounded-full font-bold text-sm py-2.5 px-4 bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
                    >
                      View Details
                    </NavLink>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Explore Full Fleet Button */}
        <div className="flex justify-center mt-12">
          <NavLink
            to="/buses"
            className="inline-flex items-center gap-2.5 border border-neutral-700 bg-[#181818] hover:bg-[#282828] text-white px-7 py-3.5 rounded-full font-bold text-sm transition-colors"
          >
            <Box size={18} className="text-[#1DB954]" />
            <span>Explore Full Fleet</span>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default Bussection;