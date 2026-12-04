import { BusFront, Route, Ticket, Users, ArrowUpRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  approveCompany,
  getAllCompany,
  getAllpendingCompany,
  getAllUser,
  rejectCompanies,
} from "@/features/admin/adminSlice";
import { getPublicBus } from "@/features/bus/busSlice";

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { publicBuses } = useSelector((state) => state.bus);
  const {allUsers} = useSelector((state)=> state.admin)
  const {allCompany} = useSelector((state)=> state.admin)
  const { pendingCompanies, loading, error, updatingCompanyId } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(getAllpendingCompany());
    dispatch(getAllUser())
    dispatch(getAllCompany())
    dispatch(getPublicBus());
  }, [dispatch]);
  
  const stats = [
    {
      title: "Total Buses",
      value: Array.isArray(publicBuses) ? publicBuses.length : 0,
      note: "Registered buses",
      icon: BusFront,
    },
    {
      title: "Active Users",
      value: Array.isArray(allUsers) ? allUsers.length : 0,
      note: "Registerd Users",
      icon: Route,
    },
    {
      title: "Total Company",
      value: Array.isArray(allCompany) ? allCompany.length : 0,
      note: "All-time bookings",
      icon: Ticket,
    },
    {
      title: "Passengers",
      value: "186",
      note: "Total passengers",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Summary of bus operations and pending company approvals.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white p-5 rounded-xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-[#6366F1] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <ArrowUpRight size={18} className="text-slate-400" />
              </div>

              <p className="text-2xl font-bold text-slate-800">{item.value}</p>
              <p className="text-sm font-medium text-slate-700 mt-0.5">{item.title}</p>
              <p className="text-xs text-slate-400 mt-1">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* Pending Companies Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Recent Company Registrations
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review and approve bus operators
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                <th className="px-6 py-3">Company ID</th>
                <th className="px-6 py-3">Company Name</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-slate-500">
                    Loading companies...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-red-500">
                    {error}
                  </td>
                </tr>
              ) : pendingCompanies?.length > 0 ? (
                pendingCompanies.map((company) => {
                  const isBusy = updatingCompanyId === company._id;
                  return (
                    <tr key={company._id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 text-slate-500 font-mono text-xs">
                        {company._id.slice(-6).toUpperCase()}
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-slate-800">
                        {company.companyName}
                      </td>
                      <td className="px-6 py-3.5 text-slate-600">
                        {new Date(company.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                          {company.companyStatus}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            disabled={isBusy}
                            onClick={() => dispatch(approveCompany(company._id))}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-indigo-600 disabled:opacity-50 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            disabled={isBusy}
                            onClick={() => dispatch(rejectCompanies(company._id))}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-slate-500">
                    No pending companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;