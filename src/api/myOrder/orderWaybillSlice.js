// // src/api/myOrder/orderWaybillSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Helper to safely read token
// const getAuthHeader = () => {
//   try {
//     const token = localStorage.getItem('token');
//     return token ? { Authorization: `Bearer ${token}` } : {};
//   } catch (err) {
//     return {};
//   }
// };

// // 🔹 Thunk: GET /order/waybill?orderId=...
// export const fetchWaybillByOrderId = createAsyncThunk('waybill/fetchByOrderId', async ({ orderId }, { rejectWithValue }) => {
//   if (!orderId) {
//     return rejectWithValue({ message: 'OrderId is required' });
//   }

//   try {
//     const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/waybill`, {
//       params: { orderId },
//       headers: {
//         Accept: 'application/json',
//         ...getAuthHeader()
//       },
//       timeout: 20000
//     });

//     const api = res.data ?? {};
//     if (!api.success || !api.data) {
//       return rejectWithValue({
//         message: api.message || 'No waybill data found for this order'
//       });
//     }

//     return api.data; // <- the "data" object from your response
//   } catch (err) {
//     const data = err.response?.data || {
//       message: err.message || 'Network error'
//     };
//     return rejectWithValue(data);
//   }
// });

// /**
//  * Map API waybill "data" object to the `order` shape that WaybillCopy expects.
//  */
// const mapWaybillApiToOrder = (data = {}) => {
//   const header = data.header || {};
//   const from = data.from_shipper || {};
//   const to = data.to_recipient || {};
//   const shipmentInfo = data.shipment_info || {};
//   const invoice = data.invoice_details || {};
//   const boxes = data.boxes_table || {};
//   const paymentColumn = data.payment_column || {};
//   const charges = paymentColumn.charges || {};
//   const footer = data.footer_info || {};

//   // Parse dimension "1 : 10*10*10"
//   let qty = 1;
//   let length = '';
//   let breadth = '';
//   let height = '';
//   if (boxes.dimension_cm) {
//     try {
//       const [qPart, dimPart] = boxes.dimension_cm.split(':').map((s) => s.trim());
//       if (qPart) qty = Number(qPart.split(/\s+/)[0]) || 1;
//       if (dimPart) {
//         const [l, b, h] = dimPart.split('*').map((s) => s.trim());
//         length = l || '';
//         breadth = b || '';
//         height = h || '';
//       }
//     } catch {
//       // ignore parse errors
//     }
//   }

//   const parseRupee = (str) => {
//     if (!str) return 0;
//     const m = String(str).replace(/[^\d.]/g, '');
//     const n = Number(m);
//     return Number.isNaN(n) ? 0 : n;
//   };

//   const shipping_charge = parseRupee(charges.freight_charge);
//   const cod_amount = parseRupee(paymentColumn.cod_amount);
//   const total_amount = typeof invoice.total_invoice_value === 'number' ? invoice.total_invoice_value : parseRupee(charges.grand_total);

//   const dead_weight = boxes.total_weight ? Number(String(boxes.total_weight).replace(/[^\d.]/g, '')) || '' : '';

//   return {
//     id: shipmentInfo.shipper_ref_no || invoice.invoice_no || header.awb_barcode_value,
//     order_id: shipmentInfo.shipper_ref_no || invoice.invoice_no || '',
//     awb_no: invoice.awb_number || header.awb_barcode_value || '',
//     date: header.date || '',
//     time: '',

//     delivery_type: header.courier_logo || 'Express',
//     payment_mode: paymentColumn.payment_mode || 'PREPAID',
//     shipping_charge,
//     cod_amount,
//     total_amount,
//     length,
//     breadth,
//     height,
//     dead_weight,

//     shippingAddress: {
//       full_name: to.name || '',
//       mobile_no: to.phone || '',
//       address: to.address_line || '',
//       city: to.city || '',
//       state: to.state || '',
//       pincode: to.pincode || '',
//       gstin: to.gst_no || ''
//     },
//     pickupAddress: {
//       name: from.name || '',
//       phone: from.phone || '',
//       address: from.address_line || '',
//       city: from.city || '',
//       state: from.state || '',
//       pin: from.pincode || ''
//     },
//     seller: {
//       name: invoice.seller_name_sub || ''
//     },
//     products: [
//       {
//         product_name: boxes.description || 'Item',
//         quantity: qty
//       }
//     ],
//     footerInfo: footer
//   };
// };

// const orderWaybillSlice = createSlice({
//   name: 'orderWaybill',
//   initialState: {
//     loading: false,
//     error: null,
//     raw: null,
//     order: null
//   },
//   reducers: {
//     resetWaybill(state) {
//       state.loading = false;
//       state.error = null;
//       state.raw = null;
//       state.order = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchWaybillByOrderId.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.raw = null;
//         state.order = null;
//       })
//       .addCase(fetchWaybillByOrderId.fulfilled, (state, action) => {
//         state.loading = false;
//         state.raw = action.payload;
//         state.order = mapWaybillApiToOrder(action.payload);
//       })
//       .addCase(fetchWaybillByOrderId.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || action.error?.message || 'Failed to fetch waybill';
//         state.raw = null;
//         state.order = null;
//       });
//   }
// });

// export const { resetWaybill } = orderWaybillSlice.actions;

// // 🔹 Default export = reducer
// export default orderWaybillSlice.reducer;

// src/api/myOrder/orderWaybillSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

/* ------------------ AUTH HEADER ------------------ */
const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

/* ------------------ THUNK ------------------
   GET /order/waybill?orderIds=id1,id2
------------------------------------------------ */
export const fetchWaybillByOrderIds = createAsyncThunk(
  'waybill/fetchByOrderIds',
  async ({ orderIds }, { rejectWithValue }) => {
    if (!orderIds || (Array.isArray(orderIds) && orderIds.length === 0)) {
      return rejectWithValue({ message: 'orderIds is required' });
    }

    // ensure comma-separated string
    const orderIdsParam = Array.isArray(orderIds)
      ? orderIds.join(',')
      : orderIds;

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/order/waybill`,
        {
          params: { orderIds: orderIdsParam },
          headers: {
            Accept: 'application/json',
            ...getAuthHeader()
          },
          timeout: 20000
        }
      );

      const api = res.data ?? {};

      if (!api.success || !api.data) {
        return rejectWithValue({
          message: api.message || 'No waybill data found'
        });
      }

      return api.data; // can be object OR array
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {
          message: err.message || 'Network error'
        }
      );
    }
  }
);

/* ------------------ MAPPER ------------------ */
const mapWaybillApiToOrder = (data = {}) => {
  const header = data.header || {};
  const from = data.from_shipper || {};
  const to = data.to_recipient || {};
  const shipmentInfo = data.shipment_info || {};
  const invoice = data.invoice_details || {};
  const boxes = data.boxes_table || {};
  const paymentColumn = data.payment_column || {};
  const charges = paymentColumn.charges || {};
  const footer = data.footer_info || {};

  // Parse dimension "1 : 10*10*10"
  let qty = 1;
  let length = '';
  let breadth = '';
  let height = '';

  if (boxes.dimension_cm) {
    try {
      const [qPart, dimPart] = boxes.dimension_cm.split(':').map(s => s.trim());
      if (qPart) qty = Number(qPart.split(/\s+/)[0]) || 1;
      if (dimPart) {
        const [l, b, h] = dimPart.split('*').map(s => s.trim());
        length = l || '';
        breadth = b || '';
        height = h || '';
      }
    } catch {}
  }

  const parseRupee = (str) => {
    if (!str) return 0;
    const n = Number(String(str).replace(/[^\d.]/g, ''));
    return Number.isNaN(n) ? 0 : n;
  };

  const shipping_charge = parseRupee(charges.freight_charge);
  const cod_amount = parseRupee(paymentColumn.cod_amount);
  const total_amount =
    typeof invoice.total_invoice_value === 'number'
      ? invoice.total_invoice_value
      : parseRupee(charges.grand_total);

  const dead_weight = boxes.total_weight
    ? Number(String(boxes.total_weight).replace(/[^\d.]/g, '')) || ''
    : '';

  return {
    id: shipmentInfo.shipper_ref_no || invoice.invoice_no || header.awb_barcode_value,
    order_id: shipmentInfo.shipper_ref_no || invoice.invoice_no || '',
    awb_no: invoice.awb_number || header.awb_barcode_value || '',
    date: header.date || '',
    time: '',

    delivery_type: header.courier_logo || 'Express',
    payment_mode: paymentColumn.payment_mode || 'PREPAID',

    shipping_charge,
    cod_amount,
    total_amount,
    length,
    breadth,
    height,
    dead_weight,

    shippingAddress: {
      full_name: to.name || '',
      mobile_no: to.phone || '',
      address: to.address_line || '',
      city: to.city || '',
      state: to.state || '',
      pincode: to.pincode || '',
      gstin: to.gst_no || ''
    },

    pickupAddress: {
      name: from.name || '',
      phone: from.phone || '',
      address: from.address_line || '',
      city: from.city || '',
      state: from.state || '',
      pin: from.pincode || ''
    },

    seller: {
      name: invoice.seller_name_sub || ''
    },

    products: [
      {
        product_name: boxes.description || 'Item',
        quantity: qty
      }
    ],

    footerInfo: footer
  };
};

/* ------------------ SLICE ------------------ */
const orderWaybillSlice = createSlice({
  name: 'orderWaybill',
  initialState: {
    loading: false,
    error: null,
    raw: null,
    order: null
  },
  reducers: {
    resetWaybill(state) {
      state.loading = false;
      state.error = null;
      state.raw = null;
      state.order = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWaybillByOrderIds.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.raw = null;
        state.order = null;
      })
      .addCase(fetchWaybillByOrderIds.fulfilled, (state, action) => {
        state.loading = false;
        state.raw = action.payload;

        // API may return array → take first
        const waybillData = Array.isArray(action.payload)
          ? action.payload[0]
          : action.payload;

        state.order = mapWaybillApiToOrder(waybillData);
      })
      .addCase(fetchWaybillByOrderIds.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          action.error?.message ||
          'Failed to fetch waybill';
        state.raw = null;
        state.order = null;
      });
  }
});

export const { resetWaybill } = orderWaybillSlice.actions;
export default orderWaybillSlice.reducer;
