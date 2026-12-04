import React, { useState } from "react";
import {
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "24/7 Support Hotline",
    primary: "+91 7548034453",
    secondary: "Instant assistance for active trips & bookings",
  },
  {
    icon: Mail,
    title: "Email Support",
    primary: "mrinalmondal9883@gmail.com",
    secondary: "Replies within 2 hours for charters & refunds",
  },
  {
    icon: MapPin,
    title: "Head Office",
    primary: "1250 Charter Blvd, Suite 400",
    secondary: "New York, NY 10001 • Mon–Sun, 24 Hours",
  },
];

const INQUIRY_TOPICS = [
  "Ticket & Seat Booking",
  "Custom Bus Charter",
  "Cancellation & Refund",
  "Operator Partnership",
  "Other Inquiry",
];

const QUICK_FAQS = [
  {
    q: "How early should I arrive at the boarding point?",
    a: "Please arrive at least 20 minutes before scheduled departure with your RouteGlow e-ticket and a valid government ID.",
  },
  {
    q: "Can I cancel or reschedule a confirmed ticket?",
    a: "Yes. Upcoming tickets can be cancelled directly from the My Bookings page prior to departure.",
  },
  {
    q: "How do I book an entire bus for a wedding or corporate trip?",
    a: "Select 'Custom Bus Charter' in the form with your travel date, route, and passenger count for a tailored quote.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Ticket & Seat Booking",
    message: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name and message.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("Message sent! Our team will get back to you shortly.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      topic: "Ticket & Seat Booking",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white py-14 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[#1DB954] text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
            <Minus size={16} /> Get In Touch
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
            Contact <span className="text-[#1DB954]">RouteGlow</span>
          </h1>

          <p className="text-[#B3B3B3] text-sm md:text-base mt-3 max-w-2xl">
            Have a question about an upcoming journey, seat reservation, or
            custom group charter? Our support team is available around the
            clock.
          </p>
        </div>

        {/* 3-Column Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-[#181818] hover:bg-[#282828] transition-colors border border-neutral-800/80 rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center text-[#1DB954] shrink-0">
                  <Icon size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
                    {card.title}
                  </p>
                  <h2 className="text-base font-extrabold text-white mt-1 break-all">
                    {card.primary}
                  </h2>
                  <p className="text-xs text-[#B3B3B3] mt-1.5 leading-relaxed">
                    {card.secondary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid: Form + FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Contact Form (7 cols) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#181818] border border-neutral-800/80 rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
              <div className="w-10 h-10 rounded-xl bg-[#1DB954] text-black flex items-center justify-center shrink-0">
                <MessageSquare size={19} strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Send Us a Message
                </h2>
                <p className="text-xs text-[#B3B3B3]">
                  Fill out the details below and we’ll respond promptly
                </p>
              </div>
            </div>

            {/* Topic Pills */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#B3B3B3] mb-2.5">
                Inquiry Topic
              </label>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleChange("topic", topic)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      formData.topic === topic
                        ? "bg-[#1DB954] text-black"
                        : "bg-[#282828] text-[#B3B3B3] hover:text-white"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-[#282828] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full bg-[#282828] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#282828] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-[#B3B3B3] mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Tell us about your route, PNR number, or charter requirements..."
                className="w-full bg-[#282828] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-[#6A6A6A] outline-none focus:border-[#1DB954] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#1DB954] hover:bg-[#1ED760] text-black font-bold text-sm py-3.5 rounded-full transition-colors cursor-pointer"
            >
              <Send size={16} strokeWidth={2.5} />
              <span>Send Message</span>
            </button>
          </form>

          {/* Right Column: Quick FAQs & Support Guarantee (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Headphones size={20} className="text-[#1DB954]" />
                <h2 className="text-lg font-extrabold text-white">
                  Quick Help & FAQs
                </h2>
              </div>

              <div className="space-y-3">
                {QUICK_FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="bg-[#121212] border border-neutral-800 rounded-xl p-4"
                  >
                    <h3 className="text-sm font-bold text-white">{item.q}</h3>
                    <p className="text-xs text-[#B3B3B3] mt-1.5 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#181818] border border-neutral-800/80 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={20} className="text-[#1DB954]" />
                <h3 className="text-base font-extrabold text-white">
                  Dedicated Trip Assistance
                </h3>
              </div>

              <p className="text-xs text-[#B3B3B3] leading-relaxed">
                Need immediate help while boarding or en route? Call our 24/7
                dispatch desk with your PNR ID for real-time bus and driver
                coordination.
              </p>

              <div className="flex items-center gap-2 text-xs font-semibold text-[#1DB954] pt-1">
                <Clock size={14} />
                <span>Average response time: under 15 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;