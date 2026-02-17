import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function postJSON(url, body, init = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
    ...init
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new HttpError(json?.message || `HTTP ${res.status}`, res.status);
  return json;
}

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ token, userId, newPassword, delayMs = 900000 }, { rejectWithValue }) => {
    try {
      if (!token || !userId) throw new Error('Missing token or userId');
      if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
      const base = import.meta.env.VITE_APP_BASE_API;
      const qs = new URLSearchParams({ token, userId }).toString();
      const url = `${base}/auth/reset-password?${qs}`;
      const data = await postJSON(url, { newPassword, token, userId });
      return data;
    } catch (err) {
      return rejectWithValue(err?.message || 'Network error');
    }
  }
);

const initialState = { loading: false, success: false, error: null, message: '' };

const slice = createSlice({
  name: 'resetPassword',
  initialState,
  reducers: {
    clearStatus: (s) => {
      s.loading = false;
      s.success = false;
      s.error = null;
      s.message = '';
    }
  },
  extraReducers: (b) => {
    b.addCase(resetPassword.pending, (s) => {
      s.loading = true;
      s.error = null;
      s.success = false;
      s.message = '';
    });
    b.addCase(resetPassword.fulfilled, (s, a) => {
      s.loading = false;
      s.success = true;
      s.message = a.payload?.message || 'Password reset successful';
    });
    b.addCase(resetPassword.rejected, (s, a) => {
      s.loading = false;
      s.error = a.payload || 'Something went wrong';
    });
  }
});

export const { clearStatus } = slice.actions;
export default slice.reducer;
