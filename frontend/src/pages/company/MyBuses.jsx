import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BusFront, MapPin } from "lucide-react";
import { getBus } from "@/features/bus/busSlice";

const MyBuses = () => {
  const dispatch = useDispatch();

  const { buses, loading, error } = useSelector((state) => state.bus);

  useEffect(() => {
    dispatch(getBus());
  }, [dispatch]);

  if (loading) {
    return <p className="text-sm text-[#B3B3B3]">Loading buses...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-400">{error}</p>;
  }

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">My Buses</h1>
        <p className="text-[#B3B3B3] text-sm mt-1">
          Manage your registered buses.
        </p>
      </div>

      {buses.length === 0 ? (
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-10 text-center">
          <BusFront size={40} className="mx-auto text-[#1DB954] mb-3" />
          <h2 className="text-lg font-semibold">No buses found</h2>
          <p className="text-sm text-[#B3B3B3] mt-1">
            You haven't registered any buses yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {buses.map((bus) => (
            <div
              key={bus._id}
              className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-xl overflow-hidden flex flex-col"
            >
              <img
                src={bus.busImage}
                alt={bus.busName}
                className="w-full h-44 object-cover bg-[#282828]"
              />

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-white">
                    {bus.busName}
                  </h2>

                  <p className="text-xs text-[#B3B3B3]">
                    Bus Number: {bus.busNumber}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-white pt-1">
                    <MapPin size={16} className="text-[#1DB954] shrink-0" />
                    <span>
                      {bus.source} → {bus.destination}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between text-xs text-[#B3B3B3] pt-3 border-t border-neutral-800">
                  <span>{bus.busType}</span>
                  <span>{bus.category}</span>
                  <span className="text-white font-semibold">
                    {bus.totalSeats} Seats
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBuses;