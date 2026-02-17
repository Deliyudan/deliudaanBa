// // store/order/createOrderSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// export const createOrder = createAsyncThunk('order/createOrder', async (payload, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');
//     const res = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/order/create`, payload, {
//       headers: {
//         'Content-Type': 'application/json',
//         ...(token ? { Authorization: `Bearer ${token}` } : {})
//       },
//       timeout: 20000 
//     });
//     return res.data;
//   } catch (err) {
//     const data = err.response?.data || { message: err.message };
//     return rejectWithValue(data);
//   }
// });

// const createOrderSlice = createSlice({
//   name: 'createOrder',
//   initialState: {
//     loading: false,
//     error: null,
//     data: null
//   },
//   reducers: {
//     resetCreateOrder(state) {
//       state.loading = false;
//       state.error = null;
//       state.data = null;
//     }
//   },
//   extraReducers: (b) => {
//     b.addCase(createOrder.pending, (s) => {
//       s.loading = true;
//       s.error = null;
//     });
//     b.addCase(createOrder.fulfilled, (s, a) => {
//       s.loading = false;
//       s.data = a.payload;
//     });
//     b.addCase(createOrder.rejected, (s, a) => {
//       s.loading = false;
//       s.error = a.payload;
//     });
//   }
// });

// export const { resetCreateOrder } = createOrderSlice.actions;
// export default createOrderSlice.reducer;


// // store/order/createOrderSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// /**
//  * Helper: read token safely
//  */
// const getAuthHeader = () => {
//   try {
//     const token = localStorage.getItem('token');
//     return token ? { Authorization: `Bearer ${token}` } : {};
//   } catch (err) {
//     return {};
//   }
// };

// /**
//  * createOrder thunk - creates an order on the server.
//  * Payload: the full API body expected by /order/create
//  * Returns: server response (res.data)
//  */
// export const createOrder = createAsyncThunk(
//   'order/createOrder',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const res = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_API}/order/create`,
//         payload,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             ...getAuthHeader()
//           },
//           timeout: 20000
//         }
//       );

//       return res.data;
//     } catch (err) {
//       // prefer structured server error when available
//       const server = err?.response?.data;
//       const message = server?.message || err.message || 'Network error';
//       return rejectWithValue({
//         status: err?.response?.status || null,
//         message,
//         original: server || null
//       });
//     }
//   }
// );

// /**
//  * generateOrderId thunk - calls GET /order/generate-order-id
//  * Returns: { statusCode, data: { orderId }, ... } on success
//  */
// export const generateOrderId = createAsyncThunk(
//   'order/generateOrderId',
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await axios.get(
//         `${import.meta.env.VITE_APP_BASE_API}/order/generate-order-id`,
//         {
//           headers: {
//             ...getAuthHeader()
//           },
//           timeout: 15000
//         }
//       );

//       // Expected shape: { statusCode: 200, data: { orderId: "ORD-00001" }, ... }
//       return res.data;
//     } catch (err) {
//       const server = err?.response?.data;
//       const message = server?.message || err.message || 'Failed to generate order id';
//       return rejectWithValue({
//         status: err?.response?.status || null,
//         message,
//         original: server || null
//       });
//     }
//   }
// );

// /* -------- createOrder slice --------
//    This slice stores state for createOrder and generateOrderId ops.
//    Keeping them together avoids creating many tiny slices.
// */
// const initialState = {
//   createOrder: {
//     loading: false,
//     error: null,
//     data: null
//   },
//   generateOrderId: {
//     loading: false,
//     error: null,
//     lastOrderId: null, // most recent generated id
//     lastFetchedAt: null
//   }
// };

// const createOrderSlice = createSlice({
//   name: 'orderApi',
//   initialState,
//   reducers: {
//     resetCreateOrder(state) {
//       state.createOrder = { loading: false, error: null, data: null };
//     },
//     clearGenerateOrderState(state) {
//       state.generateOrderId = { loading: false, error: null, lastOrderId: null, lastFetchedAt: null };
//     }
//   },
//   extraReducers: (builder) => {
//     // createOrder lifecycle
//     builder.addCase(createOrder.pending, (s) => {
//       s.createOrder.loading = true;
//       s.createOrder.error = null;
//     });
//     builder.addCase(createOrder.fulfilled, (s, action) => {
//       s.createOrder.loading = false;
//       s.createOrder.data = action.payload;
//     });
//     builder.addCase(createOrder.rejected, (s, action) => {
//       s.createOrder.loading = false;
//       s.createOrder.error = action.payload ?? { message: 'Unknown error' };
//     });

//     // generateOrderId lifecycle
//     builder.addCase(generateOrderId.pending, (s) => {
//       s.generateOrderId.loading = true;
//       s.generateOrderId.error = null;
//     });
//     builder.addCase(generateOrderId.fulfilled, (s, action) => {
//       s.generateOrderId.loading = false;
//       // Normalized path: action.payload.data.orderId
//       const orderId = action.payload?.data?.orderId ?? null;
//       s.generateOrderId.lastOrderId = orderId;
//       s.generateOrderId.lastFetchedAt = new Date().toISOString();
//     });
//     builder.addCase(generateOrderId.rejected, (s, action) => {
//       s.generateOrderId.loading = false;
//       s.generateOrderId.error = action.payload ?? { message: 'Failed to generate order id' };
//     });
//   }
// });

// export const { resetCreateOrder, clearGenerateOrderState } = createOrderSlice.actions;
// export default createOrderSlice.reducer;

// store/order/createOrderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/**
 * Helper: read token safely
 */
const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch (err) {
    return {};
  }
};

