// store/order/orderDraftSlice.js
// import { createSlice, createSelector } from '@reduxjs/toolkit';

// /* ---------- Helpers (unchanged) ---------- */
// const emptyPkg = { weight: '', unit: 'gm', qty: '1', length: '', width: '', height: '' };

// const newProduct = () => ({
//   id: String(Date.now()) + Math.random().toString(36).slice(2, 8),
//   productDetail: '',
//   productPrice: '',
//   cod_amount: '',
//   HSNCode: '',
//   ewaybillNumber: '',
//   invoiceNumber: '',
//   SGST: '',
//   CGST: '',
//   quantity: '1', // make quantity explicit
//   GST: ''
// });

// const normalizeProducts = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...newProduct(), ...p })) : [newProduct()]);

// const toBoolFromChoice = (v) => (v === 'yes' ? true : v === 'no' ? false : !!v);

// const computeWeights = (p) => {
//   const L = Number(p?.length || 0);
//   const W = Number(p?.width || 0);
//   const H = Number(p?.height || 0);
//   const raw = Number(p?.weight || 0);
//   const kg = (p?.unit || 'kg') === 'gm' ? raw / 1000 : raw;
//   const volumetric = +((L * W * H) / 5000).toFixed(2);
//   const applicable = Math.max(kg, volumetric);
//   return {
//     weight: String(kg || ''),
//     quantity: String(p?.qty || ''),
//     length: String(L || ''),
//     width: String(W || ''),
//     height: String(H || ''),
//     volumetricWeight: String(volumetric || ''),
//     applicableWeight: String(applicable || '')
//   };
// };

// const normalizePkgs = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...emptyPkg, ...p, unit: p?.unit || 'kg' })) : [{ ...emptyPkg }]);

// /* ---------- Initial state ---------- */
// const initialState = {
//   pickupPincode: '',
//   deliverPincode: '',
//   packages: [emptyPkg],
//   paymentMode: 'Prepaid',
//   paymentAmount: '',
//   transactionId: '',
//   insurance: false,
//   insuranceChoice: '',

//   orderId: '',
//   pickupPoint: '',
//   deliveryType: '',
//   seller: {
//     sellerName: '',
//     sellerAddress: '',
//     sellerGSTIN: '',
//     sellerMobileNumber: '',
//     businessName: '',
//     invoiceNumber: ''
//   },
//   product: {
//     productDetail: '',
//     productPrice: '',
//     cod_amount: '',
//     HSNCode: '',
//     ewaybillNumber: '',
//     invoiceNumber: '',
//     SGST: '',
//     CGST: '',
//     quantity: '1',
//     GST: ''
//   },
//   products: [newProduct()],
//   consignee: {
//     consigneeGSTIN: '',
//     customerName: '',
//     phoneNumber: '',
//     alternetPhoneNumber: '',
//     emailAddress: '',
//     address: '',
//     city: '',
//     state: ''
//   },
//   selectedService: null
// };

// /* ---------- Slice ---------- */
// const orderDraftSlice = createSlice({
//   name: 'orderDraft',
//   initialState,
//   reducers: {
//     // Bulk saves (unchanged)
//     saveStep1(state, action) {
//       const next = { ...action.payload };
//       if (Array.isArray(next.packages)) next.packages = normalizePkgs(next.packages);
//       if (typeof next.insuranceChoice !== 'undefined') {
//         state.insuranceChoice = next.insuranceChoice;
//         state.insurance = toBoolFromChoice(next.insuranceChoice);
//       }
//       if (Array.isArray(next.products)) state.products = normalizeProducts(next.products);
//       Object.assign(state, next);
//     },
//     saveStep2(state, action) {
//       Object.assign(state, action.payload);
//       if (Array.isArray(action.payload.products)) state.products = normalizeProducts(action.payload.products);
//     },
//     saveStep3(state, action) {
//       const next = action.payload || {};
//       if (next.selectedService === null) {
//         state.selectedService = null;
//       } else if (typeof next.selectedService === 'object') {
//         const svc = {
//           provider: String(next.selectedService.provider || '') || '',
//           courier_company_id:
//             typeof next.selectedService.courier_company_id === 'number'
//               ? next.selectedService.courier_company_id
//               : next.selectedService.courier_company_id
//                 ? Number(next.selectedService.courier_company_id)
//                 : null,
//           service_name: String(next.selectedService.service_name || '') || '',
//           cost: typeof next.selectedService.cost === 'number' ? next.selectedService.cost : next.selectedService.cost ? Number(next.selectedService.cost) : 0
//         };
//         state.selectedService = svc;
//       }
//     },

