import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/**
 * Helper: safely read token
 */
const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

/**
 * =====================================
 * FETCH SINGLE ORDER DETAILS
 * GET /order/details/:orderId
 * =====================================
 */
export const fetchOrderDetails = createAsyncThunk('orderDetails/fetchOrderDetails', async (orderId, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/details/${orderId}`, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      }
    });

    return response.data;
  } catch (error) {
    console.error('Order details error:', error.response?.data || error.message);
    return rejectWithValue(error.response?.data || error.message);
  }
});

/**
 * =====================================
 * FETCH MULTIPLE ORDER DETAILS
 * POST /order/details
 * =====================================
 */
export const fetchMultipleOrderDetails = createAsyncThunk(
  'orderDetails/fetchMultipleOrderDetails',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/order/details`, payload, {
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader()
        }
      });

      return response.data;
    } catch (error) {
      console.error('Bulk order details error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const orderDetailsSlice = createSlice({
  name: 'orderDetails',
  initialState: {
    loading: false,
    error: null,

    // single order
    data: null,

    // multi order
    bulkData: []
  },
  reducers: {
    resetOrderDetails: (state) => {
      state.loading = false;
      state.error = null;
      state.data = null;
      state.bulkData = [];
    }
  },
  extraReducers: (builder) => {
    builder
      // -------- SINGLE --------
      .addCase(fetchOrderDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload?.data || null;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // -------- MULTIPLE --------
      .addCase(fetchMultipleOrderDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMultipleOrderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.bulkData = action.payload?.data || [];
      })
      .addCase(fetchMultipleOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetOrderDetails } = orderDetailsSlice.actions;
export default orderDetailsSlice.reducer;
