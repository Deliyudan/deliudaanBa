// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Fetch all pickup locations
// export const fetchPickupLocations = createAsyncThunk('pickup/fetchPickupLocations', async (_, { rejectWithValue }) => {
//   try {
//     const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
//     const res = await axios.get(`${baseUrl}/pickup-location`, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${localStorage.getItem('token') || ''}`
//       }
//     });
//     // Your API: { statusCode, data: [...], message, success }
//     if (res.data?.success === true && Array.isArray(res.data?.data)) {
//       return res.data.data;
//     }
//     return rejectWithValue(res.data?.message || 'Failed to fetch pickup locations');
//   } catch (err) {
//     return rejectWithValue(err?.response?.data?.message || 'Failed to fetch pickup locations');
//   }
// });

// // Add pickup location
// export const addPickupLocation = createAsyncThunk('pickup/addPickupLocation', async (payload, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');
//     const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
//     const url = `${baseUrl}/pickup-location`;
//     const res = await axios.post(url, payload, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: token ? `Bearer ${token}` : ''
//       }
//     });
//     return res.data;
//   } catch (error) {
//     const api = error?.response?.data || {};
//     return rejectWithValue({
//       statusCode: api.statusCode || error?.response?.status || 400,
//       status: api.status || 'error',
//       message: api.message || error?.message || 'Failed to create pickup location',
//       details: api
//     });
//   }
// });

// // Update pickup location
// export const updatePickupLocation = createAsyncThunk('pickup/updatePickupLocation', async ({ id, payload }, { rejectWithValue }) => {
//   try {
//     const token = localStorage.getItem('token');
//     const baseUrl = import.meta.env.VITE_APP_BASE_API || '';
//     const url = `${baseUrl}/pickup-location/${id}`;
//     const res = await axios.put(url, payload, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: token ? `Bearer ${token}` : ''
//       }
//     });
//     return res.data;
//   } catch (error) {
//     const api = error?.response?.data || {};
//     return rejectWithValue({
//       statusCode: api.statusCode || error?.response?.status || 400,
//       status: api.status || 'error',
//       message: api.message || error?.message || 'Failed to update pickup location',
//       details: api
//     });
//   }
// });

// const pickupLocationSlice = createSlice({
//   name: 'pickup',
//   initialState: {
//     locations: [],
//     loading: false,
//     error: null,
//     fetchStatus: null, // success | error | null
//     data: null // create/update responses
//   },
//   reducers: {
//     clearPickupState: (state) => {
//       state.locations = [];
//       state.loading = false;
//       state.error = null;
//       state.fetchStatus = null;
//       state.data = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // GET
//       .addCase(fetchPickupLocations.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.fetchStatus = null;
//       })
//       .addCase(fetchPickupLocations.fulfilled, (state, action) => {
//         state.loading = false;
//         state.locations = action.payload || [];
//         state.fetchStatus = 'success';
//       })
//       .addCase(fetchPickupLocations.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch pickup locations';
//         state.fetchStatus = 'error';
//       })
//       // ADD
//       .addCase(addPickupLocation.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(addPickupLocation.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(addPickupLocation.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // UPDATE
//       .addCase(updatePickupLocation.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updatePickupLocation.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(updatePickupLocation.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export const { clearPickupState } = pickupLocationSlice.actions;
// export default pickupLocationSlice.reducer;
// pickupLocationSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPickupLocations = createAsyncThunk(
  'pickup/fetchPickupLocations',
  async (_, { rejectWithValue }) => {
    try {
      const baseUrl = import.meta.env.VITE_APP_BASE_API;
      const res = await axios.get(`${baseUrl}/pickup-location`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token') || ''}`
        }
      });

      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }

      return rejectWithValue(res.data?.message || 'Failed to fetch pickup locations');
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to fetch pickup locations');
    }
  }
);

const pickupLocationSlice = createSlice({
  name: 'pickup',
  initialState: {
    locations: [],
    loading: false,
    error: null,
    fetchStatus: null
  },
  reducers: {
    clearPickupState: (state) => {
      state.locations = [];
      state.loading = false;
      state.error = null;
      state.fetchStatus = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPickupLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPickupLocations.fulfilled, (state, action) => {
        state.loading = false;
        state.locations = action.payload;
        state.fetchStatus = 'success';
      })
      .addCase(fetchPickupLocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.fetchStatus = 'error';
      });
  }
});

export const { clearPickupState } = pickupLocationSlice.actions;
export default pickupLocationSlice.reducer;
