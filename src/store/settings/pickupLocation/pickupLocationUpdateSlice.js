import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunk: PUT /pickup-location/:id
export const updatePickupLocation = createAsyncThunk(
  'pickupLocationUpdate/updatePickupLocation',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
      const url = `${baseUrl}/pickup-location/${id}`; // adjust path if needed

      const response = await axios.put(url, payload, {
        headers: {
          'Content-Type': 'application/json', 
          Authorization: token ? `Bearer ${token}` : ''
        }
      });
      return response.data;
    } catch (error) {
      const api = error?.response?.data || {};
      return rejectWithValue({
        statusCode: api.statusCode || error?.response?.status || 400,
        status: api.status || 'error',
        message: api.message || error?.message || 'Failed to update pickup location',
        details: api
      });
    }
  }
);

const initialState = {
  loading: false,
  error: null,
  data: null
};

const pickupLocationUpdateSlice = createSlice({
  name: 'pickupLocationUpdate',
  initialState,
  reducers: {
    resetUpdatePickupLocation(state) {
      state.loading = false;
      state.error = null;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updatePickupLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePickupLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(updatePickupLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetUpdatePickupLocation } = pickupLocationUpdateSlice.actions;
export default pickupLocationUpdateSlice.reducer;
