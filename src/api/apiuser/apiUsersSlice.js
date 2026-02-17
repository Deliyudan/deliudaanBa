
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const client = axios.create({
  baseURL: '/api/v1', // adjust to your API base
  withCredentials: true
});

const api = {
  getList: () => client.get('/setting/api-users'),
  create: (data) => client.post('/setting/add-api-user', data)
};

export const fetchApiUsers = createAsyncThunk(
  'apiUsers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.getList();
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createApiUser = createAsyncThunk(
  'apiUsers/create',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.create(payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Normalize various backend shapes safely
const toArray = (p) => {
  if (Array.isArray(p)) return p;
  if (Array.isArray(p?.data)) return p.data;
  if (Array.isArray(p?.items)) return p.items;
  if (Array.isArray(p?.users)) return p.users;
  return [];
};
const unwrapEntity = (p) => (p && typeof p === 'object' ? (p.data ?? p.result ?? p.user ?? p) : p);

const initialState = {
  list: [],
  listStatus: 'idle',
  createStatus: 'idle',
  error: null,
  modalOpen: false
};

const apiUsersSlice = createSlice({
  name: 'apiUsers',
  initialState,
  reducers: {
    openCreateModal(state) { state.modalOpen = true; },
    closeCreateModal(state) { state.modalOpen = false; }
  },
  extraReducers: (b) => {
    b
      .addCase(fetchApiUsers.pending, (s) => { s.listStatus = 'loading'; s.error = null; })
      .addCase(fetchApiUsers.fulfilled, (s, a) => { s.listStatus = 'succeeded'; s.list = toArray(a.payload); })
      .addCase(fetchApiUsers.rejected, (s, a) => {
        s.listStatus = 'failed';
        s.error = a.payload || a.error?.message || 'Failed to load API users';
        if (!Array.isArray(s.list)) s.list = [];
      })
      .addCase(createApiUser.pending, (s) => { s.createStatus = 'loading'; s.error = null; })
      .addCase(createApiUser.fulfilled, (s, a) => {
        s.createStatus = 'succeeded';
        s.modalOpen = false;
        const user = unwrapEntity(a.payload);
        if (user && typeof user === 'object') {
          if (!Array.isArray(s.list)) s.list = [];
          // Ensure minimal fields for immediate render if backend omits some
          const normalized = {
            id: user.id ?? user._id ?? user.email ?? Date.now(),
            email: user.email ?? '',
            modules: Array.isArray(user.modules) ? user.modules : [],
            active: user.active ?? true
          };
          s.list.unshift(normalized);
        }
      })
      .addCase(createApiUser.rejected, (s, a) => {
        s.createStatus = 'failed';
        s.error = a.payload || a.error?.message || 'Failed to create API user';
      });
  }
});

export const { openCreateModal, closeCreateModal } = apiUsersSlice.actions;
export const apiUsersReducer = apiUsersSlice.reducer;
export default apiUsersSlice.reducer;
