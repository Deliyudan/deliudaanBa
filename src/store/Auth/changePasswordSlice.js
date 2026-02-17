import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/* Inline API helper */
class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
async function postJSON(url, body, init = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include', // include cookies/session if your auth uses them
    body: JSON.stringify(body),
    ...init
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new HttpError(json?.message || `HTTP ${res.status}`, res.status);
  return json; // { statusCode, data, message, success }
}

/* Thunk: POST /auth/change-password */
export const changePassword = createAsyncThunk('auth/changePassword', async ({ oldPassword, newPassword }, { rejectWithValue }) => {
  try {
    const base = import.meta.env.VITE_APP_BASE_API;
    const url = `${base}/auth/change-password`;
    const data = await postJSON(url, { oldPassword, newPassword });
    return data;
  } catch (err) {
    return rejectWithValue(err?.message || 'Network error');
  }
});

const initialState = { loading: false, success: false, error: null, message: '' };

const slice = createSlice({
  name: 'changePassword',
  initialState,
  reducers: {
    clearChangePasswordStatus: (s) => {
      s.loading = false;
      s.success = false;
      s.error = null;
      s.message = '';
    }
  },
  extraReducers: (b) => {
    b.addCase(changePassword.pending, (s) => {
      s.loading = true;
      s.error = null;
      s.success = false;
      s.message = '';
    });
    b.addCase(changePassword.fulfilled, (s, a) => {
      s.loading = false;
      s.success = true;
      s.message = a.payload?.message || 'Password changed successfully';
    });
    b.addCase(changePassword.rejected, (s, a) => {
      s.loading = false;
      s.error = a.payload || 'Something went wrong';
    });
  }
});

export const { clearChangePasswordStatus } = slice.actions;
export default slice.reducer;
