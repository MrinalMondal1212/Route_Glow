
import { NavLink } from "react-router-dom";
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
  BuildingComplex,
  UserStar,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/company/dashboard", icon: LayoutDashboard },
  { name: "All Buses", path: "/admin/buses", icon: BusFront },
  { name: "Create Bus", path: "/admin/create-bus", icon: PlusCircle },
  { name: "Routes & Trips", path: "/company/trips", icon: Route },
  { name: "Create Trip", path: "/company/create-trip", icon: CalendarPlus },
  { name: "All Bookings", path: "/company/bookings", icon: Ticket },
  { name: "All Customer", path: "/company/passengers", icon: Users },
  { name: "Destinations", path: "/company/destinations", icon: MapPin },
  { name: "All Company", path: "/all/company", icon: BuildingComplex },
  { name: "Reviews", path: "/all/reviews", icon: UserStar },
];

const AdminSidebar = () => {
  return (
    <aside className="w-[260px] min-h-screen bg-[#020617] text-white flex flex-col px-5 py-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 bg-[#6366F1] rounded-xl flex items-center justify-center">
          <BusFront size={25} />
        </div>

        <div>
          <h1 className="text-xl font-extrabold">RouteGlow</h1>
          <p className="text-xs text-gray-400">Company Panel</p>
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
        Main Menu
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#6366F1] text-white shadow-lg shadow-indigo-500/20"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-800">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={19} />
          LogOut
        </NavLink>
      </div>
    </aside>
  );
};

export default AdminSidebar;
