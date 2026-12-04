import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CreditCard, ShieldCheck, ArrowLeft, BusFront } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/services/api";

const Payment = () => {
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

  const [loading, setLoading] = useState(false);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const token = localStorage.getItem("token");
    try {
      if (!tripId || selectedSeats.length === 0 || passengers.length === 0) {
        toast.error("Booking details are missing");
        return;
      }

      setLoading(true);

      // Load Razorpay checkout
      const loaded = await loadRazorpay();

      if (!loaded) {
        toast.error("Unable to load payment gateway");
        setLoading(false);
        return;
      }

      // Create Razorpay order
      const orderResponse = await api.post(
        "/booking/create-order",
        {
          tripId,
          seats: selectedSeats,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const order = orderResponse.data.data;

      // Open Razorpay checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "RouteGlow",
        description: "Bus Ticket Booking",
        order_id: order.id,

        prefill: {
          name: passengers[0]?.name || "",
          email: contact.email || "",
          contact: contact.mobile || "",
        },

        theme: {
          color: "#6366f1",
        },

        handler: async function (response) {
          try {
            // Verify payment and confirm booking
            const verifyResponse = await api.post(
              "/booking/verify-payment",
              {
                ...response,
                tripId,
                seats: selectedSeats,
                passengers,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            toast.success("Payment successful! Booking confirmed.");

            navigate("/my-bookings", {
              state: {
                booking: verifyResponse.data.data,
              },
            });
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed",
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
            toast.error("Payment cancelled");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.on("payment.failed", function () {
        toast.error("Payment failed. Please try again.");
        setLoading(false);
      });

      paymentObject.open();
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || "Unable to start payment");

      setLoading(false);
    }
  };

  if (!tripId || selectedSeats.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold">Booking details not found</h2>
        <button
          onClick={() => navigate("/buses")}
          className="px-5 py-2 rounded-lg bg-indigo-600"
        >
          Back to Buses
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="bg-indigo-600/20 p-3 rounded-xl">
              <CreditCard className="text-indigo-400" size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Complete Payment</h1>
              <p className="text-slate-400 text-sm">
                Secure payment powered by Razorpay
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <BusFront className="text-indigo-400" />
              <h2 className="font-semibold">{bus.name || "RouteGlow Bus"}</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400">From</p>
                <p className="font-medium">{bus.from || "-"}</p>
              </div>

              <div>
                <p className="text-slate-400">To</p>
                <p className="font-medium">{bus.to || "-"}</p>
              </div>

              <div>
                <p className="text-slate-400">Journey Date</p>
                <p className="font-medium">{bus.date || "-"}</p>
              </div>

              <div>
                <p className="text-slate-400">Selected Seats</p>
                <p className="font-medium">{selectedSeats.join(", ")}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-400">Total Amount</span>
              <span className="text-3xl font-bold text-amber-400">
                ₹{Number(totalAmount).toLocaleString("en-IN")}
              </span>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 py-3.5 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
            >
              {loading
                ? "Processing..."
                : `Pay ₹${Number(totalAmount).toLocaleString("en-IN")}`}
            </button>

            <div className="flex justify-center items-center gap-2 text-slate-500 text-xs mt-5">
              <ShieldCheck size={15} />
              Secure test payment through Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
