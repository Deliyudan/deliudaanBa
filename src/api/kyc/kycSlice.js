// store/kyc/kycSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Note: new API is JSON, not multipart
export const submitKycJson = createAsyncThunk(
  'kyc/submitKycJson',
  async (payload, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/kyc`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const initialState = {
  loading: false,
  error: null,
  successed: false,
  kycData: null,
};

const kycSlice = createSlice({
  name: 'kyc',
  initialState,
  reducers: {
    resetKYC: (state) => {
      state.loading = false;
      state.error = null;
      state.successed = false;
      state.kycData = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitKycJson.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successed = false;
      })
      .addCase(submitKycJson.fulfilled, (state, action) => {
        state.loading = false;
        state.successed = true;
        state.kycData = action.payload;
      })
      .addCase(submitKycJson.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          action.payload?.error ||
          'Something went wrong!';
      });
  },
});

export const { resetKYC } = kycSlice.actions;
export default kycSlice.reducer;
