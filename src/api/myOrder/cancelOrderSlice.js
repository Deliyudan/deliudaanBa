// // src/api/myOrder/cancelOrderSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Adjust this if you already have a common auth helper
// const getAuthHeader = () => {
//   try {
//     const token = localStorage.getItem('token');
//     if (!token) return {};
//     return { Authorization: `Bearer ${token}` };
//   } catch {
//     return {};
//   }
// };

// export const cancelOrder = createAsyncThunk('orders/cancelOrder', async (orderId, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(
//       '/order/cancel',
//       { orderId }, // e.g. "692ede600197389dc8e2c344"
//       {
//         headers: {
//           'Content-Type': 'application/json',
//           ...getAuthHeader()
//         }
//       }
//     );

//     // Response example:
//     // {
//     //   "statusCode": 200,
//     //   "data": { "status": "Cancelled", "refundAmount": 0 },
//     //   "message": "Order cancelled and amount refunded successfully",
//     //   "success": true
//     // }
//     return response.data;
//   } catch (err) {
//     const message = err.response?.data?.message || err.message || 'Failed to cancel order';
//     return rejectWithValue(message);
//   }
// });

// const cancelOrderSlice = createSlice({
//   name: 'cancelOrder',
//   initialState: {
//     loading: false,
//     success: false,
//     error: null,
//     data: null,
//     message: null
//   },
//   reducers: {
//     resetCancelOrderState: (state) => {
//       state.loading = false;
//       state.success = false;
//       state.error = null;
//       state.data = null;
//       state.message = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(cancelOrder.pending, (state) => {
//         state.loading = true;
//         state.success = false;
//         state.error = null;
//       })
//       .addCase(cancelOrder.fulfilled, (state, action) => {
//         state.loading = false;
//         state.success = !!action.payload?.success;
//         state.data = action.payload?.data || null;
//         state.message = action.payload?.message || null;
//       })
//       .addCase(cancelOrder.rejected, (state, action) => {
//         state.loading = false;
//         state.success = false;
//         state.error = action.payload || 'Failed to cancel order';
//       });
//   }
// });

// export const { resetCancelOrderState } = cancelOrderSlice.actions;
// export default cancelOrderSlice.reducer;

// src/api/myOrder/cancelOrderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return {};
    return { Authorization: `Bearer ${token}` };
  } catch {
    return {};
  }
};

export const cancelOrder = createAsyncThunk(
  'orders/cancelOrder',
  // NOW: payload is an object { orderId }
  async ({ orderId }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/order/cancel`,
        { orderId },
        {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          }
        }
      );

      // Attach the orderId to the payload so UI knows which order was cancelled
      return {
        ...response.data, // { statusCode, data, message, success }
        orderId,
      };
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Failed to cancel order';
      return rejectWithValue(message);
    }
  }
);

const cancelOrderSlice = createSlice({
  name: 'cancelOrder',
  initialState: {
    loading: false,
    success: false,
    error: null,
    data: null,
    message: null,
    lastCancelledOrderId: null,
  },
  reducers: {
    resetCancelOrderState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.data = null;
      state.message = null;
      state.lastCancelledOrderId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cancelOrder.pending, (state, action) => {
        state.loading = true;
        state.success = false;
        state.error = null;
        state.lastCancelledOrderId = action.meta?.arg?.orderId || null;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = !!action.payload?.success;
        state.data = action.payload?.data || null;
        state.message = action.payload?.message || null;
        state.lastCancelledOrderId = action.payload?.orderId || state.lastCancelledOrderId;
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || 'Failed to cancel order';
      });
  },
});

export const { resetCancelOrderState } = cancelOrderSlice.actions;
export default cancelOrderSlice.reducer;
