import api from "@/services/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// getallpending company
export const getAllpendingCompany = createAsyncThunk(
  "admin/getPendingCompanies",
  async (_, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      const response = await api.get("/admin/companies/pending", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch pending companies",
      );
    }
  },
);
// approve company
export const approveCompany = createAsyncThunk(
  "admin/approveCompany",
  async (id, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;

      await api.patch(
        `/admin/companies/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return id;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to approve companies",
      );
    }
  },
);
// reject companies
export const rejectCompanies = createAsyncThunk(
  "admin/rejectComapny",
  async (id, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      await api.patch(
        `/admin/companies/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return id;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to reject companies",
      );
    }
  },
);

// getall users
export const getAllUser = createAsyncThunk(
  "/admin/getAllUser",
  async (_, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      const response = await api.get("/admin/alluser", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to show users",
      );
    }
  },
);
// getall company
export const getAllCompany = createAsyncThunk(
  "/admin/getAllCompany",
  async (_, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      const response = await api.get("/admin/allcompany", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to show company",
      );
    }
  },
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    pendingCompanies: [],
    allUsers: [],
    allCompany:[],
    loading: false,
    error: null,
    updatingCompanyId: null,
    actionError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllpendingCompany.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getAllpendingCompany.fulfilled, (state, action) => {
        ((state.loading = false), (state.pendingCompanies = action.payload));
      })
      .addCase(getAllpendingCompany.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload));
      })
      //reject company
      .addCase(rejectCompanies.pending, (state, action) => {
        ((state.updatingCompanyId = action.meta.arg),
          (state.actionError = null));
      })
      .addCase(rejectCompanies.fulfilled, (state, action) => {
        ((state.updatingCompanyId = null),
          (state.pendingCompanies = state.pendingCompanies.filter(
            (company) => company._id !== action.payload,
          )));
      })
      .addCase(rejectCompanies.rejected, (state, action) => {
        state.updatingCompanyId = null;
        state.actionError = action.payload;
      })
      //approve company
      .addCase(approveCompany.pending, (state, action) => {
        ((state.updatingCompanyId = action.meta.arg),
          (state.actionError = null));
      })
      .addCase(approveCompany.fulfilled, (state, action) => {
        ((state.updatingCompanyId = null),
          (state.pendingCompanies = state.pendingCompanies.filter(
            (company) => company._id !== action.payload,
          )));
      })
      .addCase(approveCompany.rejected, (state, action) => {
        ((state.updatingCompanyId = null),
          (state.actionError = action.payload));
      })
      //get all user
      .addCase(getAllUser.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getAllUser.fulfilled, (state, action) => {
        ((state.loading = false), (state.allUsers = action.payload));
      })
      .addCase(getAllUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    // get all company
     .addCase(getAllCompany.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getAllCompany.fulfilled, (state, action) => {
        ((state.loading = false), (state.allCompany = action.payload));
      })
      .addCase(getAllCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  },
});

export default adminSlice.reducer;
