import api from "@/services/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const createBus = createAsyncThunk(
  "bus/createBus",
  async (formData, thunkApi) => {
    try {
      const token = thunkApi.getState().auth.token;
      const response = await api.post("/company/create-bus", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Failed to create bus",
      );
    }
  },
);
// get all buses
export const getBus = createAsyncThunk("bus/get-buses", async (_, thunkApi) => {
  try {
    const token = thunkApi.getState().auth.token;
    const response = await api.get("/company/get-buses", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error.response?.data?.message || "Failed to fetch buses",
    );
  }
});
//get all public buses
export const getPublicBus = createAsyncThunk(
  "bus/getPublicBuses",
  async (_, thunkApi) => {
    try {
      const response = await api.get("/all/bus");
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch buses",
      );
    }
  },
);
// get single bus
// Get single bus
export const getBusById = createAsyncThunk(
  "bus/getBusById",
  async (id, thunkApi) => {
    try {
      const token = thunkApi.getState().auth.token;

      const response = await api.get(`/company/get-bus/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch bus",
      );
    }
  },
);

// Update bus
export const updateBus = createAsyncThunk(
  "bus/updateBus",
  async ({ id, formData }, thunkApi) => {
    try {
      const token = thunkApi.getState().auth.token;

      const response = await api.patch(`/company/get-bus/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Failed to update bus",
      );
    }
  },
);
const initialState = {
  buses: [],
  createdBus: null,
  publicBuses: [],
  selectedBus: null,
  loading: false,
  error: null,
  successMessage: null,
};

const busSlice = createSlice({
  name: "bus",
  initialState,
  reducers: {
    clearBusMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBus.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createBus.fulfilled, (state, action) => {
        ((state.loading = false), (state.createdBus = action.payload.data));
        state.successMessage = action.payload.message;
      })
      .addCase(createBus.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload));
      })
      //get bus
      .addCase(getBus.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getBus.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.buses = action.payload.data),
          (state.successMessage = action.payload.message));
      })
      .addCase(getBus.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload));
      })
      //get public buses
      .addCase(getPublicBus.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getPublicBus.fulfilled, (state, action) => {
        ((state.loading = false), (state.publicBuses = action.payload.data));
      })
      .addCase(getPublicBus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getBusById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBusById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBus = action.payload;
      })
      .addCase(getBusById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateBus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBus.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBus = action.payload.data;
        state.successMessage = action.payload.message;

        state.buses = state.buses.map((bus) =>
          bus._id === action.payload.data._id ? action.payload.data : bus,
        );
      })
      .addCase(updateBus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // createBus: sends the Create Bus request to your backend.
    // pending: sets loading to true.
    // fulfilled: saves the created bus and success message.
    // rejected: stores the API error.
    // clearBusMessages: clears old success/error messages
  },
});
// get buses

export const { clearBusMessages } = busSlice.actions;
export default busSlice.reducer;
