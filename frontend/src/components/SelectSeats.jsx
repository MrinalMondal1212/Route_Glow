import React, { useEffect, useState } from "react";
import {
  Armchair,
  BedDouble,
  BusFront,
  CalendarDays,
  Clock3,
  MapPin,
  MapPinned,
  Users,
} from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import { getTripSeats, reserveSeat } from "@/features/bus/tripSlice";

// Seat Button
const SeatButton = ({
  id,
  seatNumber,
  sleeper = false,
  isBooked,
  isSelected,
  onToggle,
}) => {
  return (
    <button
      type="button"
      disabled={isBooked}
      onClick={() => onToggle(seatNumber)}
      title={isBooked ? `${id} (Unavailable)` : id}
      className={`flex flex-col items-center justify-center border transition-all duration-150 ${
        sleeper ? "w-full h-14 rounded-lg" : "w-11 h-11 rounded-lg"
      } ${
        isBooked
          ? "bg-[#202020] border-neutral-800 text-[#6A6A6A] cursor-not-allowed"
          : isSelected
            ? "bg-[#1DB954] border-[#1ED760] text-black shadow-[0_0_14px_rgba(29,185,84,0.35)]"
            : "bg-[#262626] border-neutral-700/80 text-white hover:border-[#1DB954] hover:bg-[#2E2E2E] cursor-pointer"
      }`}
    >
      {sleeper ? <BedDouble size={18} /> : <Armchair size={17} />}
      <span className="text-[10px] font-bold leading-none mt-0.5">{id}</span>
    </button>
  );
};

