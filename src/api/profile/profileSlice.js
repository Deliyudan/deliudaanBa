// src/store/profileSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk to fetch profile
export const fetchProfile = createAsyncThunk(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      // Get token (you may change how you store tokens)
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/auth/profile`,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        }
      );

      // Normalize safety: ensure response.data and response.data.data exist
      if (!response?.data) {
        return rejectWithValue('Empty response from profile API');
      }
      // API in your example returns response.data.data
      return response.data.data ?? response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || error?.message || 'Failed to fetch profile';
      return rejectWithValue(errorMessage);
    }
  }
);

const initialState = {
  profileData: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearProfile(state) {
      state.profileData = null;
      state.status = 'idle';
      state.error = null;
    },
    setProfile(state, action) {
      state.profileData = action.payload;
      state.status = 'succeeded';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profileData = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { clearProfile, setProfile } = profileSlice.actions;

export const selectProfile = (state) => state.profile.profileData;
export const selectProfileStatus = (state) => state.profile.status;
export const selectProfileError = (state) => state.profile.error;

export default profileSlice.reducer;