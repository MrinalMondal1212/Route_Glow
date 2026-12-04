import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Users,
  Search,
  X,
  ArrowRight,
  BusFront,
  Download,
  Ban,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import api from "@/services/api";

const STATUS_TABS = ["All", "Upcoming", "Completed", "Cancelled"];

const STATUS_STYLES = {
  Upcoming: "bg-[#1DB954]/15 text-[#1DB954] border-[#1DB954]/30",
  Completed: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  Cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/booking/my-bookings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const formattedBookings = (response.data.data || []).map((item) => {
          const trip = item.tripId || {};
          const bus = trip.busId || {};

          const journeyDate = new Date(trip.departureDateTime);
          const arrivalDate = new Date(trip.arrivalDateTime);

          let status = "Upcoming";

          if (item.bookingStatus === "cancelled") {
            status = "Cancelled";
          } else if (journeyDate < new Date()) {
            status = "Completed";
          }

          const seatPrefix =
            bus.busType?.toLowerCase() === "sleeper" ? "L" : "S";

          return {
            ...item,
            id: item.bookingReference,
            busName: bus.busName || "RouteGlow Bus",
            busType: bus.busType || "Bus",
            from: bus.source || "-",
            to: bus.destination || "-",
            date: trip.departureDateTime
              ? journeyDate.toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "-",
            departure: trip.departureDateTime
              ? journeyDate.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "-",
            arrival: trip.arrivalDateTime
              ? arrivalDate.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "-",
            seats: (item.seats || []).map((seat) => `${seatPrefix}${seat}`),
            passengers: (item.passengers || []).map((passenger) => ({
              ...passenger,
              seat: `${seatPrefix}${passenger.seatNumber}`,
            })),
            totalFare: item.totalAmount || 0,
            status,
            bookedOn: item.createdAt
              ? new Date(item.createdAt).toLocaleDateString("en-IN")
              : "-",
          };
        });

        setBookings(formattedBookings);
      } catch (error) {
        console.log(error);
        toast.error(
          error.response?.data?.message || "Unable to load bookings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter((item) => {
      const matchesTab = activeTab === "All" || item.status === activeTab;
      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !query ||
        item.id?.toLowerCase().includes(query) ||
        item.busName?.toLowerCase().includes(query) ||
        item.from?.toLowerCase().includes(query) ||
        item.to?.toLowerCase().includes(query);

      return matchesTab && matchesSearch;
    });
  }, [bookings, activeTab, searchQuery]);

  const handleCancelBooking = () => {
    toast.error("Booking cancellation will be connected next.");
  };

  const handleDownloadTicket = () => {
    toast.success("Ticket download will be added next.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center">
        <p className="text-sm text-[#B3B3B3]">Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white px-4 py-10 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div>
            <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase mb-1.5">
              Your Journeys
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              My <span className="text-[#1DB954]">Bookings</span>
            </h1>
            <p className="text-sm text-[#B3B3B3] mt-1.5">
              View and manage all your bus bookings in one place.
            </p>
          </div>

          <NavLink
            to="/buses"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors text-xs sm:text-sm font-bold self-start md:self-auto"
          >
            <span>Book a Trip</span>
            <ArrowRight size={17} strokeWidth={2.5} />
          </NavLink>
        </div>

        {/* Booking Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Total Bookings",
              value: bookings.length,
              icon: Ticket,
            },
            {
              label: "Upcoming Trips",
              value: bookings.filter((b) => b.status === "Upcoming").length,
              icon: BusFront,
            },
            {
              label: "Completed Trips",
              value: bookings.filter((b) => b.status === "Completed").length,
              icon: CalendarDays,
            },
          ].map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#B3B3B3]">
                      {stat.label}
                    </p>
                    <h2 className="text-3xl font-extrabold text-white mt-1.5">
                      {stat.value}
                    </h2>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954]">
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Tabs & Search */}
        <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-4 md:p-5 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#1DB954] text-black"
                      : "bg-[#282828] text-[#B3B3B3] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PNR, bus, or route..."
                className="w-full bg-[#282828] border border-neutral-700 rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Booking List */}
        <div className="space-y-5">
          {filteredBookings.length === 0 ? (
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl py-16 px-4 text-center">
              <div className="w-14 h-14 rounded-full bg-[#282828] flex items-center justify-center mx-auto mb-4">
                <Ticket size={26} className="text-[#1DB954]" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                No bookings found
              </h3>
              <p className="text-sm text-[#B3B3B3] mt-1.5">
                Your bookings will appear here after you book a trip.
              </p>
              <NavLink
                to="/buses"
                className="inline-flex mt-6 px-6 py-3 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black text-xs sm:text-sm font-bold transition-colors"
              >
                Explore Buses
              </NavLink>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-[#181818] hover:bg-[#1E1E1E] transition-colors border border-neutral-800/80 rounded-2xl overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-5 md:p-6 border-b border-neutral-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954]">
                      <BusFront size={22} />
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-white">
                        {booking.busName}
                      </h3>
                      <p className="text-xs text-[#B3B3B3] mt-0.5">
                        {booking.busType}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full border text-xs font-bold ${
                        STATUS_STYLES[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>

                    <span className="text-xs text-[#B3B3B3] bg-[#282828] px-3 py-1.5 rounded-lg">
                      PNR:{" "}
                      <span className="text-white font-bold">
                        {booking.id}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Route Details */}
                <div className="p-5 md:p-6">
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-5 items-center bg-[#121212] border border-neutral-800 rounded-xl p-4">
                    <div>
                      <p className="text-xl font-extrabold text-white">
                        {booking.departure}
                      </p>
                      <p className="text-xs text-[#B3B3B3] font-medium mt-1 flex items-center gap-1">
                        <MapPin size={13} className="text-[#1DB954]" />
                        {booking.from}
                      </p>
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-[#6A6A6A]">
                      <div className="w-12 h-px bg-neutral-700" />
                      <BusFront size={18} className="text-[#1DB954]" />
                      <div className="w-12 h-px bg-neutral-700" />
                    </div>

                    <div className="md:text-right">
                      <p className="text-xl font-extrabold text-white">
                        {booking.arrival}
                      </p>
                      <p className="text-xs text-[#B3B3B3] font-medium mt-1 flex items-center md:justify-end gap-1">
                        <MapPin size={13} className="text-[#1DB954]" />
                        {booking.to}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-5 border-t border-neutral-800">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B3B3B3] mb-1.5">
                        Journey Date
                      </p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                        <CalendarDays size={15} className="text-[#1DB954]" />
                        <span>{booking.date}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B3B3B3] mb-1.5">
                        Seats
                      </p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                        <Ticket size={15} className="text-[#1DB954]" />
                        <span>{booking.seats.join(", ") || "-"}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B3B3B3] mb-1.5">
                        Passengers
                      </p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                        <Users size={15} className="text-[#1DB954]" />
                        <span>{booking.passengers.length}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B3B3B3] mb-1.5">
                        Total Fare
                      </p>
                      <p className="text-lg font-extrabold text-[#1DB954]">
                        ₹{booking.totalFare.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 md:px-6 py-4 bg-[#121212] border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#6A6A6A]">
                    Booked on: {booking.bookedOn}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTicket(booking)}
                      className="px-4 py-2 rounded-full bg-[#282828] hover:bg-[#333333] text-xs font-bold text-white transition-colors cursor-pointer"
                    >
                      View Ticket
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadTicket}
                      className="px-4 py-2 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={14} strokeWidth={2.5} />
                      <span>E-Ticket</span>
                    </button>

                    {booking.status === "Upcoming" && (
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(booking._id)}
                        className="px-4 py-2 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Ban size={14} />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Ticket Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#181818] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-[#1DB954] text-[11px] font-bold tracking-widest uppercase">
                  RouteGlow E-Ticket
                </p>
                <h2 className="text-xl font-extrabold text-white mt-0.5">
                  Booking Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="p-2 rounded-full bg-[#282828] text-[#B3B3B3] hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#B3B3B3]">
                    PNR
                  </p>
                  <p className="font-bold text-white mt-0.5">
                    {selectedTicket.id}
                  </p>
                </div>

                <span
                  className={`h-fit px-3 py-1 rounded-full border text-xs font-bold ${
                    STATUS_STYLES[selectedTicket.status]
                  }`}
                >
                  {selectedTicket.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-[#121212] border border-neutral-800 rounded-xl p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#B3B3B3]">
                    Bus
                  </p>
                  <p className="font-bold text-white text-sm mt-1">
                    {selectedTicket.busName}
                  </p>
                  <p className="text-xs text-[#B3B3B3]">
                    {selectedTicket.busType}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase text-[#B3B3B3]">
                    Journey Date
                  </p>
                  <p className="font-bold text-white text-sm mt-1">
                    {selectedTicket.date}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase text-[#B3B3B3]">
                    From
                  </p>
                  <p className="font-bold text-white text-sm mt-1">
                    {selectedTicket.from}
                  </p>
                  <p className="text-xs text-[#B3B3B3]">
                    {selectedTicket.departure}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase text-[#B3B3B3]">
                    To
                  </p>
                  <p className="font-bold text-white text-sm mt-1">
                    {selectedTicket.to}
                  </p>
                  <p className="text-xs text-[#B3B3B3]">
                    {selectedTicket.arrival}
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B3B3B3] mb-3">
                  Passenger Details
                </p>

                <div className="space-y-2.5">
                  {selectedTicket.passengers.map((passenger, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3"
                    >
                      <div>
                        <p className="font-bold text-sm text-white">
                          {passenger.name}
                        </p>
                        <p className="text-xs text-[#B3B3B3]">
                          {passenger.age} years · {passenger.gender}
                        </p>
                      </div>

                      <span className="bg-[#1DB954]/15 text-[#1DB954] text-xs font-bold px-3 py-1 rounded-full">
                        {passenger.seat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4 flex justify-between items-center">
                <span className="text-sm text-[#B3B3B3]">Total Paid</span>
                <span className="text-xl font-extrabold text-[#1DB954]">
                  ₹{selectedTicket.totalFare.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                type="button"
                onClick={handleDownloadTicket}
                className="w-full py-3 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download size={16} strokeWidth={2.5} />
                <span>Download E-Ticket</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;