import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, CalendarDays, IndianRupee } from "lucide-react";
import toast from "react-hot-toast";
import {
  getAllTrips,
  updateTrip,
} from "@/features/bus/tripSlice";

const UpdateTrips = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { trips, loading, error } = useSelector(
    (state) => state.trip
  );

  const selectedTrip = trips.find((trip) => trip._id === id);

  const [tripData, setTripData] = useState({
    departureDateTime: "",
    arrivalDateTime: "",
    fare: "",
  });

  // Convert ISO date into datetime-local format
  const formatDateTime = (date) => {
    if (!date) return "";

    const localDate = new Date(date);
    const offset = localDate.getTimezoneOffset() * 60000;

    return new Date(localDate.getTime() - offset)
      .toISOString()
      .slice(0, 16);
  };

  // Fetch all company trips
  useEffect(() => {
    dispatch(getAllTrips());
  }, [dispatch]);

  // Populate existing trip details
  useEffect(() => {
    if (selectedTrip) {
      setTripData({
        departureDateTime: formatDateTime(
          selectedTrip.departureDateTime
        ),
        arrivalDateTime: formatDateTime(
          selectedTrip.arrivalDateTime
        ),
        fare: selectedTrip.fare,
      });
    }
  }, [selectedTrip]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTripData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      new Date(tripData.arrivalDateTime) <=
      new Date(tripData.departureDateTime)
    ) {
      toast.error("Arrival must be after departure");
      return;
    }

    if (Number(tripData.fare) <= 0) {
      toast.error("Fare must be greater than zero");
      return;
    }

    const updatedData = {
      departureDateTime: new Date(
        tripData.departureDateTime
      ).toISOString(),
      arrivalDateTime: new Date(
        tripData.arrivalDateTime
      ).toISOString(),
      fare: Number(tripData.fare),
    };

    try {
      await dispatch(
        updateTrip({ id, tripData: updatedData })
      ).unwrap();

      toast.success("Trip updated successfully!");
      navigate("/company/edit-trips");
    } catch (err) {
      toast.error(err || "Failed to update trip");
    }
  };

  if (loading && !selectedTrip) {
    return (
      <div className="p-10 text-center text-sm text-[#B3B3B3]">
        Loading trip details...
      </div>
    );
  }

  if (!loading && !selectedTrip) {
    return (
      <div className="p-10 text-center text-sm text-red-400">
        {error || "Trip not found"}
      </div>
    );
  }

  return (
    <div className="text-white">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => navigate("/company/edit-trips")}
          className="mb-5 flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Trips
        </button>

        <div className="mb-7">
          <p className="text-xs font-bold tracking-widest text-[#1DB954] uppercase">
            Trip Management
          </p>

          <h1 className="mt-1 text-2xl font-bold">
            Update Trip
          </h1>

          <p className="mt-1 text-sm text-[#B3B3B3]">
            Update your departure, arrival and ticket fare.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border border-neutral-800 bg-[#181818] p-6"
        >
          <div>
            <label className="mb-2 block text-sm text-[#B3B3B3]">
              Departure Date & Time
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-neutral-700 bg-[#282828] px-3.5 focus-within:border-[#1DB954]">
              <CalendarDays className="text-[#1DB954] shrink-0" size={18} />

              <input
                type="datetime-local"
                name="departureDateTime"
                value={tripData.departureDateTime}
                onChange={handleChange}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#B3B3B3]">
              Arrival Date & Time
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-neutral-700 bg-[#282828] px-3.5 focus-within:border-[#1DB954]">
              <CalendarDays className="text-[#1DB954] shrink-0" size={18} />

              <input
                type="datetime-local"
                name="arrivalDateTime"
                value={tripData.arrivalDateTime}
                onChange={handleChange}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#B3B3B3]">
              Ticket Fare
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-neutral-700 bg-[#282828] px-3.5 focus-within:border-[#1DB954]">
              <IndianRupee className="text-[#1DB954] shrink-0" size={18} />

              <input
                type="number"
                name="fare"
                min="1"
                value={tripData.fare}
                onChange={handleChange}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black py-3.5 text-sm font-bold transition-colors disabled:opacity-50"
          >
            <Save size={17} />
            {loading ? "Updating Trip..." : "Update Trip"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTrips;