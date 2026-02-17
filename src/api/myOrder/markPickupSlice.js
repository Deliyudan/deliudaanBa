import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/* ---------------- THUNK ---------------- */
export const markPickup = createAsyncThunk(
  'pickup/markPickup',
  async ({ orderIds, pickupDate, pickupTime }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/order/mark-pickup`,
        {
          orderIds,
          pickupDate,
          pickupTime
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : undefined
          }
        }
      );

      if (!response?.data) {
        return rejectWithValue('Empty response from pickup API');
      }

      return response.data;
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to mark pickup';
      return rejectWithValue(msg);
    }
  }
);

/* ---------------- SLICE ---------------- */
const initialState = {
  status: 'idle',
  error: null,
  response: null
};

const markPickupSlice = createSlice({
  name: 'markPickup',
  initialState,
  reducers: {
    resetMarkPickup(state) {
      state.status = 'idle';
      state.error = null;
      state.response = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(markPickup.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(markPickup.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.response = action.payload; // ✅ STORE FULL RESPONSE
      })
      .addCase(markPickup.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});


export const { resetMarkPickup } = markPickupSlice.actions;

export const selectMarkPickupStatus = (state) => state.markPickup?.status || 'idle';

export const selectMarkPickupError = (state) => state.markPickup?.error || null;


export default markPickupSlice.reducer;