//     // Fine-grained step1
//     setPickupPincode(state, { payload }) {
//       state.pickupPincode = payload ?? '';
//     },
//     setDeliverPincode(state, { payload }) {
//       state.deliverPincode = payload ?? '';
//     },
//     setPaymentMode(state, { payload }) {
//       state.paymentMode = payload || 'Prepaid';
//     },
//     setPaymentAmount(state, { payload }) {
//       state.paymentAmount = payload ?? '';
//     },
//     setTransactionId(state, { payload }) {
//       state.transactionId = payload ?? '';
//     },
//     setInsuranceChoice(state, { payload }) {
//       state.insuranceChoice = payload ?? '';
//       state.insurance = toBoolFromChoice(payload);
//     },

//     // Package reducers
//     addPackage(state) {
//       state.packages.push({ ...emptyPkg });
//     },
//     removePackage(state, { payload: index }) {
//       state.packages = state.packages.filter((_, i) => i !== index);
//       if (state.packages.length === 0) state.packages = [{ ...emptyPkg }];
//     },
//     updatePackageField(state, { payload }) {
//       const { index, field, value } = payload || {};
//       if (index < 0 || index >= state.packages.length) return;
//       const pkg = state.packages[index];
//       if (!pkg.unit && field !== 'unit') pkg.unit = 'kg';
//       pkg[field] = value;
//     },
//     setPackages(state, { payload }) {
//       state.packages = normalizePkgs(payload);
//     },

//     // Step2 patches
//     patchSeller(state, action) {
//       state.seller = { ...state.seller, ...action.payload };
//     },

//     // legacy single product patch
//     patchProduct(state, action) {
//       state.product = { ...state.product, ...action.payload };
//       state.products = state.products || [newProduct()];
//       state.products[0] = { ...state.products[0], ...action.payload };
//     },

//     // Multi-product
//     addProduct(state) {
//       state.products = state.products || [newProduct()];
//       state.products.push(newProduct());
//     },
//     removeProduct(state, { payload: index }) {
//       state.products = state.products || [newProduct()];
//       state.products = state.products.filter((_, i) => i !== index);
//       if (state.products.length === 0) state.products = [newProduct()];
//       state.product = { ...state.product, ...state.products[0] };
//     },
//     updateProductField(state, { payload }) {
//       const { index, field, value } = payload || {};
//       state.products = state.products || [newProduct()];
//       if (index < 0 || index >= state.products.length) return;
//       state.products[index][field] = value;
//       state.product = { ...state.product, ...state.products[0] };
//     },
//     setProducts(state, { payload }) {
//       state.products = normalizeProducts(payload);
//       state.product = { ...state.product, ...state.products[0] };
//     },

//     patchConsignee(state, action) {
//       state.consignee = { ...state.consignee, ...action.payload };
//     },

//     // Step 3 setters
//     setSelectedService(state, { payload }) {
//       if (payload === null) {
//         state.selectedService = null;
//         return;
//       }
//       const svc = {
//         provider: String(payload.provider || '') || '',
//         courier_company_id:
//           typeof payload.courier_company_id === 'number'
//             ? payload.courier_company_id
//             : payload.courier_company_id
//               ? Number(payload.courier_company_id)
//               : null,
//         service_name: String(payload.service_name || '') || '',
//         cost: typeof payload.cost === 'number' ? payload.cost : payload.cost ? Number(payload.cost) : 0
//       };
//       state.selectedService = svc;
//     },
//     patchSelectedService(state, action) {
//       const incoming = action.payload || {};
//       state.selectedService = {
//         provider: String((state.selectedService?.provider ?? incoming.provider) || ''),
//         courier_company_id: incoming.courier_company_id ?? state.selectedService?.courier_company_id ?? null,
//         service_name: String((state.selectedService?.service_name ?? incoming.service_name) || ''),
//         cost:
//           typeof incoming.cost === 'number'
//             ? incoming.cost
//             : typeof state.selectedService?.cost === 'number'
//               ? state.selectedService.cost
//               : incoming.cost
//                 ? Number(incoming.cost)
//                 : 0
//       };
//     },

//     clearSelectedService(state) {
//       state.selectedService = null;
//     },

//     // NEW: setOrderId - used by UI for both typed and generated IDs
//     setOrderId(state, { payload }) {
//       state.orderId = String(payload ?? '');
//     },

//     clearDraft() {
//       return initialState;
//     }
//   }
// });

