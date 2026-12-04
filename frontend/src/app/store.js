import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import busReducer from "../features/bus/busSlice";
import adminReducer from "../features/admin/adminSlice";
import tripReducer from "../features/bus/tripSlice"
export const store = configureStore({
  reducer: {
    auth: authReducer,
    bus: busReducer,
    admin: adminReducer,
    trip : tripReducer
  },
});