const SelectSeats = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { tripSeats, loading } = useSelector((state) => state.trip);

  const { tripId, busId, bus = {} } = location.state || {};

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [reserving, setReserving] = useState(false);

  // Fetch real seats for selected trip
  useEffect(() => {
    if (tripId) {
      dispatch(getTripSeats(tripId));
    }
  }, [dispatch, tripId]);

  // Bus information
  const isSleeper = bus.type?.toLowerCase().includes("sleeper");

  const busName = bus.name || "Bus";
  const fromCity = bus.from || "Source";
  const toCity = bus.to || "Destination";
  const departureTime = bus.departure || "--:--";
  const arrivalTime = bus.arrival || "--:--";
  const journeyDate = bus.date || "Journey date";

  const seatPrice = Number(bus.fare || 0);

  // Toggle selected seat
  const toggleSeat = (seatNumber) => {
    const seat = tripSeats.find((item) => item.seatNumber === seatNumber);

    if (!seat || seat.status !== "available") return;

    setSelectedSeats((prev) =>
      prev.includes(seatNumber)
        ? prev.filter((item) => item !== seatNumber)
        : [...prev, seatNumber],
    );
  };

  // Calculate journey duration
  const getDuration = () => {
    if (!bus.departureDateTime || !bus.arrivalDateTime) {
      return "";
    }

    const difference =
      new Date(bus.arrivalDateTime).getTime() -
      new Date(bus.departureDateTime).getTime();

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
  };

  const totalFare = selectedSeats.length * seatPrice;

  // Reserve selected seats
  const handleContinue = async () => {
    if (!tripId) {
      toast.error("Trip information is missing");
      return;
    }

    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }

    try {
      setReserving(true);

      for (const seatNumber of selectedSeats) {
        await dispatch(reserveSeat({ tripId, seatNumber })).unwrap();
      }

      toast.success("Seats reserved successfully!");

      navigate("/passenger-details", {
        state: {
          bus,
          tripId,
          busId,
          selectedSeats,
          totalFare,
        },
      });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to reserve seats. Please try again.",
      );

      setSelectedSeats([]);
      dispatch(getTripSeats(tripId));
    } finally {
      setReserving(false);
    }
  };

  // Missing trip information
  if (!tripId) {
    return (
      <div className="min-h-screen bg-[#151515] text-white flex flex-col items-center justify-center px-4">
        <h2 className="text-xl font-bold">Trip information not found</h2>
        <p className="text-sm text-[#B3B3B3] mt-2">
          Please select a bus from the Explore page.
        </p>
        <button
          onClick={() => navigate("/explore")}
          className="mt-5 px-6 py-3 rounded-full bg-[#1DB954] text-black font-bold"
        >
          Explore Buses
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#151515] text-white">
      {/* Journey Strip */}
      <div className="bg-[#1C1C1C] border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 ">
          <button
            onClick={() => navigate("/buses")}
            className="flex mb-4 items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Buses
          </button>
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase mb-2">
            Step 1 • Select Your Seats
          </p>

          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold text-white">
                {busName}
              </h1>

              <p className="text-[#B3B3B3] text-xs md:text-sm mt-1">
                {bus.category || ""} • {bus.type || "Bus"}
              </p>
            </div>

            <div className="flex items-center gap-6 md:gap-10">
              <div>
                <p className="text-xl font-extrabold text-white">
                  {departureTime}
                </p>
                <p className="text-[#B3B3B3] text-xs flex items-center gap-1 mt-0.5">
                  <MapPin size={13} className="text-[#1DB954]" />
                  {fromCity}
                </p>
              </div>

              <div className="text-center text-[#B3B3B3]">
                <Clock3 size={16} className="mx-auto mb-1 text-[#1DB954]" />
                <p className="text-[11px] font-semibold">
                  {getDuration() || "Journey"}
                </p>
                <div className="w-16 h-px bg-neutral-700 mt-1.5" />
              </div>

              <div>
                <p className="text-xl font-extrabold text-white">
                  {arrivalTime}
                </p>
                <p className="text-[#B3B3B3] text-xs flex items-center gap-1 mt-0.5">
                  <MapPinned size={13} className="text-[#1DB954]" />
                  {toCity}
                </p>
              </div>
            </div>

            <div className="text-[#B3B3B3] text-xs md:text-sm flex items-center gap-2 bg-[#262626] px-3.5 py-2 rounded-full border border-neutral-800">
              <CalendarDays size={15} className="text-[#1DB954]" />
              <span>{journeyDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-9">
        <div className="mb-7">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            Choose Your <span className="text-[#1DB954]">Seats</span>
          </h2>
          <p className="text-[#B3B3B3] text-sm mt-1">
            Tap any available seat to add or remove it from your trip.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-7 items-start">
          {/* Seat Selection Card */}
          <div className="bg-[#1C1C1C] border border-neutral-800/80 rounded-2xl p-5 md:p-7">
            {/* Seat Layout */}
            <div className="pb-6 mb-6 border-b border-neutral-800">
              <p className="font-bold text-base text-white">Seat Layout</p>
              <p className="text-[#B3B3B3] text-xs mt-0.5">
                {bus.type || "Seater"}
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-6 justify-center mb-7 text-xs font-medium text-[#B3B3B3]">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#262626] border border-neutral-600" />
                Available
              </div>

              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#1DB954]" />
                Selected
              </div>

              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#202020] border border-neutral-800" />
                Booked / Reserved
              </div>
            </div>

            {/* Bus Cabin */}
            <div className="max-w-[380px] mx-auto border border-neutral-800 rounded-3xl p-5 bg-[#151515]">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-5">
                <span className="text-[11px] font-bold tracking-widest text-[#6A6A6A] uppercase">
                  Front Cabin
                </span>

                <div className="flex items-center gap-1.5 text-[#B3B3B3]">
                  <BusFront size={20} className="text-[#1DB954]" />
                  <span className="text-[10px] font-bold tracking-wider">
                    DRIVER
                  </span>
                </div>
              </div>

              {loading ? (
                <p className="text-center text-[#B3B3B3] py-8">
                  Loading seats...
                </p>
              ) : tripSeats.length === 0 ? (
                <p className="text-center text-[#B3B3B3] py-8">
                  No seats available for this trip.
                </p>
              ) : (
                <div className="space-y-3">
                  {Array.from(
                    {
                      length: Math.ceil(tripSeats.length / (isSleeper ? 3 : 4)),
                    },
                    (_, row) => {
                      const seatsPerRow = isSleeper ? 3 : 4;

                      const rowSeats = tripSeats.slice(
                        row * seatsPerRow,
                        (row + 1) * seatsPerRow,
                      );

                      return (
                        <div
                          key={row}
                          className={
                            isSleeper
                              ? "grid grid-cols-[1fr_1fr_24px_1fr] gap-2.5 items-center"
                              : "grid grid-cols-[1fr_1fr_28px_1fr_1fr] gap-2 items-center justify-items-center"
                          }
                        >
                          {rowSeats.slice(0, 2).map((seat) => (
                            <SeatButton
                              key={seat.seatNumber}
                              id={`${isSleeper ? "L" : "S"}${seat.seatNumber}`}
                              seatNumber={seat.seatNumber}
                              sleeper={isSleeper}
                              isBooked={seat.status !== "available"}
                              isSelected={selectedSeats.includes(
                                seat.seatNumber,
                              )}
                              onToggle={toggleSeat}
                            />
                          ))}

                          <div />

                          {rowSeats.slice(2).map((seat) => (
                            <SeatButton
                              key={seat.seatNumber}
                              id={`${isSleeper ? "L" : "S"}${seat.seatNumber}`}
                              seatNumber={seat.seatNumber}
                              sleeper={isSleeper}
                              isBooked={seat.status !== "available"}
                              isSelected={selectedSeats.includes(
                                seat.seatNumber,
                              )}
                              onToggle={toggleSeat}
                            />
                          ))}
                        </div>
                      );
                    },
                  )}
                </div>
              )}

              <p className="text-center text-[#6A6A6A] text-[11px] font-medium mt-6">
                Rear of Bus
              </p>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:sticky lg:top-24 bg-[#1C1C1C] border border-neutral-800/80 rounded-2xl p-6">
            <h2 className="text-lg font-extrabold text-white mb-4">
              Booking Summary
            </h2>

            <div className="border-b border-neutral-800 pb-4 mb-4">
              <p className="text-[#B3B3B3] text-xs font-semibold uppercase tracking-wider mb-2.5">
                Selected Seats
              </p>

              {selectedSeats.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedSeats.map((seat) => (
                    <span
                      key={seat}
                      className="px-3 py-1 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] text-xs font-bold"
                    >
                      {`${isSleeper ? "L" : "S"}${seat}`}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[#6A6A6A] text-xs">No seats selected yet</p>
              )}
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#B3B3B3]">
                <span>Seats</span>
                <span className="text-white font-semibold">
                  {selectedSeats.length}
                </span>
              </div>

              <div className="flex justify-between text-[#B3B3B3]">
                <span>Price per seat</span>
                <span className="text-white font-semibold">₹{seatPrice}</span>
              </div>

              <div className="flex justify-between text-white font-extrabold text-base border-t border-neutral-800 pt-3.5">
                <span>Total Fare</span>
                <span className="text-[#1DB954]">₹{totalFare}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={selectedSeats.length === 0 || reserving || loading}
              onClick={handleContinue}
              className="w-full mt-6 py-3 rounded-full text-sm font-bold bg-[#1DB954] text-black hover:bg-[#1ED760] disabled:bg-[#262626] disabled:text-[#6A6A6A] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {reserving ? "Reserving Seats..." : "Continue"}
            </button>

            <p className="text-[#6A6A6A] text-xs text-center mt-3">
              Select at least one seat to continue.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectSeats;
