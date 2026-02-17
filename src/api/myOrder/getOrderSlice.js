// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // fetchOrders accepts an object payload:
// // { status, page, limit, search, pickupPincodes, transportModes, paymentModes, riskOfReturn, dateFrom, dateTo }
// // It will call GET /order with these as query params.
// export const fetchOrders = createAsyncThunk('orders/fetchOrders', async (params = {}, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');
//     const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/list`, {
//       params: {
//         // only include params that are not undefined/null to keep URL clean
//         ...(params.status !== undefined ? { status: params.status } : {}),
//         ...(params.page !== undefined ? { page: params.page } : {}),
//         ...(params.limit !== undefined ? { limit: params.limit } : {}),
//         ...(params.search ? { search: params.search } : {}),
//         ...(params.pickupPincodes ? { pickupPincodes: params.pickupPincodes } : {}),
//         ...(params.transportModes ? { transportModes: params.transportModes } : {}),
//         ...(params.paymentModes ? { paymentModes: params.paymentModes } : {}),
//         ...(params.riskOfReturn ? { riskOfReturn: params.riskOfReturn } : {}),
//         ...(params.dateFrom ? { dateFrom: params.dateFrom } : {}),
//         ...(params.dateTo ? { dateTo: params.dateTo } : {})
//       },
//       headers: {
//         Accept: 'application/json',
//         ...(token ? { Authorization: `Bearer ${token}` } : {})
//       },
//       timeout: 20000
//     });

//     // Expecting server response shape: { data: [...], meta: { total, page, limit, ... } }
//     const payload = {
//       data: res.data?.data ?? (Array.isArray(res.data) ? res.data : []),
//       meta: res.data?.meta ?? null
//     };

//     return payload;
//   } catch (err) {
//     const data = err.response?.data || { message: err.message || 'Network error' };
//     return rejectWithValue(data);
//   }
// });

// const ordersSlice = createSlice({
//   name: 'orders',
//   initialState: {
//     loading: false,
//     error: null,
//     data: [], // the rows returned by the last fetch (page or full list)
//     meta: null // optional { total, page, limit, ... } returned from API
//   },
//   reducers: {
//     resetOrders(state) {
//       state.loading = false;
//       state.error = null;
//       state.data = [];
//       state.meta = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOrders.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchOrders.fulfilled, (state, action) => {
//         state.loading = false;
//         const payload = action.payload ?? { data: [], meta: null };
//         state.data = Array.isArray(payload.data) ? payload.data : [];
//         state.meta = payload.meta ?? null;
//       })
//       .addCase(fetchOrders.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload ?? action.error?.message ?? 'Failed to fetch orders';
//       });
//   }
// });

// export const { resetOrders } = ordersSlice.actions;
// export default ordersSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// GET /order/list with filters & pagination
export const fetchOrders = createAsyncThunk('orders/fetchOrders', async (params = {}, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');

    const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/list`, {
      params: {
        ...(params.status !== undefined ? { status: params.status } : {}),
        ...(params.page !== undefined ? { page: params.page } : {}),
        ...(params.limit !== undefined ? { limit: params.limit } : {}),
        ...(params.search ? { search: params.search } : {}),
        ...(params.pickupPincodes ? { pickupPincodes: params.pickupPincodes } : {}),
        ...(params.transportModes ? { transportModes: params.transportModes } : {}),
        ...(params.paymentModes ? { paymentModes: params.paymentModes } : {}),
        ...(params.riskOfReturn ? { riskOfReturn: params.riskOfReturn } : {}),
        ...(params.dateFrom ? { dateFrom: params.dateFrom } : {}),
        ...(params.dateTo ? { dateTo: params.dateTo } : {})
      },
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      timeout: 20000
    });

    const api = res.data ?? {};

    let rows = [];
    let meta = null;

    // 🔹 Case 1: YOUR current backend shape
    // {
    //   statusCode,
    //   data: { orders: [...], pagination: {...} },
    //   message,
    //   success
    // }
    if (Array.isArray(api?.data?.orders)) {
      rows = api.data.orders;
      meta = api.data.pagination ?? api.data.meta ?? null;
    }
    // 🔹 Case 2: { data: [...], meta: {...} }
    else if (Array.isArray(api?.data)) {
      rows = api.data;
      meta = api.meta ?? api.pagination ?? null;
    }
    // 🔹 Case 3: API directly returns an array
    else if (Array.isArray(api)) {
      rows = api;
      meta = null;
    }

    // Optional debug:
    // console.log('📦 fetchOrders normalized payload:', { rows, meta });

    return { data: rows, meta };
  } catch (err) {
    const data = err.response?.data || { message: err.message || 'Network error' };
    return rejectWithValue(data);
  }
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    loading: false,
    error: null,
    data: [], // always a flat array of orders after normalization
    meta: null // e.g. { total, page, pages, limit }
  },
  reducers: {
    resetOrders(state) {
      state.loading = false;
      state.error = null;
      state.data = [];
      state.meta = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload ?? { data: [], meta: null };

        // ✅ We normalized in the thunk already, so this is safe
        state.data = Array.isArray(payload.data) ? payload.data : [];
        state.meta = payload.meta ?? null;

        // Optional debug:
        // console.log('✅ ordersSlice fulfilled. data length:', state.data.length, 'meta:', state.meta);
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? action.payload ?? action.error?.message ?? 'Failed to fetch orders';

        // Optional debug:
        // console.error('❌ fetchOrders error:', state.error);
      });
  }
});

export const { resetOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
