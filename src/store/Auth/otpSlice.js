import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ------------------- Async Thunks -------------------

// Send OTP to Email
export const sendEmailOtp = createAsyncThunk(
    '/email/send/otp',
    async (email, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_APP_BASE_API}/email/send/otp`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                }
            );
            const data = await response.json();

            if (data.success === true) return data;
            return rejectWithValue(data.message || 'Failed to send OTP');
        } catch (error) {
            return rejectWithValue(error.message || 'Failed to send OTP');
        }
    }
);

// Verify Email OTP
export const verifyEmailOtp = createAsyncThunk(
    'otp/verifyEmailOtp',
    async ({ email, otp }, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_APP_BASE_API}/email/verify/otp`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, otp }),
                }
            );
            const data = await response.json();
       
            if (data.success === true) return data;
            return rejectWithValue(data.message || 'Invalid OTP');
        } catch (error) {
            return rejectWithValue(error.message || 'Invalid OTP');
        }
    }
);

// Send OTP to Mobile
export const sendMobileOtp = createAsyncThunk(
    'otp/sendMobileOtp',
    async (mobile_number, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_APP_BASE_API}/send/mobile/otp`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ mobile_number}),
                }
            );
            const data = await response.json();

            if (data.success === true) return data;
            return rejectWithValue(data.message || 'Failed to send Mobile OTP');
        } catch (error) {
            return rejectWithValue(error.message || 'Failed to send Mobile OTP');
        }
    }
);

// Verify Mobile OTP
export const verifyMobileOtp = createAsyncThunk(
    'otp/verifyMobileOtp',
    async ({ otp }, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_APP_BASE_API}/verify/mobile/otp`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ otp }),
                }
            );
            const data = await response.json();

            if (data.success === true) return data;
            return rejectWithValue(data.message || 'Invalid Mobile OTP');
        } catch (error) {
            return rejectWithValue(error.message || 'Invalid Mobile OTP');
        }
    }
);

// ------------------- Slice -------------------
const otpSlice = createSlice({
    name: 'otp',
    initialState: {
        otpSent: false,
        mobileOtpSent: false,
        emailVerificationStatus: null,
        mobileVerificationStatus: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearOtpState: (state) => {
            state.otpSent = false;
            state.mobileOtpSent = false;
            state.emailVerificationStatus = null;
            state.mobileVerificationStatus = null;
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // -------- Send Email OTP --------
            .addCase(sendEmailOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(sendEmailOtp.fulfilled, (state) => {
                state.loading = false;
                state.otpSent = true;
                state.emailVerificationStatus = null;
            })
            .addCase(sendEmailOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // -------- Verify Email OTP --------
            .addCase(verifyEmailOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyEmailOtp.fulfilled, (state) => {
                state.loading = false;
                state.emailVerificationStatus = 'success';
            })
            .addCase(verifyEmailOtp.rejected, (state, action) => {
                state.loading = false;
                state.emailVerificationStatus = 'error';
                state.error = action.payload;
            })

            // -------- Send Mobile OTP --------
            .addCase(sendMobileOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(sendMobileOtp.fulfilled, (state) => {
                state.loading = false;
                state.mobileOtpSent = true;
                state.mobileVerificationStatus = null;
            })
            .addCase(sendMobileOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // -------- Verify Mobile OTP --------
            .addCase(verifyMobileOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyMobileOtp.fulfilled, (state) => {
                state.loading = false;
                state.mobileVerificationStatus = 'success';
            })
            .addCase(verifyMobileOtp.rejected, (state, action) => {
                state.loading = false;
                state.mobileVerificationStatus = 'error';
                state.error = action.payload;
            });
    },
});

export const { clearOtpState } = otpSlice.actions;
export default otpSlice.reducer;