// // src/api/myOrder/manifestSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Small helper to read token safely
// const getAuthHeader = () => {
//   try {
//     const token = localStorage.getItem('token');
//     return token ? { Authorization: `Bearer ${token}` } : {};
//   } catch (e) {
//     return {};
//   }
// };

// //  API CALL — GET /order/manifest?orderIds=ID1,ID2
// export const fetchManifest = createAsyncThunk('manifest/fetchManifest', async ({ orderIds }, { rejectWithValue }) => {
//   try {
//     const ids = orderIds.join(',');

//     const { data } = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/manifest?orderIds=${ids}`, {
//       headers: {
//         ...getAuthHeader()
//       }
//     });

//     if (!data?.success) {
//       return rejectWithValue(data?.message || 'Failed to fetch manifest');
//     }

//     // data.data = API's "data" object
//     return data.data;
//   } catch (err) {
//     return rejectWithValue(err?.response?.data?.message || err.message);
//   }
// });

// // Redux slice
// const manifestSlice = createSlice({
//   name: 'manifest',
//   initialState: {
//     loading: false,
//     data: null,
//     error: null
//   },

//   reducers: {
//     resetManifest: (state) => {
//       state.data = null;
//       state.error = null;
//     }
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchManifest.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchManifest.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(fetchManifest.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Something went wrong while fetching manifest';
//       });
//   }
// });

// export const { resetManifest } = manifestSlice.actions;
// export default manifestSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchManifest = createAsyncThunk('manifest/fetchManifest', async ({ orderIds }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token'); // added 
    const ids = orderIds.join(',');

    const { data } = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/manifest?orderIds=${ids}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!data?.success) return rejectWithValue(data?.message || 'Fetch failed');
    return data.data; // returns real response ONLY
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

const manifestSlice = createSlice({
  name: 'manifest',
  initialState: { loading: false, data: null, error: null },

  reducers: {
    resetManifest: (state) => {
      state.data = null;
      state.error = null;
    }
  },

  extraReducers: (b) => {
    b.addCase(fetchManifest.pending, (s) => {
      s.loading = true;
      s.error = null;
    })
      .addCase(fetchManifest.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(fetchManifest.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  }
});

export const { resetManifest } = manifestSlice.actions;
export default manifestSlice.reducer;