// /* ---------- Selectors (unchanged except export) ---------- */
// const orderDraftSelector = (state) => state.orderDraft;
// export const selectOrderDraft = orderDraftSelector;

// export const selectOrderCreateBody = createSelector([orderDraftSelector], (d) => {
//   const subQuantity = Array.isArray(d.products) ? d.products.reduce((sum, p) => sum + Number(p.quantity || 0), 0) : 0;
//   const subTotal = Array.isArray(d.products)
//     ? d.products.reduce((sum, p) => {
//         const q = Number(p.quantity || 0);
//         const price = Number(p.productPrice || 0);
//         const gstPercent = Number(p.GST || 0);
//         const subtotal = q * price;
//         const gstAmount = subtotal * (gstPercent / 100);
//         return sum + subtotal + gstAmount;
//       }, 0)
//     : 0;

//   const grand_total = Number(Number(subTotal || 0).toFixed(2));
//   const deliveryMode = String(d.deliveryMode || '');
//   const pkg = d.packages?.length ? computeWeights(d.packages[0]) : computeWeights({});
//   const pkgNoQty = { ...pkg, quantity: 1 };

//   const selectedService = d.selectedService || null;
//   let deliveryType = String(d.deliveryType || '');
//   if (selectedService?.serviceMode === 'E') deliveryType = 'express';
//   else if (selectedService?.serviceMode === 'S') deliveryType = 'surface';
//   else deliveryType = deliveryType ? deliveryType.toLowerCase() : deliveryType;

//   return {
//     pickupDestinationDetails: {
//       pickupPincode: String(d.pickupPincode || ''),
//       destinationPincode: String(d.deliverPincode || '')
//     },
//     weightDimensionsDetails: pkgNoQty,
//     modeInvoiceDetails: {
//       payment_mode: d.paymentMode || 'Prepaid',
//       payment_amount: String(d.paymentAmount || d.product?.productPrice || '0'),
//       transactionId: String(d.transactionId || ''),
//       insurance: !!d.insurance
//     },
//     orderDetails: {
//       orderId: String(d.orderId || ''),
//       pickupPoint: String(d.pickupPoint || ''),
//       deliveryMode,
//       deliveryType
//     },
//     sellerDetails: { ...d.seller },
//     otherDetails: {
//       product: { ...d.product }
//     },
//     destinationDetails: { ...d.consignee },
//     selectedService: selectedService ? { ...selectedService } : null
//   };
// });

// /* ---------- Exports ---------- */
// export const {
//   saveStep1,
//   saveStep2,
//   saveStep3,
//   clearDraft,
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setTransactionId,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   setPackages,
//   patchSeller,
//   patchProduct,
//   patchConsignee,
//   addProduct,
//   removeProduct,
//   updateProductField,
//   setProducts,
//   setSelectedService,
//   patchSelectedService,
//   clearSelectedService,
//   // NEW
//   setOrderId
// } = orderDraftSlice.actions;

// export default orderDraftSlice.reducer;




// import { createSlice, createSelector } from '@reduxjs/toolkit';

// /* ---------- Helpers (unchanged) ---------- */
// const emptyPkg = { weight: '', unit: 'gm', qty: '1', length: '', width: '', height: '' };

// const newProduct = () => ({
//   id: String(Date.now()) + Math.random().toString(36).slice(2, 8),
//   productDetail: '',
//   productPrice: '',
//   cod_amount: '',
//   HSNCode: '',
//   ewaybillNumber: '',
//   invoiceNumber: '',
//   SGST: '',
//   CGST: '',
//   quantity: '1', // make quantity explicit
//   GST: ''
// });

// const normalizeProducts = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...newProduct(), ...p })) : [newProduct()]);

// const toBoolFromChoice = (v) => (v === 'yes' ? true : v === 'no' ? false : !!v);

// const computeWeights = (p) => {
//   const L = Number(p?.length || 0);
//   const W = Number(p?.width || 0);
//   const H = Number(p?.height || 0);
//   const raw = Number(p?.weight || 0);
//   const kg = (p?.unit || 'kg') === 'gm' ? raw / 1000 : raw;
//   const volumetric = +((L * W * H) / 5000).toFixed(2);
//   const applicable = Math.max(kg, volumetric);
//   return {
//     weight: String(kg || ''),
//     quantity: String(p?.qty || ''),
//     length: String(L || ''),
//     width: String(W || ''),
//     height: String(H || ''),
//     volumetricWeight: String(volumetric || ''),
//     applicableWeight: String(applicable || '')
//   };
// };

// const normalizePkgs = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...emptyPkg, ...p, unit: p?.unit || 'kg' })) : [{ ...emptyPkg }]);

// /* ---------- Initial state ---------- */
// const initialState = {
//   pickupPincode: '',
//   deliverPincode: '',
//   packages: [emptyPkg],
//   paymentMode: 'Prepaid',
//   paymentAmount: '',
//   transactionId: '',
//   insurance: false,
//   insuranceChoice: '',

//   orderId: '',
//   pickupPoint: '',
//   deliveryType: '',
//   seller: {
//     sellerName: '',
//     sellerAddress: '',
//     sellerGSTIN: '',
//     sellerMobileNumber: '',
//     businessName: '',
//     invoiceNumber: '',
//     sellerPincode: '' // NEW: seller pin code inside draft
//   },
//   product: {
//     productDetail: '',
//     productPrice: '',
//     cod_amount: '',
//     HSNCode: '',
//     ewaybillNumber: '',
//     invoiceNumber: '',
//     SGST: '',
//     CGST: '',
//     quantity: '1',
//     GST: ''
//   },
//   products: [newProduct()],
//   consignee: {
//     consigneeGSTIN: '',
//     customerName: '',
//     phoneNumber: '',
//     alternetPhoneNumber: '',
//     emailAddress: '',
//     address: '',
//     city: '',
//     state: ''
//   },
//   selectedService: null
// };

// /* ---------- Slice ---------- */
// const orderDraftSlice = createSlice({
//   name: 'orderDraft',
//   initialState,
//   reducers: {
//     // Bulk saves (unchanged)
//     saveStep1(state, action) {
//       const next = { ...action.payload };
//       if (Array.isArray(next.packages)) next.packages = normalizePkgs(next.packages);
//       if (typeof next.insuranceChoice !== 'undefined') {
//         state.insuranceChoice = next.insuranceChoice;
//         state.insurance = toBoolFromChoice(next.insuranceChoice);
//       }
//       if (Array.isArray(next.products)) state.products = normalizeProducts(next.products);
//       Object.assign(state, next);
//     },
//     saveStep2(state, action) {
//       Object.assign(state, action.payload);
//       if (Array.isArray(action.payload.products)) state.products = normalizeProducts(action.payload.products);
//     },
//     saveStep3(state, action) {
//       const next = action.payload || {};
//       if (next.selectedService === null) {
//         state.selectedService = null;
//       } else if (typeof next.selectedService === 'object') {
//         const svc = {
//           provider: String(next.selectedService.provider || '') || '',
//           courier_company_id:
//             typeof next.selectedService.courier_company_id === 'number'
//               ? next.selectedService.courier_company_id
//               : next.selectedService.courier_company_id
//                 ? Number(next.selectedService.courier_company_id)
//                 : null,
//           service_name: String(next.selectedService.service_name || '') || '',
//           cost:
//             typeof next.selectedService.cost === 'number'
//               ? next.selectedService.cost
//               : next.selectedService.cost
//                 ? Number(next.selectedService.cost)
//                 : 0
//         };
//         state.selectedService = svc;
//       }
//     },

//     // Fine-grained step1
//     setPickupPincode(state, { payload }) {
//       state.pickupPincode = payload ?? '';
//     },
//     setDeliverPincode(state, { payload }) {
//       state.deliverPincode = payload ?? '';
//     },
//     setPaymentMode(state, { payload }) {
//       state.paymentMode = payload || 'Prepaid';
//     },
//     setPaymentAmount(state, { payload }) {
//       state.paymentAmount = payload ?? '';
//     },
//     setTransactionId(state, { payload }) {
//       state.transactionId = payload ?? '';
//     },
//     setInsuranceChoice(state, { payload }) {
//       state.insuranceChoice = payload ?? '';
//       state.insurance = toBoolFromChoice(payload);
//     },

//     // Package reducers
//     addPackage(state) {
//       state.packages.push({ ...emptyPkg });
//     },
//     removePackage(state, { payload: index }) {
//       state.packages = state.packages.filter((_, i) => i !== index);
//       if (state.packages.length === 0) state.packages = [{ ...emptyPkg }];
//     },
//     updatePackageField(state, { payload }) {
//       const { index, field, value } = payload || {};
//       if (index < 0 || index >= state.packages.length) return;
//       const pkg = state.packages[index];
//       if (!pkg.unit && field !== 'unit') pkg.unit = 'kg';
//       pkg[field] = value;
//     },
//     setPackages(state, { payload }) {
//       state.packages = normalizePkgs(payload);
//     },

