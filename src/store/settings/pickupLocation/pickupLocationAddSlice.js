import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Update the API endpoint as per your environment/needs!
export const addPickupLocation = createAsyncThunk(
  'pickupLocation/addPickupLocation',
  async (payload, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
      const url = `${baseUrl}/pickup-location`;

      const response = await axios.post(url, payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        }
      });
      return response.data;
    } catch (error) {
      const api = error?.response?.data || {};
      return rejectWithValue({
        statusCode: api.statusCode || error?.response?.status || 400,
        status: api.status || 'error',
        message: api.message || error?.message || 'Failed to create pickup location',
        details: api,
      });
    }
  }
);

const initialState = {
  loading: false,
  error: null,
  data: null,
};

const pickupSlice = createSlice({
  name: 'pickupLocation',
  initialState,
  reducers: {
    resetPickupLocation(state) {
      state.loading = false;
      state.error = null;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addPickupLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPickupLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(addPickupLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});


export const { resetPickupLocation } = pickupSlice.actions;
export default pickupSlice.reducer;
