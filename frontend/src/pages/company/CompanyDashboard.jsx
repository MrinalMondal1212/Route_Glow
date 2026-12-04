import {
  BusFront,
  Route,
  Ticket,
  Users,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Buses",
    value: "12",
    change: "Registered buses",
    icon: BusFront,
  },
  {
    title: "Active Trips",
    value: "08",
    change: "Currently scheduled",
    icon: Route,
  },
  {
    title: "Total Bookings",
    value: "248",
    change: "All time bookings",
    icon: Ticket,
  },
  {
    title: "Passengers",
    value: "186",
    change: "Total passengers",
    icon: Users,
  },
];

const recentBookings = [
  {
    id: "#RG1024",
    passenger: "Rahul Sharma",
    route: "Kolkata → Durgapur",
    date: "29 Nov 2026",
    status: "Confirmed",
  },
  {
    id: "#RG1025",
    passenger: "Priya Das",
    route: "Kolkata → Siliguri",
    date: "29 Nov 2026",
    status: "Confirmed",
  },
  {
    id: "#RG1026",
    passenger: "Amit Roy",
    route: "Kolkata → Asansol",
    date: "30 Nov 2026",
    status: "Pending",
  },
];

const CompanyDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-sm text-[#B3B3B3] mt-1">
          Here's what's happening with your bus operations.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-[#181818] hover:bg-[#282828] transition-colors p-6 rounded-xl border border-neutral-800/80"
            >
              <div className="flex justify-between items-center mb-5">
                <div className="w-11 h-11 rounded-lg bg-[#1DB954]/15 text-[#1DB954] flex items-center justify-center">
                  <Icon size={22} />
                </div>

                <ArrowUpRight size={18} className="text-[#6A6A6A]" />
              </div>

              <h2 className="text-3xl font-bold text-white">{item.value}</h2>

              <p className="text-sm font-semibold text-white mt-1">
                {item.title}
              </p>

              <p className="text-xs text-[#B3B3B3] mt-1.5">{item.change}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-[#181818] rounded-xl border border-neutral-800/80 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-neutral-800">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Bookings</h2>
            <p className="text-xs text-[#B3B3B3] mt-1">
              Latest customer reservations
            </p>
          </div>

          <button className="text-xs font-bold uppercase tracking-wider text-[#B3B3B3] hover:text-white transition-colors">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-neutral-800 text-[11px] uppercase tracking-wider text-[#B3B3B3]">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Booking ID</th>
                <th className="px-6 py-3.5 font-semibold">Passenger</th>
                <th className="px-6 py-3.5 font-semibold">Route</th>
                <th className="px-6 py-3.5 font-semibold">Travel Date</th>
                <th className="px-6 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-800/70">
              {recentBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="hover:bg-[#282828] transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-white">
                    {booking.id}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#B3B3B3]">
                    {booking.passenger}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#B3B3B3]">
                    {booking.route}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#B3B3B3]">
                    {booking.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        booking.status === "Confirmed"
                          ? "bg-[#1DB954]/15 text-[#1DB954]"
                          : "bg-amber-400/15 text-amber-300"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;