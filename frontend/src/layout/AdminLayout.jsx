import AdminNavbar from "@/components/admin/AdminNavbar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="h-screen bg-[#F8FAFC] flex overflow-hidden">
      <aside className="w-[260px] shrink-0 h-screen sticky top-0">
        <AdminSidebar />
      </aside>

      <div className="flex-1 min-w-0 h-screen flex flex-col overflow-hidden">
        <header className="sticky top-0 z-30 shrink-0">
          <AdminNavbar />
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;