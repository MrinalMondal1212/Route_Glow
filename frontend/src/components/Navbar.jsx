import React, { useState } from "react";
import { BusFront, LogIn, LogOut, Menu, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Logout } from "@/features/auth/authSlice";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Explore Buses", to: "/buses" },
  { label: "My Bookings", to: "/my-bookings" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    dispatch(Logout());
    toast.success("Logout Successful");
    setMobileOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive
        ? "text-[#1DB954]"
        : "text-[#B3B3B3] hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-neutral-800/80">
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-[72px] flex items-center justify-between">
        {/* Brand Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#1DB954] group-hover:bg-[#1ED760] transition-colors flex justify-center items-center rounded-xl text-black">
            <BusFront size={22} strokeWidth={2.5} />
          </div>
          <span className="text-white text-xl font-extrabold tracking-tight">
            Route<span className="text-[#1DB954]">Glow</span>
          </span>
        </NavLink>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === "/"}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Auth Action */}
        <div className="hidden md:flex items-center">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#181818] hover:bg-red-500/15 text-white hover:text-red-400 border border-neutral-700 hover:border-red-500/40 transition-colors cursor-pointer"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          ) : (
            <NavLink
              to="/login"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
            >
              <LogIn size={16} strokeWidth={2.5} />
              <span>Login</span>
            </NavLink>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg text-[#B3B3B3] hover:text-white hover:bg-[#181818] transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#181818] border-b border-neutral-800 px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#282828] text-[#1DB954]"
                      : "text-[#B3B3B3] hover:bg-[#282828] hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-800">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 transition-colors"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold bg-[#1DB954] hover:bg-[#1ED760] text-black transition-colors"
              >
                <LogIn size={16} strokeWidth={2.5} />
                <span>Login</span>
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;