/**
 * createOrder thunk - creates an order on the server.
 * Payload: the full API body expected by /order/create
 * Returns: server response (res.data)
 */
export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/order/create`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          },
          timeout: 20000
        }
      );

      return res.data;
    } catch (err) {
      const server = err?.response?.data;

      // ✅ Prefer backend `error` -> `message` -> axios message
      const message =
        (server && (server.error || server.message)) ||
        err.message ||
        'Network error';

      return rejectWithValue({
        status: err?.response?.status || server?.statusCode || null,
        message,
        original: server || null
      });
    }
  }
);

/**
 * generateOrderId thunk - calls GET /order/generate-order-id
 * Returns: { statusCode, data: { orderId }, ... } on success
 */
export const generateOrderId = createAsyncThunk(
  'order/generateOrderId',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/order/generate-order-id`,
        {
          headers: {
            ...getAuthHeader()
          },
          timeout: 15000
        }
      );

      // Expected shape: { statusCode: 200, data: { orderId: "ORD-00001" }, ... }
      return res.data;
    } catch (err) {
      const server = err?.response?.data;
      const message =
        (server && (server.error || server.message)) ||
        err.message ||
        'Failed to generate order id';

      return rejectWithValue({
        status: err?.response?.status || server?.statusCode || null,
        message,
        original: server || null
      });
    }
  }
);

/* -------- createOrder slice --------
   This slice stores state for createOrder and generateOrderId ops.
   Keeping them together avoids creating many tiny slices.
*/
const initialState = {
  createOrder: {
    loading: false,
    error: null,
    data: null
  },
  generateOrderId: {
    loading: false,
    error: null,
    lastOrderId: null, // most recent generated id
    lastFetchedAt: null
  }
};

const createOrderSlice = createSlice({
  name: 'orderApi',
  initialState,
  reducers: {
    resetCreateOrder(state) {
      state.createOrder = { loading: false, error: null, data: null };
    },
    clearGenerateOrderState(state) {
      state.generateOrderId = { loading: false, error: null, lastOrderId: null, lastFetchedAt: null };
    }
  },
  extraReducers: (builder) => {
    // createOrder lifecycle
    builder.addCase(createOrder.pending, (s) => {
      s.createOrder.loading = true;
      s.createOrder.error = null;
    });
    builder.addCase(createOrder.fulfilled, (s, action) => {
      s.createOrder.loading = false;
      s.createOrder.data = action.payload;
    });
    builder.addCase(createOrder.rejected, (s, action) => {
      s.createOrder.loading = false;
      // action.payload is { status, message, original }
      s.createOrder.error = action.payload ?? { message: 'Unknown error' };
    });

    // generateOrderId lifecycle
    builder.addCase(generateOrderId.pending, (s) => {
      s.generateOrderId.loading = true;
      s.generateOrderId.error = null;
    });
    builder.addCase(generateOrderId.fulfilled, (s, action) => {
      s.generateOrderId.loading = false;
      // Normalized path: action.payload.data.orderId
      const orderId = action.payload?.data?.orderId ?? null;
      s.generateOrderId.lastOrderId = orderId;
      s.generateOrderId.lastFetchedAt = new Date().toISOString();
    });
    builder.addCase(generateOrderId.rejected, (s, action) => {
      s.generateOrderId.loading = false;
      s.generateOrderId.error = action.payload ?? { message: 'Failed to generate order id' };
    });
  }
});

export const { resetCreateOrder, clearGenerateOrderState } = createOrderSlice.actions;
export default createOrderSlice.reducer;
