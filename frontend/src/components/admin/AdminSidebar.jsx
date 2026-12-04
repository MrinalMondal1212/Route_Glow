import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BusFront,
  PlusCircle,
  Route,
  CalendarPlus,
  Ticket,
  Users,
  MapPin,
  LogOut,
  Building2,
  Star,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { Logout } from "@/features/auth/authSlice";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "All Buses", path: "/admin/allbuses", icon: BusFront },
  { name: "All Customers", path: "/admin/alluser", icon: Users },
  { name: "All Companies", path: "/admin/allcompany", icon: Building2 },
  { name: "Create Bus", path: "/admin/create-bus", icon: PlusCircle },
  { name: "Routes & Trips", path: "/company/trips", icon: Route },
  { name: "All Bookings", path: "/company/bookings", icon: Ticket },
  { name: "Destinations", path: "/company/destinations", icon: MapPin },
  { name: "Reviews", path: "/all/reviews", icon: Star },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(Logout());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="w-[260px] h-screen bg-[#020617] text-white flex flex-col px-4 py-6 border-r border-slate-800">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-10 h-10 bg-[#6366F1] rounded-xl flex items-center justify-center shrink-0">
          <BusFront size={22} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">RouteGlow</h1>
          <p className="text-xs text-slate-400">Admin Panel</p>
        </div>
      </div>

      <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
        Main Menu
      </p>

      <nav className="flex flex-col gap-1 overflow-y-auto pr-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#6366F1] text-white"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/70 hover:text-white w-full transition-colors"
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;