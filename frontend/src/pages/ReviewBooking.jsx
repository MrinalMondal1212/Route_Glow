import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BusFront,
  CalendarDays,
  Clock,
  CreditCard,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

const ReviewBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    bus = {},
    tripId,
    busId,
    selectedSeats = [],
    passengers = [],
    contact = {},
    totalAmount = 0,
  } = location.state || {};

  const seatPrice = Number(bus.fare) || 0;
  const computedBaseFare =
    Number(totalAmount) || seatPrice * selectedSeats.length;

  

  const grandTotal = computedBaseFare ;

  const handleProceedToPayment = () => {
    navigate("/payment", {
      state: {
        bus,
        tripId,
        busId,
        selectedSeats,
        passengers,
        contact,
        totalAmount: grandTotal,
      },
    });
  };
  if (
    !tripId ||
    selectedSeats.length === 0 ||
    passengers.length !== selectedSeats.length
  ) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold">Booking details are incomplete</h2>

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
        {/* Page Heading & Stepper */}
        <div className="mb-8">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase mb-1.5">
            Step 04 of 05
          </p>

          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            Review Your <span className="text-[#1DB954]">Booking</span>
          </h1>

          <p className="text-[#B3B3B3] text-sm mt-1">
            Verify your journey schedule, passenger details, and contact info
            before payment.
          </p>

          {/* 5-Step Progress Bar */}
          <div className="grid grid-cols-5 gap-2 mt-5">
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#1DB954] rounded-full" />
            <div className="h-1.5 bg-[#282828] rounded-full" />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-7 items-start">
          {/* Left Column: Journey + Passengers + Contact */}
          <div className="flex flex-col gap-6">
            {/* 1. Journey Summary Card */}
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <BusFront className="text-[#1DB954]" size={20} />
                  <h2 className="font-extrabold text-lg text-white">
                    Journey Details
                  </h2>
                </div>

                <span className="bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] text-xs font-bold px-3 py-1 rounded-full">
                  {bus.type || "Bus"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center bg-[#121212] border border-neutral-800 rounded-xl p-4">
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
                  <div className="w-9 h-9 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center shrink-0">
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
                  <span>{bus.date || "Journey Date"}</span>
                </p>

                <p className="flex items-center gap-2">
                  <BusFront size={15} className="text-[#1DB954]" />
                  <span className="text-white font-semibold">
                    {bus.name || "Kalosona Travels"}
                  </span>
                </p>

                <p className="flex items-center gap-2">
                  <Users size={15} className="text-[#1DB954]" />
                  <span>{selectedSeats.length} Seat(s) Reserved</span>
                </p>
              </div>
            </div>

            {/* 2. Passenger Details Card */}
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <User className="text-[#1DB954]" size={20} />
                  <h2 className="text-lg font-extrabold text-white">
                    Passenger Details
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="text-xs font-bold text-[#1DB954] hover:underline cursor-pointer"
                >
                  Edit Details
                </button>
              </div>

              {passengers.length > 0 ? (
                <div className="space-y-3">
                  {passengers.map((passenger, index) => (
                    <div
                      key={passenger.seat || index}
                      className="flex flex-wrap items-center justify-between gap-4 bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-full bg-[#282828] flex items-center justify-center text-xs font-extrabold text-[#1DB954]">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-white">
                            {passenger.name}
                          </p>
                          <p className="text-xs text-[#B3B3B3] mt-0.5">
                            {passenger.gender} • {passenger.age} yrs
                          </p>
                        </div>
                      </div>

                      <span className="bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] px-3 py-1 rounded-full text-xs font-bold">
                        Seat {passenger.seat}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#6A6A6A]">
                  No passenger records found. Go back to add passenger details.
                </p>
              )}
            </div>

            {/* 3. Contact Details Card */}
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5 md:p-6">
              <h2 className="text-lg font-extrabold text-white mb-1">
                Ticket Delivery Contact
              </h2>
              <p className="text-xs text-[#B3B3B3] mb-4">
                E-ticket & SMS alerts will be sent to these details.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1DB954]/15 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-[#1DB954]" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#B3B3B3] uppercase font-bold">
                      Mobile Number
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {contact.mobile || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1DB954]/15 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-[#1DB954]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#B3B3B3] uppercase font-bold">
                      Email Address
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5 truncate">
                      {contact.email || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Fare Breakdown & Action Buttons */}
          <div className="h-fit lg:sticky lg:top-24 space-y-4">
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-6">
              <h2 className="text-lg font-extrabold text-white mb-5">
                Fare Breakdown
              </h2>

              <div className="mb-5 pb-4 border-b border-neutral-800">
                <p className="text-[#B3B3B3] text-xs font-semibold uppercase tracking-wider mb-2.5">
                  Selected Seats
                </p>

                {selectedSeats.length > 0 ? (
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
                ) : (
                  <p className="text-xs text-[#6A6A6A]">No seats selected</p>
                )}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#B3B3B3]">
                    Base Fare ({selectedSeats.length} × ₹
                    {seatPrice.toLocaleString("en-IN")})
                  </span>
                  <span className="font-semibold text-white">
                    ₹{computedBaseFare.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#B3B3B3]">Convenience & Tax</span>
                  
                </div>

                <div className="border-t border-neutral-800 pt-4 flex justify-between items-center">
                  <span className="font-bold text-white">Total Payable</span>
                  <span className="text-2xl text-[#1DB954] font-extrabold">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Proceed to Payment Button */}
              <button
                type="button"
                disabled={passengers.length === 0}
                onClick={handleProceedToPayment}
                className="w-full mt-6 bg-[#1DB954] hover:bg-[#1ED760] text-black disabled:bg-[#282828] disabled:text-[#6A6A6A] disabled:cursor-not-allowed py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CreditCard size={17} strokeWidth={2.5} />
                <span>Proceed to Payment</span>
              </button>

              {/* Back to Passenger Details Button */}
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full mt-3 bg-[#282828] hover:bg-[#333333] text-white border border-neutral-700 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>Back to Passenger Details</span>
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-[#B3B3B3] text-xs">
                <ShieldCheck size={15} className="text-[#1DB954]" />
                <span>100% Safe & Encrypted Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewBooking;
