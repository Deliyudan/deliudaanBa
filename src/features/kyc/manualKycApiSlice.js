import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk to upload entire KYC data
export const submitKYC = createAsyncThunk(
    '/verify/domestic/kyc/manual',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${process.env.BASE_UR}/verify/domestic/kyc/manual`,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

const initialState = {
    loading: false,
    error: null,
    success: false,
    kycData: null,
};

const kycSlice = createSlice({
    name: 'kyc',
    initialState,
    reducers: {
        resetKYC: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
            state.kycData = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitKYC.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(submitKYC.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.kycData = action.payload;
            })
            .addCase(submitKYC.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { resetKYC } = kycSlice.actions;
export default kycSlice.reducer;
