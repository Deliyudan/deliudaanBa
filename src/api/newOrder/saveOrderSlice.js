import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch (err) {
    return {};
  }
};

export const saveOrder = createAsyncThunk('saveOrder/saveOrder', async (payload, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/order/save-order`, payload, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      },
      timeout: 25000
    });

    return res.data;
  } catch (err) {
    const server = err?.response?.data;
    const message = server?.message || err.message || 'Network error';
    return rejectWithValue({
      status: err?.response?.status || null,
      message,
      original: server || null
    });
  }
});

const initialState = {
  loading: false,
  error: null,
  data: null // saved order response.data
};

const saveOrderSlice = createSlice({
  name: 'saveOrder',
  initialState,
  reducers: {
    resetSaveOrder(state) {
      state.loading = false;
      state.error = null;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(saveOrder.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    builder.addCase(saveOrder.fulfilled, (s, action) => {
      s.loading = false;
      s.data = action.payload?.data ?? action.payload ?? null;
    });
    builder.addCase(saveOrder.rejected, (s, action) => {
      s.loading = false;
      s.error = action.payload ?? { message: 'Failed to save order' };
    });
  }
});

export const { resetSaveOrder } = saveOrderSlice.actions;
export default saveOrderSlice.reducer;
