import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  CalendarDays,
  Clock,
  IndianRupee,
  Users,
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  clearTripMessage,
  createNewTrip,
  getTripByBus,
} from "@/features/bus/tripSlice";

const ManageTrips = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { busId } = useParams();

  const { trips, loading, error } = useSelector((state) => state.trip);

  const [showForm, setShowForm] = useState(false);

  const [tripData, setTripData] = useState({
    departureDateTime: "",
    arrivalDateTime: "",
    fare: "",
  });

  useEffect(() => {
    dispatch(getTripByBus(busId));

    return () => {
      dispatch(clearTripMessage());
    };
  }, [dispatch, busId]);

  const handleChange = (e) => {
    setTripData({
      ...tripData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      new Date(tripData.arrivalDateTime) <=
      new Date(tripData.departureDateTime)
    ) {
      toast.error("Arrival time must be after departure time");
      return;
    }

    try {
      await dispatch(
        createNewTrip({
          busId,
          departureDateTime: tripData.departureDateTime,
          arrivalDateTime: tripData.arrivalDateTime,
          fare: Number(tripData.fare),
        })
      ).unwrap();

      toast.success("Trip created successfully!");

      setTripData({
        departureDateTime: "",
        arrivalDateTime: "",
        fare: "",
      });

      setShowForm(false);
    } catch (err) {
      toast.error(err || "Failed to create trip");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const noTripsFound = error?.toLowerCase().includes("no trip found");

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/company/trips")}
            className="flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to My Buses
          </button>

          <h1 className="text-2xl font-bold">Manage Trips</h1>

          <p className="text-sm text-[#B3B3B3] mt-1">
            Manage schedules and create new trips for this bus.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-[#1DB954] hover:bg-[#1ED760] text-black px-5 py-2.5 rounded-full text-sm font-bold transition-colors"
        >
          <Plus size={18} strokeWidth={2.5} />
          Add New Trip
        </button>
      </div>

      {/* Create Trip Form */}
      {showForm && (
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-5">Create New Trip</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-[#B3B3B3] mb-2">
                  Departure Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="departureDateTime"
                  value={tripData.departureDateTime}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>

              <div>
                <label className="block text-sm text-[#B3B3B3] mb-2">
                  Arrival Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="arrivalDateTime"
                  value={tripData.arrivalDateTime}
                  onChange={handleChange}
                  required
                  min={tripData.departureDateTime || undefined}
                  className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>

              <div>
                <label className="block text-sm text-[#B3B3B3] mb-2">
                  Ticket Fare (₹)
                </label>
                <input
                  type="number"
                  name="fare"
                  value={tripData.fare}
                  onChange={handleChange}
                  placeholder="Enter ticket price"
                  min="1"
                  required
                  className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-full bg-[#282828] hover:bg-neutral-700 text-sm font-semibold text-white transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black disabled:opacity-50 text-sm font-bold transition-colors"
              >
                {loading ? "Creating..." : "Create Trip"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Existing Trips */}
      <div>
        <h2 className="text-lg font-bold mb-4">Scheduled Trips</h2>

        {loading && trips.length === 0 ? (
          <p className="text-sm text-[#B3B3B3]">Loading trips...</p>
        ) : error && !noTripsFound ? (
          <p className="text-sm text-red-400">{error}</p>
        ) : trips.length === 0 ? (
          <div className="bg-[#181818] border border-neutral-800 rounded-xl p-10 text-center">
            <CalendarDays
              size={40}
              className="mx-auto text-[#1DB954] mb-3"
            />
            <h3 className="text-lg font-semibold">No trips scheduled yet</h3>
            <p className="text-sm text-[#B3B3B3] mt-1">
              Create your first trip for this bus.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">Trip Schedule</h3>
                  <span className="text-xs font-semibold bg-[#1DB954]/15 text-[#1DB954] px-3 py-1 rounded-full">
                    Scheduled
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="font-bold text-white">{trip.busId?.busName}</p>
                  <p className="flex items-center gap-2 text-sm text-[#B3B3B3]">
                    <span>{trip.busId?.source}</span>
                    <ArrowRight size={15} className="text-[#1DB954]" />
                    <span>{trip.busId?.destination}</span>
                  </p>

                  <div className="flex items-center gap-3 text-sm">
                    <CalendarDays
                      size={18}
                      className="text-[#1DB954] shrink-0"
                    />
                    <div>
                      <p className="text-[#B3B3B3] text-xs">Departure</p>
                      <p className="text-white">
                        {formatDate(trip.departureDateTime)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Clock size={18} className="text-[#1DB954] shrink-0" />
                    <div>
                      <p className="text-[#B3B3B3] text-xs">Arrival</p>
                      <p className="text-white">
                        {formatDate(trip.arrivalDateTime)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-800 pt-4">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                      <IndianRupee size={16} className="text-[#1DB954]" />
                      <span>₹{trip.fare}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[#B3B3B3]">
                      <Users size={15} />
                      <span>{trip.availableSeats} seats available</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageTrips;