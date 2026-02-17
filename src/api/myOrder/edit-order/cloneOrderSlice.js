// src/api/myOrder/edit-order/cloneOrderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Auth header helper (आपल्या इतर slices प्रमाणे)
const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

// Clone order async thunk
export const cloneOrder = createAsyncThunk(
  'cloneOrder/cloneOrder',
  async (payload, { rejectWithValue }) => { // ✅ payload parameter घ्या
    try {
      console.log('🔄 [CLONE] Cloning order with payload:', payload);
      
      // ✅ VITE_APP_BASE_API वापरा (process.env.REACT_APP_API_URL नव्हे)
      const baseUrl = import.meta.env.VITE_APP_BASE_API || 'http://localhost:8080/v1';
      console.log('🌐 [CLONE] API Base URL:', baseUrl);
      
      const response = await axios.post(
        `${baseUrl}/order/clone-order`, // किंवा /order/clone
        payload, // ✅ पूर्ण payload पाठवा
        {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          }
        }
      );
      
      console.log('✅ [CLONE] Response:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('❌ [CLONE] Error:', error);
      return rejectWithValue(
        error.response?.data?.message || 
        error.response?.data?.error || 
        error.message || 
        'Failed to clone order'
      );
    }
  }
);

const cloneOrderSlice = createSlice({
  name: 'cloneOrder',
  initialState: {
    loading: false,
    success: false,
    error: null,
    clonedOrderId: null,
    data: null,
  },
  reducers: {
    // ✅ Component मध्ये resetCloneOrder म्हणून import करत आहात
    resetCloneOrder: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.clonedOrderId = null;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(cloneOrder.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
        state.clonedOrderId = null;
        state.data = null;
      })
      .addCase(cloneOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
        
        // ✅ response मधून orderId extract करा (विविध formats साठी)
        const response = action.payload;
        state.clonedOrderId = response?.data?.orderId || 
                              response?.orderId || 
                              response?._id ||
                              response?.clonedOrderId;
        
        state.data = response;
        console.log('📦 [CLONE] Cloned Order ID:', state.clonedOrderId);
      })
      .addCase(cloneOrder.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || 'Failed to clone order';
        state.clonedOrderId = null;
        state.data = null;
      });
  },
});

// ✅ हेच export component मध्ये import करत आहात
export const { resetCloneOrder } = cloneOrderSlice.actions;
export default cloneOrderSlice.reducer;