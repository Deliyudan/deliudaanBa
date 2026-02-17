// // src/features/order/orderApiSlice.js
// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Async thunk to call calculator API
// export const calculateShipping = createAsyncThunk('rateCalculator/calculateShipping', async (formData, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');

//     const headers = {
//       'Content-Type': 'application/json'
//     };
//     if (token) headers.Authorization = `Bearer ${token}`;

//     const url = `${import.meta.env.VITE_APP_BASE_API}/internal/rate-calculator`;
//     const response = await axios.post(url, formData, { headers });

//     return response.data; // { statusCode, data, message, success }
//   } catch (error) {
//     // Normalize error payload
//     const payload = error?.response?.data ?? { message: error?.message || 'Request failed', statusCode: 0, success: false };
//     return rejectWithValue(payload);
//   }
// });

// // Slice
// const rateCalculatorSlice = createSlice({
//   name: 'rateCalculator',
//   initialState: {
//     data: null, // or [] if you prefer arrays
//     loading: false,
//     error: null
//   },
//   reducers: {
//     resetRateCalculatorState: (state) => {
//       state.data = null;
//       state.loading = false;
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(calculateShipping.pending, (state) => {
//         state.loading = true;
//         state.error = null; // clear previous errors
//       })
//       .addCase(calculateShipping.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload; // keep full API envelope
//       })
//       .addCase(calculateShipping.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Something went wrong';
//       });
//   }
// });

// export const { resetRateCalculatorState } = rateCalculatorSlice.actions;
// export default rateCalculatorSlice.reducer;

// src/features/order/orderApiSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk to call calculator API
export const calculateShipping = createAsyncThunk(
  'rateCalculator/calculateShipping',
  async (formData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      const headers = {
        'Content-Type': 'application/json'
      };
      if (token) headers.Authorization = `Bearer ${token}`;

      const url = `${import.meta.env.VITE_APP_BASE_API}/internal/rate-calculator`;
      const response = await axios.post(url, formData, { headers });

      // axios returns envelope in response.data — keep entire envelope so UI can decide
      return response.data; // { statusCode, data, message, success }
    } catch (error) {
      const payload =
        error?.response?.data ?? { message: error?.message || 'Request failed', statusCode: 0, success: false };
      return rejectWithValue(payload);
    }
  }
);

const initialState = {
  // full API envelope
  response: null, // entire envelope returned by API (response.data)
  data: {
    combined: null,
    listing: null
  },
  loading: false,
  error: null
};

const rateCalculatorSlice = createSlice({
  name: 'rateCalculator',
  initialState,
  reducers: {
    resetRateCalculatorState: (state) => {
      state.response = null;
      state.data = { combined: null, listing: null };
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(calculateShipping.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(calculateShipping.fulfilled, (state, action) => {
        state.loading = false;
        state.response = action.payload; // full envelope: { statusCode, data, message, success }
        // normalize save top-level data object (may contain combined + listing)
        state.data = action.payload?.data ?? { combined: null, listing: null };
      })
      .addCase(calculateShipping.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || { message: 'Something went wrong', success: false };
      });
  }
});

export const { resetRateCalculatorState } = rateCalculatorSlice.actions;
export default rateCalculatorSlice.reducer;
