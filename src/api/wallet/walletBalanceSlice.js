import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchWalletBalance = createAsyncThunk('wallet/fetchWalletBalance', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/recharge/balance`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return response.data; // { success, balance, message }
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch wallet balance' });
  }
});

const walletBalanceSlice = createSlice({
  name: 'walletBalance',
  initialState: {
    loading: false,
    error: null,
    balance: 0
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWalletBalance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWalletBalance.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload?.balance ?? 0;
      })
      .addCase(fetchWalletBalance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  }
});

export default walletBalanceSlice.reducer;
