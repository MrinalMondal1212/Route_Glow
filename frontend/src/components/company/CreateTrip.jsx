import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BusFront, MapPin, Users, Plus } from "lucide-react";
import { getBus } from "@/features/bus/busSlice";
import { useNavigate } from "react-router-dom";

const CreateTrip = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { buses, loading, error } = useSelector((state) => state.bus);

  useEffect(() => {
    dispatch(getBus());
  }, [dispatch]);

  if (loading) {
    return <p className="text-sm text-[#B3B3B3]">Loading your buses...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-400">{error}</p>;
  }

  return (
    <div className="space-y-6 text-white">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Buses</h1>
          <p className="text-[#B3B3B3] text-sm mt-1">
            Manage your registered buses and trips.
          </p>
        </div>

        <button
          onClick={() => navigate("/company/create-bus")}
          className="flex items-center gap-2 bg-[#1DB954] hover:bg-[#1ED760] text-black font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
        >
          <Plus size={18} strokeWidth={2.5} />
          Add Bus
        </button>
      </div>

      {buses.length === 0 ? (
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-10 text-center">
          <BusFront size={40} className="mx-auto text-[#1DB954] mb-3" />
          <h2 className="text-lg font-semibold">No buses found</h2>
          <p className="text-sm text-[#B3B3B3] mt-1">
            Register your first bus to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {buses.map((bus) => (
            <div
              key={bus._id}
              className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {bus.busName}
                  </h2>
                  <p className="text-xs text-[#B3B3B3] mt-0.5">
                    {bus.busNumber}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-white">
                  <MapPin size={16} className="text-[#1DB954] shrink-0" />
                  <span>
                    {bus.source} → {bus.destination}
                  </span>
                </div>

                <div className="flex justify-between text-xs text-[#B3B3B3] pt-2 border-t border-neutral-800">
                  <span>
                    {bus.category} · {bus.busType}
                  </span>
                  <span className="flex items-center gap-1 text-white font-medium">
                    <Users size={14} className="text-[#B3B3B3]" />
                    {bus.totalSeats} seats
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/company/my-buses/${bus._id}/trips`)}
                className="w-full bg-[#1DB954] hover:bg-[#1ED760] text-black py-2.5 rounded-full text-sm font-bold transition-colors"
              >
                Manage Trips
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreateTrip;