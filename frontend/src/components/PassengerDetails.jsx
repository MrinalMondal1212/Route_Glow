import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  BusFront,
  Clock,
  User,
  Users,
  CalendarDays,
} from "lucide-react";

const PassengerDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    bus = {},
    tripId,
    busId,
    selectedSeats = [],
    totalFare,
  } = location.state || {};

  const seatPrice = Number(bus.fare) || 0;
  const totalAmount = Number(totalFare) || seatPrice * selectedSeats.length;

  const [passengers, setPassengers] = useState(
    selectedSeats.map((seat) => ({
      seat,
      name: "",
      age: "",
      gender: "",
    })),
  );

  const [contact, setContact] = useState({
    mobile: "",
    email: "",
  });

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;
    setPassengers(updatedPassengers);
  };

  const handleContactChange = (field, value) => {
    setContact({
      ...contact,
      [field]: value,
    });
  };

  const handleContinue = () => {
    const validPassengers = passengers.every(
      (passenger) =>
        passenger.name.trim() &&
        Number(passenger.age) >= 1 &&
        Number(passenger.age) <= 120 &&
        passenger.gender,
    );

    if (!validPassengers) {
      alert("Please enter valid details for all passengers.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(contact.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(contact.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    navigate("/review-booking", {
      state: {
        bus,
        tripId,
        busId,
        selectedSeats,
        passengers,
        contact,
        totalAmount,
      },
    });
  };
  if (!tripId || selectedSeats.length === 0) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold">No trip or seats selected</h2>
        <button
          onClick={() => navigate("/buses")}
          className="bg-[#1DB954] text-black px-5 py-2 rounded-full font-bold"
        >
          Back to Buses
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase mb-1.5">
            Step 03 of 05
          </p>

          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            Passenger Details
          </h1>

          <p className="text-[#B3B3B3] text-sm mt-1">
            Enter passenger information to continue your journey.
          </p>

          {/* Progress Bar */}
          <div className="grid grid-cols-5 gap-2 mt-5">
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#282828] rounded-full" />
            <div className="h-1.5 bg-[#282828] rounded-full" />
          </div>
        </div>

        {/* Journey Summary Card */}
        <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6 mb-7">
          <div className="flex items-center gap-2 mb-5">
            <BusFront className="text-[#1DB954]" size={20} />
            <h2 className="font-bold text-base text-white">Journey Details</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            <div>
              <p className="text-[#B3B3B3] text-[11px] font-bold tracking-wider uppercase mb-1">
                From
              </p>

              <h3 className="text-xl font-extrabold text-white">
                {bus.from || "Kolkata"}
              </h3>
              <p className="text-[#B3B3B3] text-xs mt-1 flex items-center gap-1">
                <Clock size={13} className="text-[#1DB954]" />
                {bus.departure || "08:30 AM"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-neutral-700" />
              <div className="w-9 h-9 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center">
                <BusFront className="text-[#1DB954]" size={18} />
              </div>
              <div className="h-px flex-1 bg-neutral-700" />
            </div>

            <div className="md:text-right">
              <p className="text-[#B3B3B3] text-[11px] font-bold tracking-wider uppercase mb-1">
                To
              </p>
              <h3 className="text-xl font-extrabold text-white">
                {bus.to || "Digha"}
              </h3>
              <p className="text-[#B3B3B3] text-xs mt-1 flex items-center md:justify-end gap-1">
                <Clock size={13} className="text-[#1DB954]" />
                {bus.arrival || "04:50 PM"}
              </p>
            </div>
          </div>

          <div className="border-t border-neutral-800 mt-5 pt-4 flex flex-wrap gap-6 text-xs text-[#B3B3B3]">
            <p className="flex items-center gap-2">
              <CalendarDays size={15} className="text-[#1DB954]" />
              <span>{bus.date || "Journey date"}</span>
            </p>

            <p className="flex items-center gap-2">
              <BusFront size={15} className="text-[#1DB954]" />
              <span>{bus.name || "Selected Bus"}</span>
            </p>

            <p className="flex items-center gap-2">
              <Users size={15} className="text-[#1DB954]" />
              <span>{selectedSeats.length} Passenger(s)</span>
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-7 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {/* Passenger Information */}
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6">
              <div className="flex items-center gap-2 mb-5">
                <User className="text-[#1DB954]" size={20} />
                <h2 className="text-lg font-extrabold text-white">
                  Passenger Information
                </h2>
              </div>

              {passengers.length === 0 && (
                <p className="text-[#1DB954] text-sm">
                  No seats received. Please select seats before continuing.
                </p>
              )}

              <div className="space-y-4">
                {passengers.map((passenger, index) => (
                  <div
                    key={passenger.seat}
                    className="border border-neutral-800 bg-[#121212] rounded-xl p-4"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-sm text-white">
                        Passenger {index + 1}
                      </h3>

                      <span className="bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] px-3 py-1 rounded-full text-xs font-bold">
                        Seat {passenger.seat}
                      </span>
                    </div>

                    {/* Full Name */}
                    <div className="mb-4">
                      <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                        Full Name
                      </label>

                      <input
                        type="text"
                        placeholder="Enter passenger name"
                        value={passenger.name}
                        onChange={(e) =>
                          handlePassengerChange(index, "name", e.target.value)
                        }
                        className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Age */}
                      <div>
                        <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                          Age
                        </label>

                        <input
                          type="number"
                          min="1"
                          max="120"
                          placeholder="Enter age"
                          value={passenger.age}
                          onChange={(e) =>
                            handlePassengerChange(index, "age", e.target.value)
                          }
                          className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                        />
                      </div>

                      {/* Gender */}
                      <div>
                        <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                          Gender
                        </label>

                        <select
                          value={passenger.gender}
                          onChange={(e) =>
                            handlePassengerChange(
                              index,
                              "gender",
                              e.target.value,
                            )
                          }
                          className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#1DB954] transition-colors"
                        >
                          <option value="">Select gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6">
              <h2 className="text-lg font-extrabold text-white mb-1">
                Contact Information
              </h2>

              <p className="text-[#B3B3B3] text-xs mb-5">
                Your ticket and booking updates will be sent here.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Enter 10-digit mobile number"
                    value={contact.mobile}
                    onChange={(e) =>
                      handleContactChange(
                        "mobile",
                        e.target.value.replace(/\D/g, ""),
                      )
                    }
                    className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={contact.email}
                    onChange={(e) =>
                      handleContactChange("email", e.target.value)
                    }
                    className="w-full bg-[#282828] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="h-fit lg:sticky lg:top-24">
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-6">
              <h2 className="text-lg font-extrabold text-white mb-5">
                Booking Summary
              </h2>

              <div className="mb-5 pb-4 border-b border-neutral-800">
                <p className="text-[#B3B3B3] text-xs font-semibold uppercase tracking-wider mb-2.5">
                  Selected Seats
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedSeats.map((seat) => (
                    <span
                      key={seat}
                      className="bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] px-3 py-1 rounded-full text-xs font-bold"
                    >
                      {seat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#B3B3B3]">Passengers</span>
                  <span className="font-semibold text-white">
                    {selectedSeats.length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#B3B3B3]">Ticket Fare</span>
                  <span className="font-semibold text-white">
                    ₹{seatPrice.toLocaleString("en-IN")} ×{" "}
                    {selectedSeats.length}
                  </span>
                </div>

                <div className="border-t border-neutral-800 pt-4 flex justify-between items-center">
                  <span className="font-bold text-white">Total Amount</span>
                  <span className="text-2xl text-[#1DB954] font-extrabold">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleContinue}
                disabled={selectedSeats.length === 0}
                className="w-full mt-6 bg-[#1DB954] hover:bg-[#1ED760] text-black disabled:bg-[#282828] disabled:text-[#6A6A6A] disabled:cursor-not-allowed py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Continue to Review</span>
                <ArrowRight size={17} strokeWidth={2.5} />
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-[#B3B3B3] text-xs">
                <ShieldCheck size={15} className="text-[#1DB954]" />
                <span>Your information is secure</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-white mt-4 transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Back to Seat Selection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;
