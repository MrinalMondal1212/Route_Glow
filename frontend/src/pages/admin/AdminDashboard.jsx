import {
  BusFront,
  Route,
  Ticket,
  Users,
  ArrowUpRight,
} from "lucide-react";
import AdminNavbar from "@/components/admin/AdminNavbar";
import AdminSidebar from "@/components/admin/AdminSidebar";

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

const recentRegister = [
  {
    companyid: "#RG1024",
    companyName: "Green Line",
    date: "29 Nov 2026",
    status: "Confirmed",
  },
  {
    companyid: "#RG1024",
    companyName: "Lalo Line",
    date: "29 Nov 2026",
    status: "Confirmed",
  },
  {
    companyid: "#RG1024",
    companyName: "kalosona express Line",
    date: "29 Nov 2026",
    status: "Confirmed",
  },
  
];

const AdminDashboard = () => {
  return (
    <div className="min-h-screen flex bg-[#EFECE6]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminNavbar />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-stone-800">
              Dashboard Overview
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Here's what's happening with your bus operations.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-5 mb-8">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-200/90 shadow-sm"
                >
                  <div className="flex justify-between items-center mb-5">
                    <div className="w-12 h-12 rounded-xl bg-teal-100/70 text-teal-700 flex items-center justify-center">
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight size={19} className="text-stone-400" />
                  </div>

                  <h2 className="text-3xl font-bold text-stone-800">
                    {item.value}
                  </h2>

                  <p className="text-sm font-semibold text-stone-700 mt-1">
                    {item.title}
                  </p>

                  <p className="text-xs text-stone-400 mt-2">
                    {item.change}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#FAF8F5] rounded-2xl border border-stone-200/90 shadow-sm">
            <div className="flex justify-between items-center p-6 border-b border-stone-200/90">
              <div>
                <h2 className="text-lg font-bold text-stone-800">
                  Recent Registers
                </h2>
                <p className="text-sm text-stone-500 mt-1">
                  Latest company registration
                </p>
              </div>

              <button className="text-sm font-semibold text-teal-700 hover:text-teal-900">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#F3EFEA] text-xs uppercase text-stone-500">
                  <tr>
                    <th className="px-6 py-4">Company ID</th>
                    <th className="px-6 py-4">Company Name</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentRegister.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-t border-stone-200/80 hover:bg-[#F5F2ED] transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-stone-700">
                        {booking.companyid}
                      </td>

                      <td className="px-6 py-4 text-sm text-stone-600">
                        {booking.companyName}
                      </td>

                      

                      <td className="px-6 py-4 text-sm text-stone-600">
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

export default AdminDashboard;