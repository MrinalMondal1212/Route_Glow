import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BusFront, MapPin } from "lucide-react";
import { getPublicBus } from "@/features/bus/busSlice";

const AllBuses = () => {
  const dispatch = useDispatch();
  const { publicBuses, loading, error } = useSelector((state) => state.bus);

  useEffect(() => {
    dispatch(getPublicBus());
  }, [dispatch]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading buses...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">All Buses</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          View and manage registered buses.
        </p>
      </div>

      {!publicBuses || publicBuses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <BusFront size={36} className="mx-auto text-[#6366F1] mb-3" />
          <h2 className="text-base font-semibold text-slate-800">No buses found</h2>
          <p className="text-sm text-slate-500 mt-1">
            No buses have been registered yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {publicBuses.map((bus) => (
            <div
              key={bus._id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <img
                src={bus.busImage}
                alt={bus.busName}
                className="w-full h-44 object-cover bg-slate-100"
              />

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-800 truncate">
                      {bus.busName}
                    </h2>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-[#6366F1] shrink-0">
                      {bus.busType}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500">
                    Bus No: <span className="font-medium text-slate-700">{bus.busNumber}</span>
                  </p>

                  <div className="flex items-center gap-1.5 text-sm text-slate-700 pt-1">
                    <MapPin size={15} className="text-[#6366F1] shrink-0" />
                    <span className="truncate">
                      {bus.source} → {bus.destination}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
                  <span>{bus.category}</span>
                  <span className="font-semibold text-slate-700">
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

export default AllBuses;