import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BusFront, MapPin } from "lucide-react";
import { getAllUser } from "@/features/admin/adminSlice";


const AllUser = () => {
  const dispatch = useDispatch();
  const { allUsers, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getAllUser());
  }, [dispatch]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading all Users...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">All Users</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          View and manage registered Users.
        </p>
      </div>

      {!allUsers || allUsers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <BusFront size={36} className="mx-auto text-[#6366F1] mb-3" />
          <h2 className="text-base font-semibold text-slate-800">No users found</h2>
          <p className="text-sm text-slate-500 mt-1">
            No users have been registered yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {allUsers.map((user) => (
            <div
              key={user._id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-800 truncate">
                      {user.name}
                    </h2>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-[#6366F1] shrink-0">
                      {user.email}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500">
                    Phone Number : <span className="font-medium text-slate-700">{user.phone}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllUser;