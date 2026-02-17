// // store/delhivery/createDelhiveryOrderSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// const RATE_URL = `${import.meta.env.VITE_APP_BASE_API}/internal/rate-calculator`;
// const ORDER_URL = `${import.meta.env.VITE_APP_BASE_API}/order`; // used to fetch single order if not present in state

// export const fetchDelhiveryRates = createAsyncThunk('delhivery/fetchRates', async (payload = {}, { getState, rejectWithValue }) => {
//   try {
//     const { shipment, orderId } = payload || {};
//     const state = getState();
//     const draft = state.orderDraft || {};
//     const ordersList = state.orders?.data || [];

//     // Resolve a full order object (server shape) if possible.
//     let resolvedOrder = null;
//     if (shipment?.raw) {
//       resolvedOrder = shipment.raw;
//     } else if (orderId) {
//       // try to find in ordersList by orderId or _id
//       resolvedOrder =
//         ordersList.find(
//           (o) =>
//             String(o.orderId || '').toLowerCase() === String(orderId || '').toLowerCase() ||
//             String(o._id || '').toLowerCase() === String(orderId || '').toLowerCase()
//         ) || null;

//       // if not found in list, attempt to fetch single order from API
//       if (!resolvedOrder) {
//         try {
//           const token = localStorage.getItem('token') || '';
//           const res = await axios.get(`${ORDER_URL}/${encodeURIComponent(orderId)}`, {
//             headers: {
//               Accept: 'application/json',
//               ...(token ? { Authorization: `Bearer ${token}` } : {})
//             },
//             timeout: 20000
//           });
//           resolvedOrder = res.data?.data ?? res.data ?? null;
//         } catch (err) {
//           // If fetch fails, continue — we'll still attempt to compute from draft or throw later
//           resolvedOrder = null;
//         }
//       }
//     }

//     // Prefer fields in this order: resolvedOrder (server), shipment mapped fields, draft slice
//     const originPincode = String(
//       resolvedOrder?.pickupDestinationDetails?.pickupPincode ||
//         resolvedOrder?.orderDetails?.pickupPincode ||
//         shipment?.pickupPincode ||
//         shipment?.pickup ||
//         draft.pickupPincode ||
//         ''
//     ).trim();

//     const destinationPincode = String(
//       resolvedOrder?.pickupDestinationDetails?.destinationPincode ||
//         resolvedOrder?.destinationDetails?.destinationPincode ||
//         shipment?.destinationPincode ||
//         shipment?.deliveryPincode ||
//         draft.deliverPincode ||
//         ''
//     ).trim();

//     // Get first package source (multiple safe paths)
//     const sourcePkg =
//       (resolvedOrder?.metaData?.packages && resolvedOrder.metaData.packages[0]) ||
//       resolvedOrder?.package ||
//       shipment?.raw?.metaData?.packages?.[0] ||
//       shipment?.raw?.package ||
//       draft.packages?.[0] ||
//       {};

//     const L = Number(sourcePkg.length || 0);
//     const W = Number(sourcePkg.width || 0);
//     const H = Number(sourcePkg.height || 0);
//     const raw = Number(sourcePkg.weight || 0);
//     const unit = sourcePkg.unit || 'kg';
//     const weightKg = unit === 'gm' ? raw / 1000 : raw;
//     const volumetric = +((L * W * H) / 5000).toFixed(2);
//     const applicable = Math.max(weightKg || 0, volumetric || 0);
//     const chargeableWeight = Math.max(1, Math.round(applicable * 1000)); // grams

//     const isCOD =
//       String(resolvedOrder?.paymentMethod?.method || shipment?.raw?.paymentMethod?.method || draft.paymentMode || '').toUpperCase() ===
//       'COD';
//     const cod = isCOD ? 1 : 0;
//     const paymentType = isCOD ? 'COD' : 'Pre-paid';

//     // static as before
//     const shipmentStatus = 'Delivered';

//     const basePayload = {
//       chargeableWeight,
//       originPincode,
//       destinationPincode,
//       paymentType,
//       cod,
//       shipmentStatus
//     };

//     const token = localStorage.getItem('token') || '';

//     const req = (billingMode) =>
//       axios
//         .post(
//           RATE_URL,
//           { ...basePayload, billingMode },
//           {
//             timeout: 20000,
//             headers: {
//               'Content-Type': 'application/json',
//               ...(token ? { Authorization: `Bearer ${token}` } : {})
//             }
//           }
//         )
//         .then((res) => ({ ok: true, billingMode, data: res.data }))
//         .catch((err) => {
//           const r = err?.response;
//           return { ok: false, billingMode, error: r?.data ?? { message: err.message } };
//         });

//     // fire both in parallel
//     const [surf, expr] = await Promise.allSettled([req('S'), req('E')]);
//     const results = [surf, expr].map((x) => (x.status === 'fulfilled' ? x.value : x.reason));

//     // normalize results
//     const normalized = results.map((r) => {
//       if (!r?.ok) {
//         return {
//           ok: false,
//           billingMode: r?.billingMode,
//           error: r?.error || { message: 'Unknown error' }
//         };
//       }

//       const serverData = r.data ?? {};
//       const serverInner = serverData.data; // may be [] (array) OR object with combined/listing OR other shapes

//       // Helpers to safely pull delhivery row and first array row
//       const firstArrayRow = Array.isArray(serverInner) && serverInner.length ? serverInner[0] : null;
//       const delhiveryCombinedRow =
//         serverInner && serverInner.combined && serverInner.combined.delhivery && Array.isArray(serverInner.combined.delhivery.data)
//           ? serverInner.combined.delhivery.data[0]
//           : null;

//       // Best candidate to read numeric totals/tax from:
//       const primaryRow = delhiveryCombinedRow || firstArrayRow || {};

//       // Extract fields with robust fallbacks
//       const zone = primaryRow.zone ?? null;
//       const chargedWeight = primaryRow.charged_weight ?? primaryRow.chargedWeight ?? primaryRow.chargedWeightInGrams ?? chargeableWeight;
//       const totalAmount = primaryRow.total_amount ?? primaryRow.totalAmount ?? primaryRow.gross_amount ?? 0;
//       const tax = primaryRow.tax_data ?? primaryRow.tax ?? {};

//       return {
//         ok: true,
//         billingMode: r.billingMode,
//         zone,
//         chargedWeight,
//         totalAmount,
//         tax,
//         raw: primaryRow, // primary row for quick access (delhivery row or first array row)
//         data: serverData // full server response (includes combined & listing)
//       };
//     });

//     return {
//       params: { originPincode, destinationPincode, chargeableWeight, paymentType, cod, shipmentStatus },
//       quotes: normalized
//     };
//   } catch (err) {
//     const data = err?.response?.data || { message: err.message || 'Rate calculator failed' };
//     return rejectWithValue(data);
//   }
// });

// const initialState = {
//   loading: false,
//   error: null,
//   data: null,
//   multi: null,
//   ratesLoading: false,
//   ratesError: null,
//   rates: null
// };

// const delhiverySlice = createSlice({
//   name: 'delhiveryOrder',
//   initialState,
//   reducers: {
//     resetDelhiveryOrder(state) {
//       state.loading = false;
//       state.error = null;
//       state.data = null;
//       state.multi = null;
//       state.ratesLoading = false;
//       state.ratesError = null;
//       state.rates = null;
//     }
//   },
//   extraReducers: (b) => {
//     b.addCase(fetchDelhiveryRates.pending, (s) => {
//       s.ratesLoading = true;
//       s.ratesError = null;
//       s.rates = null;
//     });
//     b.addCase(fetchDelhiveryRates.fulfilled, (s, a) => {
//       s.ratesLoading = false;
//       s.rates = a.payload;
//     });
//     b.addCase(fetchDelhiveryRates.rejected, (s, a) => {
//       s.ratesLoading = false;
//       s.ratesError = a.payload || { message: 'Rate fetch failed' };
//     });
//   }
// });

// export const { resetDelhiveryOrder } = delhiverySlice.actions;
// export default delhiverySlice.reducer;

// export const selectDelhiveryRatesLoading = (st) => st.delhiveryOrder?.ratesLoading;
// export const selectDelhiveryRatesError = (st) => st.delhiveryOrder?.ratesError;
// export const selectDelhiveryRates = (st) => st.delhiveryOrder?.rates;



import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const RATE_URL = `${import.meta.env.VITE_APP_BASE_API}/internal/rate-calculator`;
const ORDER_URL = `${import.meta.env.VITE_APP_BASE_API}/order`; // used to fetch single order if not present in state

/**
 * fetchRates
 * Generic rate calculator caller that requests both billing modes ('S' and 'E')
 * Accepts payload: { shipment, orderId }
 * Returns: { params: {...}, quotes: [ { ok, billingMode, zone, chargedWeight, totalAmount, tax, raw, data }, ... ] }
 */
export const fetchRates = createAsyncThunk('rates/fetchRates', async (payload = {}, { getState, rejectWithValue }) => {
  try {
    const { shipment, orderId } = payload || {};
    const state = getState();
    const draft = state.orderDraft || {};
    const ordersList = state.orders?.data || [];

    // Resolve a full order object (server shape) if possible.
    let resolvedOrder = null;
    if (shipment?.raw) {
      resolvedOrder = shipment.raw;
    } else if (orderId) {
      // try to find in ordersList by orderId or _id
      resolvedOrder =
        ordersList.find(
          (o) =>
            String(o.orderId || '').toLowerCase() === String(orderId || '').toLowerCase() ||
            String(o._id || '').toLowerCase() === String(orderId || '').toLowerCase()
        ) || null;

      // if not found in list, attempt to fetch single order from API
      if (!resolvedOrder) {
        try {
          const token = localStorage.getItem('token') || '';
          const res = await axios.get(`${ORDER_URL}/${encodeURIComponent(orderId)}`, {
            headers: {
              Accept: 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            },
            timeout: 20000
          });
          resolvedOrder = res.data?.data ?? res.data ?? null;
        } catch (err) {
          // If fetch fails, continue — we'll still attempt to compute from draft or throw later
          resolvedOrder = null;
        }
      }
    }

    // Prefer fields in this order: resolvedOrder (server), shipment mapped fields, draft slice
    const originPincode = String(
      resolvedOrder?.pickupDestinationDetails?.pickupPincode ||
        resolvedOrder?.orderDetails?.pickupPincode ||
        shipment?.pickupPincode ||
        shipment?.pickup ||
        draft.pickupPincode ||
        ''
    ).trim();

    const destinationPincode = String(
      resolvedOrder?.pickupDestinationDetails?.destinationPincode ||
        resolvedOrder?.destinationDetails?.destinationPincode ||
        shipment?.destinationPincode ||
        shipment?.deliveryPincode ||
        draft.deliverPincode ||
        ''
    ).trim();

    // Get first package source (multiple safe paths)
    const sourcePkg =
      (resolvedOrder?.metaData?.packages && resolvedOrder.metaData.packages[0]) ||
      resolvedOrder?.package ||
      shipment?.raw?.metaData?.packages?.[0] ||
      shipment?.raw?.package ||
      draft.packages?.[0] ||
      {};

    const L = Number(sourcePkg.length || 0);
    const W = Number(sourcePkg.width || 0);
    const H = Number(sourcePkg.height || 0);
    const raw = Number(sourcePkg.weight || 0);
    const unit = sourcePkg.unit || 'kg';
    const weightKg = unit === 'gm' ? raw / 1000 : raw;
    const volumetric = +((L * W * H) / 5000).toFixed(2);
    const applicable = Math.max(weightKg || 0, volumetric || 0);
    const chargeableWeight = Math.max(1, Math.round(applicable * 1000)); // grams

    const isCOD =
      String(resolvedOrder?.paymentMethod?.method || shipment?.raw?.paymentMethod?.method || draft.paymentMode || '').toUpperCase() ===
      'COD';
    const cod = isCOD ? 1 : 0;
    const paymentType = isCOD ? 'COD' : 'Pre-paid';

    // static as before
    const shipmentStatus = 'Delivered';

    const basePayload = {
      chargeableWeight,
      originPincode,
      destinationPincode,
      paymentType,
      cod,
      shipmentStatus
    };

    const token = localStorage.getItem('token') || '';

    const req = (billingMode) =>
      axios
        .post(
          RATE_URL,
          { ...basePayload, billingMode },
          {
            timeout: 20000,
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            }
          }
        )
        .then((res) => ({ ok: true, billingMode, data: res.data }))
        .catch((err) => {
          const r = err?.response;
          return { ok: false, billingMode, error: r?.data ?? { message: err.message } };
        });

    // fire both in parallel
    const [surf, expr] = await Promise.allSettled([req('S'), req('E')]);
    const results = [surf, expr].map((x) => (x.status === 'fulfilled' ? x.value : x.reason));

    // normalize results
    const normalized = results.map((r) => {
      if (!r?.ok) {
        return {
          ok: false,
          billingMode: r?.billingMode,
          error: r?.error || { message: 'Unknown error' }
        };
      }

      const serverData = r.data ?? {};
      const serverInner = serverData.data; // may be [] (array) OR object with combined/listing OR other shapes

      // If server returns a combined object with multiple carriers, try to choose a useful row.
      // Prefer first array row otherwise pick the first available nested row.
      const firstArrayRow = Array.isArray(serverInner) && serverInner.length ? serverInner[0] : null;

      // Some servers may provide a combined mapping; pick the first available provider row from 'combined'
      let combinedFirstRow = null;
      if (serverInner && typeof serverInner === 'object' && serverInner.combined) {
        // combined might be { carrierA: { data: [...] }, carrierB: {...} }
        for (const k of Object.keys(serverInner.combined)) {
          const candidate = serverInner.combined[k];
          if (candidate && Array.isArray(candidate.data) && candidate.data.length) {
            combinedFirstRow = candidate.data[0];
            break;
          }
          // or if candidate itself is an array
          if (Array.isArray(candidate) && candidate.length) {
            combinedFirstRow = candidate[0];
            break;
          }
        }
      }

      // Best candidate to read numeric totals/tax from:
      const primaryRow = combinedFirstRow || firstArrayRow || (serverInner && typeof serverInner === 'object' ? serverInner : {}) || {};

      // Extract fields with robust fallbacks
      const zone = primaryRow.zone ?? null;
      const chargedWeight = primaryRow.charged_weight ?? primaryRow.chargedWeight ?? primaryRow.chargedWeightInGrams ?? chargeableWeight;
      const totalAmount = primaryRow.total_amount ?? primaryRow.totalAmount ?? primaryRow.gross_amount ?? 0;
      const tax = primaryRow.tax_data ?? primaryRow.tax ?? {};

      return {
        ok: true,
        billingMode: r.billingMode,
        zone,
        chargedWeight,
        totalAmount,
        tax,
        raw: primaryRow, // primary row for quick access
        data: serverData // full server response (includes combined & listing)
      };
    });

    return {
      params: { originPincode, destinationPincode, chargeableWeight, paymentType, cod, shipmentStatus },
      quotes: normalized
    };
  } catch (err) {
    const data = err?.response?.data || { message: err.message || 'Rate calculator failed' };
    return rejectWithValue(data);
  }
});

const initialState = {
  loading: false,
  error: null,
  data: null,
  multi: null,
  ratesLoading: false,
  ratesError: null,
  rates: null
};

const ratesSlice = createSlice({
  name: 'rates',
  initialState,
  reducers: {
    resetRates(state) {
      state.loading = false;
      state.error = null;
      state.data = null;
      state.multi = null;
      state.ratesLoading = false;
      state.ratesError = null;
      state.rates = null;
    }
  },
  extraReducers: (b) => {
    b.addCase(fetchRates.pending, (s) => {
      s.ratesLoading = true;
      s.ratesError = null;
      s.rates = null;
    });
    b.addCase(fetchRates.fulfilled, (s, a) => {
      s.ratesLoading = false;
      s.rates = a.payload;
    });
    b.addCase(fetchRates.rejected, (s, a) => {
      s.ratesLoading = false;
      s.ratesError = a.payload || { message: 'Rate fetch failed' };
    });
  }
});

export const { resetRates } = ratesSlice.actions;
export default ratesSlice.reducer;

export const selectRatesLoading = (st) => st.rates?.ratesLoading ?? st.rates?.ratesLoading;
export const selectRatesError = (st) => st.rates?.ratesError ?? st.rates?.ratesError;
export const selectRates = (st) => st.rates?.rates ?? st.rates?.rates;
