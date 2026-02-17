import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_APP_BASE_API}/order/update-seller`;

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};
/* ---------------- THUNK -1``--------------- */
export const updateSeller = createAsyncThunk('updateSeller/update', async (payload, { rejectWithValue }) => {
  try {
    console.log('📤 updateSeller original payload:', payload);
    
    // 🔥 IMPORTANT: Transform frontend fields to backend fields
    const apiPayload = {
      orderId: payload.orderId,
      sellerName: payload.name || payload.sellerName || '',        // name → sellerName
      sellerAddress: payload.address || payload.sellerAddress || '', // address → sellerAddress
      sellerGSTIN: payload.gstin || payload.sellerGSTIN || '',     // gstin → sellerGSTIN
      sellerMobileNumber: payload.phone || payload.sellerMobileNumber || '', // phone → sellerMobileNumber
      invoiceNumber: payload.invoiceNumber || '',
      ewaybilNumber: payload.ewaybilNumber || ''
    };
    
    console.log('📤 Mapped API payload:', apiPayload);
    
    const res = await axios.put(API_URL, apiPayload, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      }
    });
    
    console.log('✅ updateSeller response:', res.data);
    return res.data;
    
  } catch (err) {
    console.error('❌ updateSeller error:', {
      status: err.response?.status,
      data: err.response?.data,
      message: err.message
    });
    return rejectWithValue(err.response?.data?.message || 'Failed to update seller');
  }
});

/* ---------------- SLICE ---------------- */
const updateSellerSlice = createSlice({
  name: 'updateSeller',
  initialState: {
    loading: false,
    success: false,
    error: null
  },
  reducers: {
    resetUpdateSeller: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateSeller.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false; 
      })
      .addCase(updateSeller.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateSeller.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetUpdateSeller } = updateSellerSlice.actions;
export default updateSellerSlice.reducer;
