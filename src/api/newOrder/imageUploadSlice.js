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

// ================= SINGLE IMAGE UPLOAD =================
export const uploadImage = createAsyncThunk(
  'imageUpload/uploadImage',
  async (imageFile, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/upload/image`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...getAuthHeader(),
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Upload failed'
      );
    }
  }
);

// ================= MULTIPLE IMAGE UPLOAD =================
export const uploadMultipleImages = createAsyncThunk(
  'imageUpload/uploadMultipleImages',
  async ({ files, onProgress }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('images', file));

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/upload/images`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...getAuthHeader(),
          },
          onUploadProgress: (e) => {
            if (onProgress && e.total) {
              const percent = Math.round((e.loaded * 100) / e.total);
              onProgress(percent);
            }
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Multiple image upload failed'
      );
    }
  }
);

// ================= DELETE IMAGE =================
export const deleteImage = createAsyncThunk(
  'imageUpload/deleteImage',
  async (publicId, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BASE_API}/upload/image`,
        {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader(),
          },
          data: { publicId }
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Delete failed'
      );
    }
  }
);

// ================= INITIAL STATE =================
const initialState = {
  uploadedImage: null,     // single
  uploadedImages: [],     // multiple
  uploadStatus: 'idle',   // idle | loading | succeeded | failed
  deleteStatus: 'idle',   // idle | loading | succeeded | failed
  error: null,
  deleteError: null,
  progress: 0,
};

// ================= SLICE =================
const imageUploadSlice = createSlice({
  name: 'imageUpload',
  initialState,
  reducers: {
    resetUpload: (state) => {
      state.uploadStatus = 'idle';
      state.deleteStatus = 'idle';
      state.error = null;
      state.deleteError = null;
      state.progress = 0;
      state.uploadedImage = null;
      state.uploadedImages = [];
    },

    clearUploadedImage: (state) => {
      state.uploadedImage = null;
    },

    clearUploadedImages: (state) => {
      state.uploadedImages = [];
    },

    setUploadProgress: (state, action) => {
      state.progress = action.payload;
    },

    // Manually set uploaded image (for local storage)
    setManualUploadedImage: (state, action) => {
      state.uploadedImage = action.payload;
      state.uploadStatus = 'succeeded';
    },
  },
  extraReducers: (builder) => {
    builder
      // SINGLE UPLOAD
      .addCase(uploadImage.pending, (state) => {
        state.uploadStatus = 'loading';
        state.error = null;
        state.progress = 0;
      })
      .addCase(uploadImage.fulfilled, (state, action) => {
        state.uploadStatus = 'succeeded';
        state.uploadedImage = action.payload;
        state.progress = 100;
        state.error = null;
      })
      .addCase(uploadImage.rejected, (state, action) => {
        state.uploadStatus = 'failed';
        state.error = action.payload;
        state.progress = 0;
      })

      // MULTIPLE UPLOAD
      .addCase(uploadMultipleImages.pending, (state) => {
        state.uploadStatus = 'loading';
        state.error = null;
        state.progress = 0;
      })
      .addCase(uploadMultipleImages.fulfilled, (state, action) => {
        state.uploadStatus = 'succeeded';
        state.uploadedImages = action.payload?.data || action.payload || [];
        state.progress = 100;
        state.error = null;
      })
      .addCase(uploadMultipleImages.rejected, (state, action) => {
        state.uploadStatus = 'failed';
        state.error = action.payload;
        state.progress = 0;
      })

      // DELETE IMAGE
      .addCase(deleteImage.pending, (state) => {
        state.deleteStatus = 'loading';
        state.deleteError = null;
      })
      .addCase(deleteImage.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        state.deleteError = null;
        
        // Remove from uploadedImages if it exists there
        if (action.meta.arg && state.uploadedImages.length > 0) {
          state.uploadedImages = state.uploadedImages.filter(
            img => img.publicId !== action.meta.arg
          );
        }
        
        // Clear single uploadedImage if it matches
        if (state.uploadedImage?.publicId === action.meta.arg) {
          state.uploadedImage = null;
        }
      })
      .addCase(deleteImage.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.deleteError = action.payload;
      });
  },
});

export const {
  resetUpload,
  clearUploadedImage,
  clearUploadedImages,
  setUploadProgress,
  setManualUploadedImage,
} = imageUploadSlice.actions;

// Selectors
export const selectUploadedImage = (state) => state.imageUpload.uploadedImage;
export const selectUploadedImages = (state) => state.imageUpload.uploadedImages;
export const selectUploadStatus = (state) => state.imageUpload.uploadStatus;
export const selectDeleteStatus = (state) => state.imageUpload.deleteStatus;
export const selectUploadError = (state) => state.imageUpload.error;
export const selectDeleteError = (state) => state.imageUpload.deleteError;
export const selectUploadProgress = (state) => state.imageUpload.progress;
export const selectIsUploading = (state) => state.imageUpload.uploadStatus === 'loading';
export const selectIsDeleting = (state) => state.imageUpload.deleteStatus === 'loading';

export default imageUploadSlice.reducer;


