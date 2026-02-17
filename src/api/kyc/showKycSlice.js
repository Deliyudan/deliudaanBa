// src/store/kycSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// GET /api/v1/kyc -> returns the object you shared
export const fetchKyc = createAsyncThunk(
  'kyc/fetchKyc',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/kyc`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      // backend shape: { statusCode, data, message, success }
      return res.data.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  kycData: null,
  status: 'idle',      // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const showkycSlice = createSlice({
  name: 'showkyc',
  initialState,
  reducers: {
    resetKycState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchKyc.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchKyc.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.kycData = action.payload;
      })
      .addCase(fetchKyc.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch KYC';
      });
  },
});

export const { resetKycState } = showkycSlice.actions;
export default showkycSlice.reducer;
