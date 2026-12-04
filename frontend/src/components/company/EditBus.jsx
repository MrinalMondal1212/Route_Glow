import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Pencil, BusFront, MapPin, Users } from "lucide-react";
import { getBus } from "@/features/bus/busSlice";

const EditBus = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { buses, loading, error } = useSelector((state) => state.bus);

  useEffect(() => {
    dispatch(getBus());
  }, [dispatch]);

  return (
    <div className="text-white space-y-6">
      <div>
        <p className="text-xs font-bold tracking-widest text-[#1DB954] uppercase">
          Fleet Management
        </p>
        <h1 className="mt-1 text-2xl font-bold">Edit Buses</h1>
        <p className="mt-1 text-sm text-[#B3B3B3]">
          Select a bus to update its information.
        </p>
      </div>

      {loading && <p className="text-sm text-[#B3B3B3]">Loading buses...</p>}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {!loading && !error && buses.length === 0 && (
        <div className="rounded-xl border border-neutral-800 bg-[#181818] p-10 text-center">
          <BusFront size={40} className="mx-auto mb-3 text-[#6A6A6A]" />
          <h2 className="text-lg font-semibold">No buses found</h2>
          <p className="mt-1 text-sm text-[#B3B3B3]">
            Register a bus before editing it.
          </p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {buses.map((bus) => (
          <div
            key={bus._id}
            className="rounded-xl border border-neutral-800/80 bg-[#181818] hover:bg-[#282828] transition-colors p-5 flex flex-col justify-between"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-[#1DB954]/15 p-2.5">
                  <BusFront className="text-[#1DB954]" size={22} />
                </div>

                <div>
                  <h2 className="text-base font-bold text-white">
                    {bus.busName}
                  </h2>
                  <p className="text-xs text-[#B3B3B3]">{bus.busNumber}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm text-[#B3B3B3]">
                <p className="flex items-center gap-2 text-white">
                  <MapPin size={16} className="text-[#1DB954] shrink-0" />
                  <span>
                    {bus.source} → {bus.destination}
                  </span>
                </p>

                <p className="flex items-center gap-2">
                  <Users size={16} className="text-[#B3B3B3] shrink-0" />
                  <span>{bus.totalSeats} Seats</span>
                </p>

                <p className="text-xs pt-2 border-t border-neutral-800">
                  {bus.busType} · {bus.category}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/company/edit-bus/${bus._id}`)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black py-2.5 text-sm font-bold transition-colors"
            >
              <Pencil size={15} />
              Edit Bus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditBus;