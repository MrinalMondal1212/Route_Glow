import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BusFront, MapPin } from "lucide-react";
import { getAllCompany } from "@/features/admin/adminSlice";


const AllCompany = () => {
  const dispatch = useDispatch();
  const { allCompany, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getAllCompany());
  }, [dispatch]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading all Company...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">All Companies</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          View and manage registered Companies.
        </p>
      </div>

      {!allCompany || allCompany.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <BusFront size={36} className="mx-auto text-[#6366F1] mb-3" />
          <h2 className="text-base font-semibold text-slate-800">No users found</h2>
          <p className="text-sm text-slate-500 mt-1">
            No users have been registered yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {allCompany.map((user) => (
            <div
              key={user._id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-800 truncate">
                      {user.companyName}
                    </h2>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-[#6366F1] shrink-0">
                      {user.registrationNumber}
                    </span>
                  </div>

                 
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllCompany;