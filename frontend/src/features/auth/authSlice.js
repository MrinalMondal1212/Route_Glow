import { createSlice } from "@reduxjs/toolkit"




const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
        state.isAuthenticated = true;
    },
    Logout: (state) => {
      state.user = null
        state.token = null
        state.isAuthenticated = false
      state.error = null
      
      
    }
  }
})
export const { setCredentials, Logout } = authSlice.actions
export default authSlice.reducer
