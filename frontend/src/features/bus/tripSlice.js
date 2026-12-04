import api from "@/services/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getTripByBus = createAsyncThunk(
  "/trip/getTripByBus",
  async (busId, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      const reponse = await api.get(`/company/trip/get/bus/${busId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return reponse.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch trips",
      );
    }
  },
);
//create a new tirp
export const createNewTrip = createAsyncThunk(
  "/trip/createTrip",
  async (tripData, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;
      const response = await api.post("/company/trip/create", tripData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to create trips",
      );
    }
  },
);

export const getPublicTrips = createAsyncThunk(
  "trip/getPublicTrips",
  async (_, thunkapi) => {
    try {
      const response = await api.get("/public-trips");
      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch public trips",
      );
    }
  },
);

//get alltrips
export const getAllTrips = createAsyncThunk(
  "trip/getAllTrips",
  async (_, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;

      const response = await api.get("/company/trip/get", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch all trips",
      );
    }
  },
);
//update trip
export const updateTrip = createAsyncThunk(
  "trip/updateTrip",
  async ({ id, tripData }, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;

      const response = await api.patch(`/company/trip/update/${id}`, tripData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to update trip",
      );
    }
  },
);

// Get seats for a particular trip
export const getTripSeats = createAsyncThunk(
  "trip/getTripSeats",
  async (tripId, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;

      const response = await api.get(`/company/trip/seats/${tripId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch seats",
      );
    }
  },
);

// Reserve one seat
export const reserveSeat = createAsyncThunk(
  "trip/reserveSeat",
  async ({ tripId, seatNumber }, thunkapi) => {
    try {
      const token = thunkapi.getState().auth.token;

      const response = await api.post(
        `/reserve-seat/${tripId}`,
        { seatNumber },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data.data;
    } catch (error) {
      return thunkapi.rejectWithValue(
        error.response?.data?.message || "Failed to reserve seat",
      );
    }
  },
);

const initialState = {
  trips: [],
  createdTrip: null,
  tripSeats: [],
  publicTrips: [],
  loading: false,
  error: null,
  successMessage: null,
};

const tripSlice = createSlice({
  name: "trip",
  initialState,
  reducers: {
    clearTripMessage: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch trips
      .addCase(getTripByBus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTripByBus.fulfilled, (state, action) => {
        state.loading = false;
        state.trips = action.payload;
      })
      .addCase(getTripByBus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create trip
      .addCase(createNewTrip.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createNewTrip.fulfilled, (state, action) => {
        state.loading = false;
        state.createdTrip = action.payload.data;
        state.trips.push(action.payload.data);
        state.successMessage = action.payload.message;
      })
      .addCase(createNewTrip.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //get all trips
      .addCase(getAllTrips.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTrips.fulfilled, (state, action) => {
        state.loading = false;
        state.trips = action.payload;
      })
      .addCase(getAllTrips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //public trips

      .addCase(getPublicTrips.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPublicTrips.fulfilled, (state, action) => {
        state.loading = false;
        state.publicTrips = action.payload;
      })
      .addCase(getPublicTrips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //trip reserve seats

      .addCase(getTripSeats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTripSeats.fulfilled, (state, action) => {
        state.loading = false;
        state.tripSeats = action.payload;
      })
      .addCase(getTripSeats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(reserveSeat.pending, (state) => {
        state.error = null;
      })
      .addCase(reserveSeat.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});
export const { clearTripMessage } = tripSlice.actions;
export default tripSlice.reducer;
