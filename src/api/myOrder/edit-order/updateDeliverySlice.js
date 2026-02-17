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

/* ---------- API CALL ---------- */
/**
 * PUT /order/update-delivery
 */
export const updateDeliveryAddress = createAsyncThunk('order/updateDeliveryAddress', async (payload, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${import.meta.env.VITE_APP_BASE_API}/order/update-delivery`, payload, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      }
    });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update delivery address');
  }
});

/* ---------- SLICE ---------- */
const updateDeliverySlice = createSlice({
  name: 'updateDelivery',
  initialState: {
    loading: false,
    success: false,
    error: null
  },
  reducers: {
    resetUpdateDelivery: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateDeliveryAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDeliveryAddress.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateDeliveryAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetUpdateDelivery } = updateDeliverySlice.actions;
export default updateDeliverySlice.reducer;
