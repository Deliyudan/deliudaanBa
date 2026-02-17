import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/* ---------- AUTH HEADER ---------- */
const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

/* ---------- API THUNK ---------- */
/**
 * PUT /order/update-payment
 * body: { orderId, payment_mode, payment_amount }
 */
export const updatePaymentDetails = createAsyncThunk('order/updatePaymentDetails', async (payload, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${import.meta.env.VITE_APP_BASE_API}/order/update-payment`, payload, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      }
    });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update payment details');
  }
});

/* ---------- SLICE ---------- */
const updatePaymentSlice = createSlice({
  name: 'updatePayment',
  initialState: {
    loading: false,
    success: false,
    error: null
  },
  reducers: {
    resetUpdatePayment: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updatePaymentDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePaymentDetails.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updatePaymentDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetUpdatePayment } = updatePaymentSlice.actions;
export default updatePaymentSlice.reducer;
