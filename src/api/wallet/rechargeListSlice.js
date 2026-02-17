// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // ✅ Fetch all wallet recharges
// export const fetchRechargeList = createAsyncThunk('wallet/fetchRechargeList', async (_, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');
//     const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/recharge/list`, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${token}`
//       }
//     });
//     return response.data;
//   } catch (err) {
//     // normalize error payload so action.payload.message exists
//     const payload =
//       err?.response?.data && typeof err.response.data === 'object' ? err.response.data : { message: err.message || 'Something went wrong' };
//     console.error('Error fetching recharge list:', err);
//     return rejectWithValue(payload);
//   }
// });

// const rechargeListSlice = createSlice({
//   name: 'rechargeList',
//   initialState: {
//     loading: false,
//     error: null,
//     data: [], // array of recharges
//     pagination: {
//       total: 0,
//       page: 1,
//       limit: 10
//     }
//   },
//   reducers: {
//     // optional local reducers (if needed later)
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchRechargeList.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchRechargeList.fulfilled, (state, action) => {
//         state.loading = false;
//         // action.payload is the full response.data object from axios
//         const payloadData = action.payload?.data || {};
//         state.data = Array.isArray(payloadData.recharges) ? payloadData.recharges : [];
//         state.pagination = {
//           total: payloadData.pagination?.total ?? state.pagination.total,
//           page: payloadData.pagination?.page ?? state.pagination.page,
//           limit: payloadData.pagination?.limit ?? state.pagination.limit
//         };
//       })
//       .addCase(fetchRechargeList.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || 'Failed to fetch recharge list';
//       });
//   }
// });

// export default rechargeListSlice.reducer;

// src/api/wallet/rechargeListSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import qs from 'qs';

export const fetchRechargeList = createAsyncThunk(
  'rechargeList/fetchRechargeList',
  async (opts = {}, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const { page = 1, limit = 10, search = '', from = '', to = '' } = opts || {};

      // Build query string robustly using qs to avoid double-encoding issues
      const query = qs.stringify(
        {
          page,
          limit,
          search: search || undefined,
          from: from || undefined,
          to: to || undefined,
        },
        { skipNulls: true, addQueryPrefix: true }
      );

      const url = `${import.meta.env.VITE_APP_BASE_API}/recharge/list${query}`;

      const response = await axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      // defensive: ensure shape
      if (!response?.data) {
        return rejectWithValue({ message: 'Empty response from server' });
      }

      // return full payload as action.payload
      return response.data;
    } catch (err) {
      const normalized =
        err?.response?.data && typeof err.response.data === 'object'
          ? err.response.data
          : { message: err?.message ?? 'Network error' };
      console.error('fetchRechargeList error:', err);
      return rejectWithValue(normalized);
    }
  }
);

const rechargeListSlice = createSlice({
  name: 'rechargeList',
  initialState: {
    loading: false,
    error: null,
    data: [], // array of recharges
    pagination: {
      total: 0,
      page: 1,
      limit: 10,
    },
    lastFetchedAt: null,
    lastParams: null,
  },
  reducers: {
    resetRechargeList(state) {
      state.loading = false;
      state.error = null;
      state.data = [];
      state.pagination = { total: 0, page: 1, limit: 10 };
      state.lastFetchedAt = null;
      state.lastParams = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRechargeList.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRechargeList.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        // action.payload is the full server response like { statusCode, data: { recharges, pagination }, message }
        const payload = action.payload || {};
        const payloadData = payload.data || {};

        state.data = Array.isArray(payloadData.recharges) ? payloadData.recharges : [];
        state.pagination = {
          total: payloadData.pagination?.total ?? state.pagination.total,
          page: payloadData.pagination?.page ?? state.pagination.page,
          limit: payloadData.pagination?.limit ?? state.pagination.limit,
        };
        state.lastFetchedAt = new Date().toISOString();
        state.lastParams = action.meta.arg ?? null; // store last used params
      })
      .addCase(fetchRechargeList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error?.message || 'Failed to fetch recharge list';
      });
  },
});

export const { resetRechargeList } = rechargeListSlice.actions;
export default rechargeListSlice.reducer;
