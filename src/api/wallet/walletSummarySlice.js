// src/api/wallet/walletSummarySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchWalletSummary = createAsyncThunk('walletSummary/fetchWalletSummary', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/recharge/summary`, {
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
        'Content-Type': 'application/json'
      }
    });

    // Confirm shape and return data object (not full response) for consistency
    const payload = response?.data;
    if (!payload) {
      return rejectWithValue({ message: 'Empty response from summary API' });
    }

    // payload.data should contain currentBalance/totalCredit/totalDebit
    return {
      currentBalance: payload.data?.currentBalance ?? 0,
      totalCredit: payload.data?.totalCredit ?? 0,
      totalDebit: payload.data?.totalDebit ?? 0,
      rawMessage: payload.message ?? null
    };
  } catch (err) {
    // Normalize the error payload
    const normalized =
      err?.response?.data && typeof err.response.data === 'object' ? err.response.data : { message: err?.message ?? 'Network error' };
    console.error('fetchWalletSummary error:', err);
    return rejectWithValue(normalized);
  }
});

const walletSummarySlice = createSlice({
  name: 'walletSummary',
  initialState: {
    loading: false,
    error: null,
    currentBalance: 0,
    totalCredit: 0,
    totalDebit: 0,
    lastFetchedAt: null
  },
  reducers: {
    // optional: allow manual reset (useful in tests or on logout)
    resetWalletSummary(state) {
      state.loading = false;
      state.error = null;
      state.currentBalance = 0;
      state.totalCredit = 0;
      state.totalDebit = 0;
      state.lastFetchedAt = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWalletSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWalletSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentBalance = action.payload.currentBalance ?? 0;
        state.totalCredit = action.payload.totalCredit ?? 0;
        state.totalDebit = action.payload.totalDebit ?? 0;
        state.lastFetchedAt = new Date().toISOString();
      })
      .addCase(fetchWalletSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? 'Failed to fetch wallet summary';
      });
  }
});

export const { resetWalletSummary } = walletSummarySlice.actions;
export default walletSummarySlice.reducer;
