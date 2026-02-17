import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPickupLocations = createAsyncThunk(
  "pickupLocations/fetchPickupLocations",
  async (orderIds, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/order/get-pickup-locations`,
        { orderIds },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : undefined
          }
        }
      );

      console.log(" API RAW RESPONSE =>", res.data);

      return res?.data?.data?.locations || [];
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
        "Failed to fetch pickup locations"
      );
    }
  }
);


const pickupLocationSlice = createSlice({
  name: "pickupLocations",
  initialState: {
    locations: [],
    loading: false,
    error: null,
    fetchStatus: null
  },
  reducers: {
    // FIX 4: Renamed to match your Component's import
    clearPickupState: (state) => {
      state.locations = [];
      state.loading = false;
      state.error = null;
      state.fetchStatus = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPickupLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.fetchStatus = 'loading';
      })
      .addCase(fetchPickupLocations.fulfilled, (state, action) => {
        state.loading = false;
        // FIX 2: Fixed typo 'sstate' -> 'state'
        // FIX 3: Thunk returned the array, so use action.payload directly
        state.locations = action.payload;
        state.fetchStatus = 'succeeded';
      })
      .addCase(fetchPickupLocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch locations";
        state.fetchStatus = 'failed';
      });
  }
});

// Export the renamed action
export const { clearPickupState } = pickupLocationSlice.actions;
export default pickupLocationSlice.reducer;