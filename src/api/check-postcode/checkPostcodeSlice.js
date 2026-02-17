import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Axios instance (adjust baseURL via env)
const api = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API
});

// attach auth token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --------------------
// Shape of result stored in slice for each check
// --------------------
const initialResult = {
  partners: null, // raw response payload from backend
  isDeliverable: null, // boolean: true/false/null
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null, // error message when rejected
  district: null, // extracted district (preferred from oneDelivery)
  stateCode: null, // extracted state code (preferred from shiprocket)
  partner: null // which partner provided valid data: 'shiprocket' | 'oneDelivery' | null
};

const initialState = {
  pickupResult: { ...initialResult },
  deliverResult: { ...initialResult }
};

// --------------------
// Thunks
// --------------------
export const checkPickupPincodeThunk = createAsyncThunk('checkPostcode/checkPickup', async ({ postcode }, { rejectWithValue }) => {
  try {
    const res = await api.post('/internal/checkPostcode', { postcode });
    // expected shape: { data: { shiprocket: {...}, oneDelivery: {...} } }
    return res.data?.data ?? null;
  } catch (error) {
    const msg = error?.response?.data?.message || error?.message || 'Network error';
    return rejectWithValue(msg);
  }
});

export const checkDeliverPincodeThunk = createAsyncThunk('checkPostcode/checkDeliver', async ({ postcode }, { rejectWithValue }) => {
  try {
    const res = await api.post('/internal/checkPostcode', { postcode });
    return res.data?.data ?? null;
  } catch (error) {
    const msg = error?.response?.data?.message || error?.message || 'Network error';
    return rejectWithValue(msg);
  }
});

// --------------------
// Resolver logic: central place to interpret partner payloads
// Rules implemented:
// - shiprocket is considered valid if shiprocket.success === true AND shiprocket.data !== null
// - oneDelivery is considered valid if oneDelivery.success === true AND Array.isArray(oneDelivery.data) && oneDelivery.data.length > 0
// - isDeliverable = true if either partner is valid
// - district: prefer oneDelivery.data[0].postal_code.district, fallback to shiprocket.data.district
// - stateCode: prefer shiprocket.data.state_code, fallback to oneDelivery.data[0].postal_code.state_code
// - partner: 'shiprocket' if shiprocket valid, else 'oneDelivery' if oneDelivery valid, else null
// --------------------
const resolvePartnersData = (payload) => {
  if (!payload) return { isDeliverable: false, district: null, stateCode: null, partner: null };

  const ship = payload?.shiprocket ?? null;
  const one = payload?.oneDelivery ?? null;

  const shipValid = ship?.success === true && ship?.data !== null;
  const oneValid = one?.success === true && Array.isArray(one?.data) && one.data.length > 0;

  const isDeliverable = Boolean(shipValid || oneValid);

  const district = one?.data?.[0]?.postal_code?.district ?? ship?.data?.district ?? null;

  const stateCode = ship?.data?.state_code ?? one?.data?.[0]?.postal_code?.state_code ?? null;

  let partner = null;
  if (shipValid) partner = 'shiprocket';
  else if (oneValid) partner = 'oneDelivery';

  return { isDeliverable, district, stateCode, partner };
};

// --------------------
// Slice
// --------------------
const checkPostcodeSlice = createSlice({
  name: 'checkPostcode',
  initialState,
  reducers: {
    resetCheck: (state) => {
      state.pickupResult = { ...initialResult };
      state.deliverResult = { ...initialResult };
    }
  },
  extraReducers: (builder) => {
    // Pickup
    builder.addCase(checkPickupPincodeThunk.pending, (state) => {
      state.pickupResult.status = 'loading';
      state.pickupResult.error = null;
      state.pickupResult.isDeliverable = null;
      state.pickupResult.district = null;
      state.pickupResult.stateCode = null;
      state.pickupResult.partner = null;
      state.pickupResult.partners = null;
    });

    builder.addCase(checkPickupPincodeThunk.fulfilled, (state, action) => {
      state.pickupResult.status = 'succeeded';
      state.pickupResult.partners = action.payload;

      const { isDeliverable, district, stateCode, partner } = resolvePartnersData(action.payload);

      state.pickupResult.isDeliverable = isDeliverable;
      state.pickupResult.district = district;
      state.pickupResult.stateCode = stateCode;
      state.pickupResult.partner = partner;
    });

    builder.addCase(checkPickupPincodeThunk.rejected, (state, action) => {
      state.pickupResult.status = 'failed';
      state.pickupResult.error = action.payload || 'Something went wrong';
      state.pickupResult.partners = null;
      state.pickupResult.isDeliverable = false;
      state.pickupResult.district = null;
      state.pickupResult.stateCode = null;
      state.pickupResult.partner = null;
    });

    // Deliver
    builder.addCase(checkDeliverPincodeThunk.pending, (state) => {
      state.deliverResult.status = 'loading';
      state.deliverResult.error = null;
      state.deliverResult.isDeliverable = null;
      state.deliverResult.district = null;
      state.deliverResult.stateCode = null;
      state.deliverResult.partner = null;
      state.deliverResult.partners = null;
    });

    builder.addCase(checkDeliverPincodeThunk.fulfilled, (state, action) => {
      state.deliverResult.status = 'succeeded';
      state.deliverResult.partners = action.payload;

      const { isDeliverable, district, stateCode, partner } = resolvePartnersData(action.payload);

      state.deliverResult.isDeliverable = isDeliverable;
      state.deliverResult.district = district;
      state.deliverResult.stateCode = stateCode;
      state.deliverResult.partner = partner;
    });

    builder.addCase(checkDeliverPincodeThunk.rejected, (state, action) => {
      state.deliverResult.status = 'failed';
      state.deliverResult.error = action.payload || 'Something went wrong';
      state.deliverResult.partners = null;
      state.deliverResult.isDeliverable = false;
      state.deliverResult.district = null;
      state.deliverResult.stateCode = null;
      state.deliverResult.partner = null;
    });
  }
});

export const { resetCheck } = checkPostcodeSlice.actions;
export default checkPostcodeSlice.reducer;

// Selectors (optional helpers)
export const selectPickupResult = (state) => state.checkPostcode?.pickupResult ?? {};
export const selectDeliverResult = (state) => state.checkPostcode?.deliverResult ?? {};
