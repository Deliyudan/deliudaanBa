import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

export const updateWeight = createAsyncThunk(
  'order/updateWeight',
  async ({ orderId, weight, length, width, height }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/order/update-weight`,
        {
          orderId,
          newWeight: parseFloat(weight),  // Convert to kg (0.500)
          newLength: parseInt(length),    // 12 cm
          newWidth: parseInt(width),      // 1 cm  
          newHeight: parseInt(height)     // 1 cm
        },
        {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          }
        }
      );
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update weight';
      return rejectWithValue(errorMsg);
    }
  }
);

const updateWeightSlice = createSlice({
  name: 'updateWeight',
  initialState: {
    loading: false,
    success: false,
    error: null
  },
  reducers: {
    resetUpdateWeight: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateWeight.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateWeight.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateWeight.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { resetUpdateWeight } = updateWeightSlice.actions;
export default updateWeightSlice.reducer;