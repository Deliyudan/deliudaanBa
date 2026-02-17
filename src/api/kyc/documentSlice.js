// store/kyc/documentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Per-file URL acquisition still useful if you want to persist docs incrementally.
// These thunks hit the same /api/v1/kyc spec and can be adapted if backend allows partial save.
// If not needed, you can skip using these and only use the final submit in kycSlice.

const BASE_URL =  `${import.meta.env.VITE_APP_BASE_API}/kyc`;

// Map UI labels to API enum
const mapDocTypeToApi = (label) => {
  const v = String(label || "").toLowerCase();
  if (v.includes("aadhaar") || v.includes("aadhar")) return "aadhaar";
  if (v.includes("pan")) return "pan";
  if (v.includes("passport")) return "passport";
  if (v.includes("driving")) return "driving_license";
  if (v.includes("voter")) return "voter_id";
  return v || "aadhaar";
};

// Optional: if backend supports adding a single doc at a time.
// The backend example suggests one composite POST, so treat these as optional utilities.
export const uploadKycDocument1 = createAsyncThunk(
  "kycDocs/uploadKycDocument1",
  async ({ userId, typeLabel, number, frontUrl, backUrl, frontName, backName }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const payload = {
        userId,
        businessType: "company",
        subBusinessType: "private_limited",
        selfImage: null,
        otpDetails: null,
        documents: [
          {
            type: mapDocTypeToApi(typeLabel),
            number,
            images: {
              front: { fileName: frontName || "front.jpg", url: frontUrl },
              back: { fileName: backName || "back.jpg", url: backUrl },
            },
          },
        ],
      };
      const { data } = await axios.post(BASE_URL, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const uploadKycDocument2 = createAsyncThunk(
  "kycDocs/uploadKycDocument2",
  async ({ userId, typeLabel, number, frontUrl, backUrl, frontName, backName }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const payload = {
        userId,
        businessType: "company",
        subBusinessType: "private_limited",
        selfImage: null,
        otpDetails: null,
        documents: [
          {
            type: mapDocTypeToApi(typeLabel),
            number,
            images: {
              front: { fileName: frontName || "front.jpg", url: frontUrl },
              back: { fileName: backName || "back.jpg", url: backUrl },
            },
          },
        ],
      };
      const { data } = await axios.post(BASE_URL, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const initialState = {
  doc1: { loading: false, error: null, data: null },
  doc2: { loading: false, error: null, data: null },
};

const kycDocumentSlice = createSlice({
  name: "kycDocs",
  initialState,
  reducers: {
    resetKycDocs(state) {
      state.doc1 = { loading: false, error: null, data: null };
      state.doc2 = { loading: false, error: null, data: null };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadKycDocument1.pending, (state) => {
        state.doc1.loading = true;
        state.doc1.error = null;
      })
      .addCase(uploadKycDocument1.fulfilled, (state, action) => {
        state.doc1.loading = false;
        state.doc1.data = action.payload?.data || null;
      })
      .addCase(uploadKycDocument1.rejected, (state, action) => {
        state.doc1.loading = false;
        state.doc1.error = action.payload?.message || "Failed to upload Document 1";
      });

    builder
      .addCase(uploadKycDocument2.pending, (state) => {
        state.doc2.loading = true;
        state.doc2.error = null;
      })
      .addCase(uploadKycDocument2.fulfilled, (state, action) => {
        state.doc2.loading = false;
        state.doc2.data = action.payload?.data || null;
      })
      .addCase(uploadKycDocument2.rejected, (state, action) => {
        state.doc2.loading = false;
        state.doc2.error = action.payload?.message || "Failed to upload Document 2";
      });
  },
});

export const { resetKycDocs } = kycDocumentSlice.actions;
export const selectDoc1 = (state) => state.kycDocs.doc1;
export const selectDoc2 = (state) => state.kycDocs.doc2;
export default kycDocumentSlice.reducer;
