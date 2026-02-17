// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Thunk for DELETE
// export const deletePickupLocation = createAsyncThunk('pickupLocationDelete/deletePickupLocation', async (id, { rejectWithValue }) => {
//   try {
//     const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
//     const response = await axios.delete(`${baseUrl}/pickup-location/${id}`, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${localStorage.getItem('token')}`
//       }
//     });
//     return response.data;
//   } catch (error) {
//     const api = error?.response?.data || {};
//     return rejectWithValue({
//       statusCode: api.statusCode || error?.response?.status || 400,
//       message: api.message || error?.message || 'Failed to delete pickup location',
//       details: api
//     });
//   }
// });

// const initialState = {
//   loading: false,
//   error: null,
//   data: null
// };

// const pickupLocationDeleteSlice = createSlice({
//   name: 'pickupLocationDelete',
//   initialState,
//   reducers: {
//     resetDeletePickupLocation(state) {
//       state.loading = false;
//       state.error = null;
//       state.data = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(deletePickupLocation.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(deletePickupLocation.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(deletePickupLocation.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export const { resetDeletePickupLocation } = pickupLocationDeleteSlice.actions;
// export default pickupLocationDeleteSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const deletePickupLocation = createAsyncThunk('pickupDelete/deletePickupLocation', async (id, { rejectWithValue }) => {
  try {
    const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
    const res = await axios.delete(`${baseUrl}/pickup-location/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token') || ''}`
      }
    });
    // normalize common envelopes
    const ok = res.data?.success === true || res.data?.status === 'success' || res.status === 200;
    if (!ok) {
      return rejectWithValue(res.data?.message || 'Failed to delete pickup location');
    }
    return { id, ...(res.data || {}) };
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || 'Failed to delete pickup location');
  }
});

const pickupLocationDeleteSlice = createSlice({
  name: 'pickupLocationDelete',
  initialState: {
    deleting: false,
    error: null,
    lastDeletedId: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deletePickupLocation.pending, (state) => {
        state.deleting = true;
        state.error = null;
        state.lastDeletedId = null;
      })
      .addCase(deletePickupLocation.fulfilled, (state, action) => {
        state.deleting = false;
        state.lastDeletedId = action.payload?.id || null;
      })
      .addCase(deletePickupLocation.rejected, (state, action) => {
        state.deleting = false;
        state.error = action.payload || 'Delete failed';
      });
  }
});

export default pickupLocationDeleteSlice.reducer;
