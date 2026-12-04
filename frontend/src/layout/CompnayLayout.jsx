import CompanyNavbar from "@/components/company/CompanyNavbar";
import CompanySidebar from "@/components/company/CompanySidebar";
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyLayout = () => {
  return (
    <div className="h-screen bg-[#121212] flex overflow-hidden">
      {/* Fixed Sidebar */}
      <aside className="w-[260px] shrink-0 h-screen sticky top-0">
        <CompanySidebar />
      </aside>

      {/* Main Area */}
      <div className="flex-1 min-w-0 h-screen flex flex-col overflow-hidden">
        {/* Sticky Navbar */}
        <header className="sticky top-0 z-50 shrink-0">
          <CompanyNavbar />
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#121212]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CompanyLayout;