// ../../../api/bulk-order/orderBulkCreateSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const bulkCreateOrders = createAsyncThunk(
  'bulkOrders/create',
  // NOTE: using pickupLocation (not pickupPoint)
  async ({ file, pickupLocation }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token') || '';
      const baseUrl = import.meta.env.VITE_APP_BASE_API || '';

      const formData = new FormData();
      formData.append('file', file);
      // 👇 backend expects this key
      formData.append('pickupLocation', String(pickupLocation || ''));

      const res = await axios.post(`${baseUrl}/order/bulk-create`, formData, {
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
          'Content-Type': 'multipart/form-data'
        }
      });

      // Expected shape: { statusCode, data, message, success }
      return res.data;
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || 'Bulk upload failed. Please try again.';
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  status: 'idle', // idle | loading | succeeded | failed
  message: null,
  success: null,
  error: null
};

const bulkOrderSlice = createSlice({
  name: 'bulkOrders',
  initialState,
  reducers: {
    resetBulkUploadState: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(bulkCreateOrders.pending, (state) => {
        state.status = 'loading';
        state.message = null;
        state.success = null;
        state.error = null;
      })
      .addCase(bulkCreateOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.message = action.payload?.message || 'Bulk orders uploaded successfully';
        state.success = action.payload?.success ?? true;
        state.error = null;
      })
      .addCase(bulkCreateOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.message = null;
        state.success = false;
        state.error = action.payload || 'Bulk upload failed. Please try again later.';
      });
  }
});

export const { resetBulkUploadState } = bulkOrderSlice.actions;
export default bulkOrderSlice.reducer;
