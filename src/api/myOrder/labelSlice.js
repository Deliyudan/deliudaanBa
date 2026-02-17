// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // ========================= GET LABEL BY ORDERID =========================
// export const fetchOrderLabel = createAsyncThunk('order/fetchOrderLabel', async (orderId, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');

//     const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/label`, {
//       params: { orderId },
//       headers: token ? { Authorization: `Bearer ${token}` } : {}
//     });

//     return res.data.data;
//   } catch (err) {
//     return rejectWithValue(err.response?.data?.message || 'Failed to fetch Label');
//   }
// });

// const labelSlice = createSlice({
//   name: 'orderLabel',
//   initialState: {
//     data: null,
//     loading: false,
//     error: null
//   },
//   reducers: {
//     clearLabel: (state) => {
//       state.data = null;
//       state.error = null;
//       state.loading = false;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOrderLabel.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchOrderLabel.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(fetchOrderLabel.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export const { clearLabel } = labelSlice.actions;
// export default labelSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// ========================= GET LABEL BY ORDERID(S) =========================
export const fetchOrderLabel = createAsyncThunk(
  'order/fetchOrderLabel',
  async (orderIds, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      // If array, join with comma, otherwise take as is
      const idsParam = Array.isArray(orderIds) ? orderIds.join(',') : orderIds;

      const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/label`, {
        params: { orderIds: idsParam }, // multiple orderIds
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });

      return res.data.data; // API response
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch Label');
    }
  }
);

const labelSlice = createSlice({
  name: 'orderLabel',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {
    clearLabel: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderLabel.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderLabel.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchOrderLabel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearLabel } = labelSlice.actions;
export default labelSlice.reducer;
