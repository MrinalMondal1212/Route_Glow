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
  History,
  LogOut,
  Cog,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/company/dashboard", icon: LayoutDashboard },
  { name: "My Buses", path: "/company/my-buses", icon: BusFront },
  { name: "Create Bus", path: "/company/create-bus", icon: PlusCircle },
  { name: "Create Trip", path: "/company/trips", icon: CalendarPlus },
  { name: "Edit Bus", path: "/company/edit-bus", icon: Cog },
  { name: "Edit Trips", path: "/company/edit-trips", icon: Cog },
  { name: "Passengers", path: "/company/passengers", icon: Users },
  { name: "Bookings", path: "/company/bookings", icon: Ticket },

  
];

const CompanySidebar = () => {
  return (
    <aside className="w-[260px] h-screen bg-black text-white flex flex-col px-4 py-6 border-r border-neutral-900">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-10 h-10 bg-[#1DB954] text-black rounded-xl flex items-center justify-center shrink-0">
          <BusFront size={22} strokeWidth={2.3} />
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-white">
            RouteGlow
          </h1>
          <p className="text-xs text-[#B3B3B3]">Company Panel</p>
        </div>
      </div>

      <p className="text-[11px] font-bold text-[#6A6A6A] uppercase tracking-widest px-3 mb-3">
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
                    ? "bg-[#282828] text-white font-semibold"
                    : "text-[#B3B3B3] hover:bg-[#181818] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    className={isActive ? "text-[#1DB954]" : ""}
                  />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-neutral-900">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#B3B3B3] hover:bg-[#181818] hover:text-white transition-colors"
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default CompanySidebar;