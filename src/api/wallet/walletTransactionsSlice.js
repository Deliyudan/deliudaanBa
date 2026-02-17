// // src/api/wallet/walletTransactionsSlice.js
 import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
 import axios from 'axios';

// // GET /recharge/transactions
// // Response:
// // {
// //   "statusCode": 200,
// //   "data": {
// //     "transactions": [
// //       {
// //         "_id": "692f1cc54b7a877d72ff9bb9",
// //         "userId": "692df84487d49105444cf186",
// //         "amount": 38.3,
// //         "type": "DEBIT",
// //         "description": "Shipping charges for Order #ORD-2323",
// //         "runningBalance": 99961.7,
// //         "orderId": "692f1cc54b7a877d72ff9bb7",
// //         "awb": "45373610000350",
// //         "weight": "0.001",
// //         "zone": "",
// //         "__v": 0
// //       }
// //     ]
// //   }
// // }

// export const fetchWalletTransactions = createAsyncThunk('wallet/fetchWalletTransactions', async (_, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');

//     const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/recharge/transactions`, {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     });

//     // Safely extract list from response
//     const transactions = response?.data?.data?.transactions ?? [];
//     return transactions;
//   } catch (err) {
//     return rejectWithValue(err.response?.data || { message: 'Failed to fetch wallet transactions' });
//   }
// }
export const fetchWalletTransactions = createAsyncThunk(
  'wallet/fetchWalletTransactions',
  async ({ page = 1, limit = '10', search, type, startDate, endDate }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      // If limit is 'all', don't send pagination params
      const params = {
        ...(limit !== 'all' && { page, limit: parseInt(limit, 10) }),
        ...(search && { search }),
        ...(type && { type }),
        ...(startDate && { startDate }),
        ...(endDate && { endDate })
      };

      const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/recharge/transactions`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params
      });

      const items = response?.data?.data?.transactions ?? [];

      return {
        items,
        totalItems: response?.data?.data?.total ?? items.length,
        page: limit === 'all' ? 1 : (response?.data?.data?.page ?? page),
        totalPages: limit === 'all' ? 1 : (response?.data?.data?.totalPages ?? 1),
        limit: limit === 'all' ? items.length : (response?.data?.data?.limit ?? parseInt(limit, 10))
      };
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to fetch wallet transactions' });
    }
  }
);

const walletTransactionsSlice = createSlice({
  name: 'walletTransactions',
  initialState: {
    loading: false,
    error: null,
    items: [],
    totalItems: 0,
    page: 1,
    totalPages: 1,
    limit: '10' // Change to string to support 'all'
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWalletTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWalletTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.totalItems = action.payload.totalItems || 0;
        state.page = action.payload.page || 1;
        state.totalPages = action.payload.totalPages || 1;
        state.limit = action.payload.limit || '10';
      })
      .addCase(fetchWalletTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch wallet transactions';
      });
  }
});

export default walletTransactionsSlice.reducer;
