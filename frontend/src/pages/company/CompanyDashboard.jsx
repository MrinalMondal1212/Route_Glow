import CompanySidebar from "../../components/company/CompanySidebar";
import CompanyNavbar from "../../components/company/CompanyNavbar";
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
    <div className="min-h-screen flex bg-[#ECEEF2]">
      <CompanySidebar />

      <div className="flex-1 min-w-0">
        <CompanyNavbar />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800">
              Dashboard Overview
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Here's what's happening with your bus operations.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-5 mb-8">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-[#F9FAFB] p-6 rounded-2xl border border-slate-200/80 shadow-sm"
                >
                  <div className="flex justify-between items-center mb-5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100/70 text-indigo-600 flex items-center justify-center">
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight size={19} className="text-slate-400" />
                  </div>

                  <h2 className="text-3xl font-bold text-slate-800">
                    {item.value}
                  </h2>

                  <p className="text-sm font-semibold text-slate-700 mt-1">
                    {item.title}
                  </p>

                  <p className="text-xs text-slate-400 mt-2">
                    {item.change}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#F9FAFB] rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="flex justify-between items-center p-6 border-b border-slate-200/80">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Recent Bookings
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Latest customer reservations
                </p>
              </div>

              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#F1F3F7] text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Booking ID</th>
                    <th className="px-6 py-4">Passenger</th>
                    <th className="px-6 py-4">Route</th>
                    <th className="px-6 py-4">Travel Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-t border-slate-200/70 hover:bg-[#F3F5F9] transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                        {booking.id}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {booking.passenger}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {booking.route}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {booking.date}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            booking.status === "Confirmed"
                              ? "bg-emerald-100/80 text-emerald-700"
                              : "bg-amber-100/80 text-amber-700"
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
        </main>
      </div>
    </div>
  );
};

export default CompanyDashboard;