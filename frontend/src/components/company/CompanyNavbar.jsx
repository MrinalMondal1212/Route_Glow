
import { Bell, Search, UserRound } from "lucide-react";

const CompanyNavbar = () => {
  return (
    <header className="h-[80px] bg-white border-b border-gray-200 flex items-center justify-between px-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          Company Dashboard
        </h2>
        <p className="text-xs text-gray-500">
          Manage your bus operations
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-36"
          />
        </div>

        <button className="relative text-gray-500">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
            <UserRound size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Company Admin
            </p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CompanyNavbar;
