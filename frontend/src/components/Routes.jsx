
import {
  Armchair,
  Box,
  Bus,
  CircleDotDashed,
  Clock,
  Minus,
  Route,
} from "lucide-react";
import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getPublicTrips } from "@/features/bus/tripSlice";

const Routes = () => {
  const dispatch = useDispatch();

  const { publicTrips, loading } = useSelector(
    (state) => state.trip
  );

  useEffect(() => {
    dispatch(getPublicTrips());
  }, [dispatch]);

  return (
    <section className="bg-[#1e40af] text-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase flex items-center gap-1">
            <Minus size={16} /> Our Popular Destinations
          </p>

          <h2 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight mt-2">
            Choose Your <span className="text-[#1DB954]">Destination</span>
          </h2>

          <p className="text-[#B3B3B3] text-sm md:text-base mt-3 max-w-xl">
            Explore our most popular bus routes and discover convenient
            connections between major cities for every journey.
          </p>
        </div>

        {/* Trips Grid */}
        {loading ? (
          <p className="text-center text-white py-10">
            Loading trips...
          </p>
        ) : publicTrips.length === 0 ? (
          <p className="text-center text-white py-10">
            No trips available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicTrips.slice(0, 6).map((trip) => (
              <div
                key={trip._id}
                className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <img
                    src={
                      trip.busId?.destinationImage ||
                      "/destination.jpg"
                    }
                    alt={trip.busId?.destination || "Destination"}
                    className="w-full h-48 object-cover bg-[#282828]"
                  />

                  <div className="p-5 space-y-4">

                    {/* Route and Seats */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-white leading-snug">
                        {trip.busId?.source} To {trip.busId?.destination}
                      </h3>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-[#1DB954]/15 text-[#1DB954] shrink-0">
                        <Armchair size={13} />
                        {trip.availableSeats} Left
                      </span>
                    </div>

                    {/* Timing */}
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white bg-[#121212] px-3.5 py-2.5 rounded-lg border border-neutral-800/80">
                      <span className="flex items-center gap-1.5 text-[#B3B3B3]">
                        <Clock size={14} className="text-[#1DB954] shrink-0" />
                        {new Date(trip.departureDateTime).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {" - "}
                        {new Date(trip.arrivalDateTime).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>

                      <span className="flex items-center gap-1.5 text-white">
                        <Route size={14} className="text-[#1DB954] shrink-0" />
                        {new Date(trip.departureDateTime).toLocaleDateString("en-IN")}
                      </span>
                    </div>

                    {/* Operator and Bus Type */}
                    <div className="text-xs text-[#B3B3B3] space-y-1.5">
                      <p className="flex items-center gap-2">
                        <Bus size={14} className="text-[#1DB954] shrink-0" />
                        <span>
                          Operator:{" "}
                          <span className="text-white font-medium">
                            {trip.companyId?.companyName ||
                              trip.companyId?.name ||
                              "RouteGlow Operator"}
                          </span>
                        </span>
                      </p>

                      <p className="flex items-center gap-2">
                        <CircleDotDashed
                          size={14}
                          className="text-[#1DB954] shrink-0"
                        />
                        <span>
                          Coach:{" "}
                          <span className="text-white font-medium">
                            {trip.busId?.busType || "Bus"}
                          </span>
                        </span>
                      </p>
                    </div>

                    {/* Fare */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <p className="text-[11px] text-[#B3B3B3]">
                          Starting From
                        </p>
                        <p className="text-lg font-extrabold text-white">
                          ₹{trip.fare}
                        </p>
                      </div>

                      <span className="text-xs font-semibold bg-[#282828] text-white px-3 py-1 rounded-full border border-neutral-700">
                        {trip.busId?.category || trip.busId?.busType}
                      </span>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Explore All Routes */}
        <div className="flex justify-center mt-12">
          <NavLink
            to="/buses"
            className="inline-flex items-center gap-2.5 border border-neutral-700 bg-[#181818] hover:bg-[#282828] text-white px-7 py-3.5 rounded-full font-bold text-sm transition-colors"
          >
            <Box size={18} className="text-[#1DB954]" />
            <span>Explore All Routes</span>
          </NavLink>
        </div>

      </div>
    </section>
  );
};

export default Routes;