//     // Step2 patches
//     patchSeller(state, action) {
//       state.seller = { ...state.seller, ...action.payload };
//     },

//     // legacy single product patch
//     patchProduct(state, action) {
//       state.product = { ...state.product, ...action.payload };
//       state.products = state.products || [newProduct()];
//       state.products[0] = { ...state.products[0], ...action.payload };
//     },

//     // Multi-product
//     addProduct(state) {
//       state.products = state.products || [newProduct()];
//       state.products.push(newProduct());
//     },
//     removeProduct(state, { payload: index }) {
//       state.products = state.products || [newProduct()];
//       state.products = state.products.filter((_, i) => i !== index);
//       if (state.products.length === 0) state.products = [newProduct()];
//       state.product = { ...state.product, ...state.products[0] };
//     },
//     updateProductField(state, { payload }) {
//       const { index, field, value } = payload || {};
//       state.products = state.products || [newProduct()];
//       if (index < 0 || index >= state.products.length) return;
//       state.products[index][field] = value;
//       state.product = { ...state.product, ...state.products[0] };
//     },
//     setProducts(state, { payload }) {
//       state.products = normalizeProducts(payload);
//       state.product = { ...state.product, ...state.products[0] };
//     },

//     patchConsignee(state, action) {
//       state.consignee = { ...state.consignee, ...action.payload };
//     },

//     // Step 3 setters
//     setSelectedService(state, { payload }) {
//       if (payload === null) {
//         state.selectedService = null;
//         return;
//       }
//       const svc = {
//         provider: String(payload.provider || '') || '',
//         courier_company_id:
//           typeof payload.courier_company_id === 'number'
//             ? payload.courier_company_id
//             : payload.courier_company_id
//               ? Number(payload.courier_company_id)
//               : null,
//         service_name: String(payload.service_name || '') || '',
//         cost: typeof payload.cost === 'number' ? payload.cost : payload.cost ? Number(payload.cost) : 0
//       };
//       state.selectedService = svc;
//     },
//     patchSelectedService(state, action) {
//       const incoming = action.payload || {};
//       state.selectedService = {
//         provider: String((state.selectedService?.provider ?? incoming.provider) || ''),
//         courier_company_id: incoming.courier_company_id ?? state.selectedService?.courier_company_id ?? null,
//         service_name: String((state.selectedService?.service_name ?? incoming.service_name) || ''),
//         cost:
//           typeof incoming.cost === 'number'
//             ? incoming.cost
//             : typeof state.selectedService?.cost === 'number'
//               ? state.selectedService.cost
//               : incoming.cost
//                 ? Number(incoming.cost)
//                 : 0
//       };
//     },

//     clearSelectedService(state) {
//       state.selectedService = null;
//     },

//     // NEW: setOrderId - used by UI for both typed and generated IDs
//     setOrderId(state, { payload }) {
//       state.orderId = String(payload ?? '');
//     },

//     clearDraft() {
//       return initialState;
//     }
//   }
// });

// /* ---------- Selectors (unchanged except export) ---------- */
// const orderDraftSelector = (state) => state.orderDraft;
// export const selectOrderDraft = orderDraftSelector;

// export const selectOrderCreateBody = createSelector([orderDraftSelector], (d) => {
//   const subQuantity = Array.isArray(d.products) ? d.products.reduce((sum, p) => sum + Number(p.quantity || 0), 0) : 0;
//   const subTotal = Array.isArray(d.products)
//     ? d.products.reduce((sum, p) => {
//         const q = Number(p.quantity || 0);
//         const price = Number(p.productPrice || 0);
//         const gstPercent = Number(p.GST || 0);
//         const subtotal = q * price;
//         const gstAmount = subtotal * (gstPercent / 100);
//         return sum + subtotal + gstAmount;
//       }, 0)
//     : 0;

//   const grand_total = Number(Number(subTotal || 0).toFixed(2));
//   const deliveryMode = String(d.deliveryMode || '');
//   const pkg = d.packages?.length ? computeWeights(d.packages[0]) : computeWeights({});
//   const pkgNoQty = { ...pkg, quantity: 1 };

//   const selectedService = d.selectedService || null;
//   let deliveryType = String(d.deliveryType || '');
//   if (selectedService?.serviceMode === 'E') deliveryType = 'express';
//   else if (selectedService?.serviceMode === 'S') deliveryType = 'surface';
//   else deliveryType = deliveryType ? deliveryType.toLowerCase() : deliveryType;

//   return {
//     pickupDestinationDetails: {
//       pickupPincode: String(d.pickupPincode || ''),
//       destinationPincode: String(d.deliverPincode || '')
//     },
//     weightDimensionsDetails: pkgNoQty,
//     modeInvoiceDetails: {
//       payment_mode: d.paymentMode || 'Prepaid',
//       payment_amount: String(d.paymentAmount || d.product?.productPrice || '0'),
//       transactionId: String(d.transactionId || ''),
//       insurance: !!d.insurance
//     },
//     orderDetails: {
//       orderId: String(d.orderId || ''),
//       pickupPoint: String(d.pickupPoint || ''),
//       deliveryMode,
//       deliveryType
//     },
//     sellerDetails: { ...d.seller }, // includes sellerPincode now
//     otherDetails: {
//       product: { ...d.product }
//     },
//     destinationDetails: { ...d.consignee },
//     selectedService: selectedService ? { ...selectedService } : null
//   };
// });

// /* ---------- Exports ---------- */
// export const {
//   saveStep1,
//   saveStep2,
//   saveStep3,
//   clearDraft,
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setTransactionId,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   setPackages,
//   patchSeller,
//   patchProduct,
//   patchConsignee,
//   addProduct,
//   removeProduct,
//   updateProductField,
//   setProducts,
//   setSelectedService,
//   patchSelectedService,
//   clearSelectedService,
//   // NEW
//   setOrderId
// } = orderDraftSlice.actions;

// export default orderDraftSlice.reducer;


import { createSlice, createSelector } from '@reduxjs/toolkit';

/* ---------- Helpers (unchanged) ---------- */
const emptyPkg = { weight: '', unit: 'gm', qty: '1', length: '', width: '', height: '' };

const newProduct = () => ({
  id: String(Date.now()) + Math.random().toString(36).slice(2, 8),
  productDetail: '',
  productPrice: '',
  cod_amount: '',
  HSNCode: '',
  ewaybillNumber: '',
  invoiceNumber: '',
  SGST: '',
  CGST: '',
  quantity: '1', // make quantity explicit
  GST: ''
});

const normalizeProducts = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...newProduct(), ...p })) : [newProduct()]);

const toBoolFromChoice = (v) => (v === 'yes' ? true : v === 'no' ? false : !!v);

const computeWeights = (p) => {
  const L = Number(p?.length || 0);
  const W = Number(p?.width || 0);
  const H = Number(p?.height || 0);
  const raw = Number(p?.weight || 0);
  const kg = (p?.unit || 'kg') === 'gm' ? raw / 1000 : raw;
  const volumetric = +((L * W * H) / 5000).toFixed(2);
  const applicable = Math.max(kg, volumetric);
  return {
    weight: String(kg || ''),
    quantity: String(p?.qty || ''),
    length: String(L || ''),
    width: String(W || ''),
    height: String(H || ''),
    volumetricWeight: String(volumetric || ''),
    applicableWeight: String(applicable || '')
  };
};

const normalizePkgs = (arr) => (Array.isArray(arr) ? arr.map((p) => ({ ...emptyPkg, ...p, unit: p?.unit || 'kg' })) : [{ ...emptyPkg }]);

/* ---------- Initial state ---------- */
const initialState = {
  pickupPincode: '',
  deliverPincode: '',
  packages: [emptyPkg],
  paymentMode: 'Prepaid',
  paymentAmount: '',
  transactionId: '',
  insurance: false,
  insuranceChoice: '',
  channel: '', // ADDED: Channel field
  uploadedImage: null, // ADDED: Uploaded image field

  orderId: '',
  pickupPoint: '',
  deliveryType: '',
  seller: {
    sellerName: '',
    sellerAddress: '',
    sellerGSTIN: '',
    sellerMobileNumber: '',
    businessName: '',
    invoiceNumber: '',
    sellerPincode: '' // NEW: seller pin code inside draft
  },
  product: {
    productDetail: '',
    productPrice: '',
    cod_amount: '',
    HSNCode: '',
    ewaybillNumber: '',
    invoiceNumber: '',
    SGST: '',
    CGST: '',
    quantity: '1',
    GST: ''
  },
  products: [newProduct()],
  consignee: {
    consigneeGSTIN: '',
    customerName: '',
    phoneNumber: '',
    alternetPhoneNumber: '',
    emailAddress: '',
    address: '',
    city: '',
    state: ''
  },
  selectedService: null
};

/* ---------- Slice ---------- */
const orderDraftSlice = createSlice({
  name: 'orderDraft',
  initialState,
  reducers: {
    // Bulk saves (unchanged)
    saveStep1(state, action) {
      const next = { ...action.payload };
      if (Array.isArray(next.packages)) next.packages = normalizePkgs(next.packages);
      if (typeof next.insuranceChoice !== 'undefined') {
        state.insuranceChoice = next.insuranceChoice;
        state.insurance = toBoolFromChoice(next.insuranceChoice);
      }
      if (Array.isArray(next.products)) state.products = normalizeProducts(next.products);
      Object.assign(state, next);
    },
    saveStep2(state, action) {
      Object.assign(state, action.payload);
      if (Array.isArray(action.payload.products)) state.products = normalizeProducts(action.payload.products);
    },
    saveStep3(state, action) {
      const next = action.payload || {};
      if (next.selectedService === null) {
        state.selectedService = null;
      } else if (typeof next.selectedService === 'object') {
        const svc = {
          provider: String(next.selectedService.provider || '') || '',
          courier_company_id:
            typeof next.selectedService.courier_company_id === 'number'
              ? next.selectedService.courier_company_id
              : next.selectedService.courier_company_id
                ? Number(next.selectedService.courier_company_id)
                : null,
          service_name: String(next.selectedService.service_name || '') || '',
          cost:
            typeof next.selectedService.cost === 'number'
              ? next.selectedService.cost
              : next.selectedService.cost
                ? Number(next.selectedService.cost)
                : 0
        };
        state.selectedService = svc;
      }
    },

    // Fine-grained step1
    setPickupPincode(state, { payload }) {
      state.pickupPincode = payload ?? '';
    },
    setDeliverPincode(state, { payload }) {
      state.deliverPincode = payload ?? '';
    },
    setPaymentMode(state, { payload }) {
      state.paymentMode = payload || 'Prepaid';
    },
    setPaymentAmount(state, { payload }) {
      state.paymentAmount = payload ?? '';
    },
    setTransactionId(state, { payload }) {
      state.transactionId = payload ?? '';
    },
    setInsuranceChoice(state, { payload }) {
      state.insuranceChoice = payload ?? '';
      state.insurance = toBoolFromChoice(payload);
    },
    // ADDED: Channel reducer
    setChannel(state, { payload }) {
      state.channel = payload ?? '';
    },
    // ADDED: Uploaded image reducer
    setUploadedImage(state, { payload }) {
      state.uploadedImage = payload;
    },

    // Package reducers
    addPackage(state) {
      state.packages.push({ ...emptyPkg });
    },
    removePackage(state, { payload: index }) {
      state.packages = state.packages.filter((_, i) => i !== index);
      if (state.packages.length === 0) state.packages = [{ ...emptyPkg }];
    },
    updatePackageField(state, { payload }) {
      const { index, field, value } = payload || {};
      if (index < 0 || index >= state.packages.length) return;
      const pkg = state.packages[index];
      if (!pkg.unit && field !== 'unit') pkg.unit = 'kg';
      pkg[field] = value;
    },
    setPackages(state, { payload }) {
      state.packages = normalizePkgs(payload);
    },

    // Step2 patches
    patchSeller(state, action) {
      state.seller = { ...state.seller, ...action.payload };
    },

    // legacy single product patch
    patchProduct(state, action) {
      state.product = { ...state.product, ...action.payload };
      state.products = state.products || [newProduct()];
      state.products[0] = { ...state.products[0], ...action.payload };
    },

    // Multi-product
    addProduct(state) {
      state.products = state.products || [newProduct()];
      state.products.push(newProduct());
    },
    removeProduct(state, { payload: index }) {
      state.products = state.products || [newProduct()];
      state.products = state.products.filter((_, i) => i !== index);
      if (state.products.length === 0) state.products = [newProduct()];
      state.product = { ...state.product, ...state.products[0] };
    },
    updateProductField(state, { payload }) {
      const { index, field, value } = payload || {};
      state.products = state.products || [newProduct()];
      if (index < 0 || index >= state.products.length) return;
      state.products[index][field] = value;
      state.product = { ...state.product, ...state.products[0] };
    },
    setProducts(state, { payload }) {
      state.products = normalizeProducts(payload);
      state.product = { ...state.product, ...state.products[0] };
    },

    patchConsignee(state, action) {
      state.consignee = { ...state.consignee, ...action.payload };
    },

    // Step 3 setters
    setSelectedService(state, { payload }) {
      if (payload === null) {
        state.selectedService = null;
        return;
      }
      const svc = {
        provider: String(payload.provider || '') || '',
        courier_company_id:
          typeof payload.courier_company_id === 'number'
            ? payload.courier_company_id
            : payload.courier_company_id
              ? Number(payload.courier_company_id)
              : null,
        service_name: String(payload.service_name || '') || '',
        cost: typeof payload.cost === 'number' ? payload.cost : payload.cost ? Number(payload.cost) : 0
      };
      state.selectedService = svc;
    },
    patchSelectedService(state, action) {
      const incoming = action.payload || {};
      state.selectedService = {
        provider: String((state.selectedService?.provider ?? incoming.provider) || ''),
        courier_company_id: incoming.courier_company_id ?? state.selectedService?.courier_company_id ?? null,
        service_name: String((state.selectedService?.service_name ?? incoming.service_name) || ''),
        cost:
          typeof incoming.cost === 'number'
            ? incoming.cost
            : typeof state.selectedService?.cost === 'number'
              ? state.selectedService.cost
              : incoming.cost
                ? Number(incoming.cost)
                : 0
      };
    },

    clearSelectedService(state) {
      state.selectedService = null;
    },

    // NEW: setOrderId - used by UI for both typed and generated IDs
    setOrderId(state, { payload }) {
      state.orderId = String(payload ?? '');
    },

    clearDraft() {
      return initialState;
    }
  }
});

/* ---------- Selectors (unchanged except export) ---------- */
const orderDraftSelector = (state) => state.orderDraft;
export const selectOrderDraft = orderDraftSelector;

export const selectOrderCreateBody = createSelector([orderDraftSelector], (d) => {
  const subQuantity = Array.isArray(d.products) ? d.products.reduce((sum, p) => sum + Number(p.quantity || 0), 0) : 0;
  const subTotal = Array.isArray(d.products)
    ? d.products.reduce((sum, p) => {
        const q = Number(p.quantity || 0);
        const price = Number(p.productPrice || 0);
        const gstPercent = Number(p.GST || 0);
        const subtotal = q * price;
        const gstAmount = subtotal * (gstPercent / 100);
        return sum + subtotal + gstAmount;
      }, 0)
    : 0;

  const grand_total = Number(Number(subTotal || 0).toFixed(2));
  const deliveryMode = String(d.deliveryMode || '');
  const pkg = d.packages?.length ? computeWeights(d.packages[0]) : computeWeights({});
  const pkgNoQty = { ...pkg, quantity: 1 };

  const selectedService = d.selectedService || null;
  let deliveryType = String(d.deliveryType || '');
  if (selectedService?.serviceMode === 'E') deliveryType = 'express';
  else if (selectedService?.serviceMode === 'S') deliveryType = 'surface';
  else deliveryType = deliveryType ? deliveryType.toLowerCase() : deliveryType;

  return {
    pickupDestinationDetails: {
      pickupPincode: String(d.pickupPincode || ''),
      destinationPincode: String(d.deliverPincode || '')
    },
    weightDimensionsDetails: pkgNoQty,
    modeInvoiceDetails: {
      payment_mode: d.paymentMode || 'Prepaid',
      payment_amount: String(d.paymentAmount || d.product?.productPrice || '0'),
      transactionId: String(d.transactionId || ''),
      insurance: !!d.insurance,
      channel: String(d.channel || ''), // ADDED: Include channel in API payload
      uploadedImage: d.uploadedImage || null // ADDED: Include uploaded image in API payload
    },
    orderDetails: {
      orderId: String(d.orderId || ''),
      pickupPoint: String(d.pickupPoint || ''),
      deliveryMode,
      deliveryType
    },
    sellerDetails: { ...d.seller }, // includes sellerPincode now
    otherDetails: {
      product: { ...d.product }
    },
    destinationDetails: { ...d.consignee },
    selectedService: selectedService ? { ...selectedService } : null
  };
});

/* ---------- Exports ---------- */
export const {
  saveStep1,
  saveStep2,
  saveStep3,
  clearDraft,
  setPickupPincode,
  setDeliverPincode,
  setPaymentMode,
  setPaymentAmount,
  setTransactionId,
  setInsuranceChoice,
  setChannel, // ADDED: Export setChannel
  setUploadedImage, // ADDED: Export setUploadedImage
  addPackage,
  removePackage,
  updatePackageField,
  setPackages,
  patchSeller,
  patchProduct,
  patchConsignee,
  addProduct,
  removeProduct,
  updateProductField,
  setProducts,
  setSelectedService,
  patchSelectedService,
  clearSelectedService,
  // NEW
  setOrderId
} = orderDraftSlice.actions;

export default orderDraftSlice.reducer;