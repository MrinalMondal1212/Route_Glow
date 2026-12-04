import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Route, CalendarDays, Clock, IndianRupee, Pencil } from "lucide-react";
import { getAllTrips } from "@/features/bus/tripSlice";

const EditTrips = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { trips, loading, error } = useSelector((state) => state.trip);

  useEffect(() => {
    dispatch(getAllTrips());
  }, [dispatch]);

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="text-white space-y-6">
      <div>
        <p className="text-xs font-bold tracking-widest text-[#1DB954] uppercase">
          Trip Management
        </p>
        <h1 className="mt-1 text-2xl font-bold">Edit Trips</h1>
        <p className="mt-1 text-sm text-[#B3B3B3]">
          Select a trip to update its schedule or fare.
        </p>
      </div>

      {loading && (
        <p className="py-10 text-center text-sm text-[#B3B3B3]">
          Loading trips...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-sm text-red-400">{error}</p>
      )}

      {!loading && !error && trips.length === 0 && (
        <div className="rounded-xl border border-neutral-800 bg-[#181818] p-10 text-center">
          <Route size={40} className="mx-auto mb-3 text-[#6A6A6A]" />
          <h2 className="text-lg font-semibold">No trips found</h2>
          <p className="mt-1 text-sm text-[#B3B3B3]">
            Create a trip before editing it.
          </p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {trips.map((trip) => (
          <div
            key={trip._id}
            className="rounded-xl border border-neutral-800/80 bg-[#181818] hover:bg-[#282828] transition-colors p-5 flex flex-col justify-between"
          >
            <div>
              <div className="mb-4">
                <h2 className="text-base font-bold text-white">
                  {trip.busId?.busName || "Bus"}
                </h2>
                <p className="text-xs text-[#B3B3B3] mt-0.5">
                  {trip.busId?.busNumber || ""}
                </p>
              </div>

              <div className="mb-5 space-y-2.5 text-sm text-[#B3B3B3]">
                <p className="flex items-center gap-2 text-white">
                  <Route size={16} className="text-[#1DB954] shrink-0" />
                  <span>
                    {trip.busId?.source || "Source"} →{" "}
                    {trip.busId?.destination || "Destination"}
                  </span>
                </p>

                <p className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-[#1DB954] shrink-0" />
                  <span>Departure: {formatDate(trip.departureDateTime)}</span>
                </p>

                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-[#1DB954] shrink-0" />
                  <span>Arrival: {formatDate(trip.arrivalDateTime)}</span>
                </p>

                <p className="flex items-center gap-2 text-white font-medium">
                  <IndianRupee size={16} className="text-[#1DB954] shrink-0" />
                  <span>Fare: ₹{trip.fare}</span>
                </p>

                <p className="text-xs text-[#B3B3B3] pt-2 border-t border-neutral-800">
                  Available seats: {trip.availableSeats}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/company/edit-trips/${trip._id}`)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black py-2.5 text-sm font-bold transition-colors"
            >
              <Pencil size={15} />
              Edit Trip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditTrips;