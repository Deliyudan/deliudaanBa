// src/api/myOrder/invoiceSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return {};
    return { Authorization: `Bearer ${token}` };
  } catch {
    return {};
  }
};

const parseNumber = (v) => {
  if (v === null || v === undefined) return 0;
  const n = Number(String(v).replace(/,/g, '').replace('%', ''));
  return Number.isNaN(n) ? 0 : n;
};

const normalizeInvoiceResponse = (data = {}) => {
  return {
    invoiceNo: data.invoice_no || '',
    invoiceDate: data.invoice_date || '',
    shippingPartner: data.shipping_partner || '',
    deliveryType: data.delivery_mode || '',
    paymentMethod: data.payment_method || '',
    awbNo: data.awb_number || '',

    destination: {
      fullName: data.buyer?.name || '',
      address: data.buyer?.address || '',
      mobile: data.buyer?.mobile || '',
      gstNo: data.buyer?.gst || ''
    },

    seller: {
      fullName: data.seller?.name || '',
      address: data.seller?.address || '',
      mobile: data.seller?.mobile || '',
      gstNo: data.seller?.gst || ''
    },

    items: Array.isArray(data.items)
      ? data.items.map((item) => ({
          sNo: item.s_no,
          productName: item.name,
          qty: item.qty,
          price: parseNumber(item.price),
          cgst: parseNumber(item.cgst),
          sgst: parseNumber(item.sgst),
          total: parseNumber(item.total)
        }))
      : [],

    totals: {
      grandTotal: parseNumber(data.totals?.grand_total),
      codAmount: parseNumber(data.totals?.cod_amount),
      paidAmount: parseNumber(data.totals?.paid_amount)
    },

    // You can fill this from API later if needed
    notes: []
  };
};

// GET /order/invoice?orderIds=...
export const fetchInvoice = createAsyncThunk(
  'invoice/fetchInvoice',
  async ({ orderIds }, { rejectWithValue }) => {
    if (!orderIds || !orderIds.length) {
      return rejectWithValue('Missing orderIds for invoice fetch');
    }

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/order/invoice`,
        {
          params: {
            orderIds: Array.isArray(orderIds)
              ? orderIds.join(',')
              : orderIds
          },
          headers: {
            Accept: 'application/json',
            ...getAuthHeader()
          },
          timeout: 20000
        }
      );

      const api = res.data ?? {};
      if (!api.success) {
        return rejectWithValue(api.message || 'Failed to fetch invoice');
      }

      const rawData = Array.isArray(api.data) ? api.data : [api.data];

      const normalizedInvoices = rawData.map((inv) =>
        normalizeInvoiceResponse(inv)
      );

      return { invoices: normalizedInvoices };
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Failed to fetch invoice';
      return rejectWithValue(msg);
    }
  }
);

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState: {
    loading: false,
    error: null,
    invoices: []
  },
  reducers: {
    resetInvoiceState: (state) => {
      state.loading = false;
      state.error = null;
      state.invoices = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoice.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload?.invoices || [];
      })
      .addCase(fetchInvoice.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || action.error?.message || 'Failed to fetch invoice';
      });
  }
});


export const { resetInvoiceState } = invoiceSlice.actions;
export default invoiceSlice.reducer;
