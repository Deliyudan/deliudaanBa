import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk for manual wallet recharge
export const submitRecharge = createAsyncThunk('wallet/recharge/manual', async (formData, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token'); // Get bearer token

    const response = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/recharge`, formData, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });

    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message);
  }
});

const initialState = {
  loading: false,
  error: null,
  success: false,
  rechargeData: null
};

const rechargeSlice = createSlice({
  name: 'recharge',
  initialState,
  reducers: {
    resetRecharge: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.rechargeData = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRecharge.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(submitRecharge.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.rechargeData = action.payload;
      })
      .addCase(submitRecharge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Something went wrong while recharging!';
      });
  }
});

export const { resetRecharge } = rechargeSlice.actions;
export default rechargeSlice.reducer;
