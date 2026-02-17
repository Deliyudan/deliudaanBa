// // CreateOrderForm.jsx (Step 2) — production-ready, navigates on save and clears draft
// import React, { useEffect, useMemo, useState, useCallback } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import {
//   Typography,
//   Container,
//   Box,
//   Button,
//   TextField,
//   Grid,
//   Paper,
//   CssBaseline,
//   MenuItem,
//   Select,
//   FormControl,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormHelperText,
//   CircularProgress,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import CloseIcon from '@mui/icons-material/Close';
// import AddIcon from '@mui/icons-material/Add';
// import AddPickupLocationDialog from '../../Settings/Pickup/AddPickupLocationDialog';
// import { fetchPickupLocations, clearPickupState } from '../../../store/settings/pickupLocation/pickupLocationSlice';
// import {
//   saveStep2,
//   patchSeller,
//   patchProduct,
//   patchConsignee,
//   selectOrderCreateBody,
//   addProduct,
//   removeProduct,
//   updateProductField,
//   setPickupPincode,
//   setDeliverPincode,
//   clearDraft
// } from '../../../api/newOrder/orderDraftSlice';
// import { generateOrderId } from '../../../api/newOrder/createOrderSlice';
// import { saveOrder } from '../../../api/newOrder/saveOrderSlice';

// const Section = ({ title, children }) => (
//   <Paper elevation={1} sx={{ p: 3, mb: 3, mt: 1 }}>
//     <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
//       {title}
//     </Typography>
//     {children}
//   </Paper>
// );

// const Label = ({ text, required }) => (
//   <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
//     {text}{' '}
//     {required && (
//       <Box component="span" sx={{ color: 'error.main' }}>
//         *
//       </Box>
//     )}
//   </Typography>
// );

// // small helpers
// const trim = (v) => (v == null ? '' : String(v)).trim();
// const isPhone = (v) => /^\d{10}$/.test((v || '').trim());
// const isMoney = (v) => /^\d+(\.\d{1,2})?$/.test(String(v == null ? '' : v).trim());

// export default function CreateOrderForm({ setActiveStep, activeStep }) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // draft + selectors
//   const draft = useSelector((s) => s.orderDraft || {});
//   const { orderId = '', pickupPoint = '', deliveryMode = '', seller = {}, product = {}, products = [], consignee = {} } = draft;

//   const { locations, loading: pickupLoading, error: pickupError } = useSelector((s) => s.pickup || {});
//   const createState = useSelector((s) => s.createOrder || {});
//   const saveState = useSelector((s) => s.saveOrder || { loading: false, error: null, data: null });
//   const body = useSelector(selectOrderCreateBody);

//   // UI state
//   const [pincodeQuery, setPincodeQuery] = useState('');
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [openCreatePickup, setOpenCreatePickup] = useState(false);
//   const [errors, setErrors] = useState({});

//   // Order ID local state
//   const [generating, setGenerating] = useState(false);
//   const [orderIdError, setOrderIdError] = useState('');
//   const [showGeneratedSnackbar, setShowGeneratedSnackbar] = useState(false);

//   // other redux-derived
//   const { pickupPincode, deliverPincode } = useSelector((s) => s.orderDraft || {});
//   const { pickupResult, deliverResult } = useSelector((s) => s.checkPostcode || {});

//   // fetch pickup locations
//   useEffect(() => {
//     dispatch(fetchPickupLocations());
//     return () => dispatch(clearPickupState());
//   }, [dispatch]);

//   // derived helpers
//   const filteredPickupPoints = useMemo(
//     () => (locations || []).filter((p) => p.pincode?.toString().includes(pincodeQuery.trim())),
//     [locations, pincodeQuery]
//   );

//   const selectedWarehouse = useMemo(() => (locations || []).find((loc) => loc._id === pickupPoint), [locations, pickupPoint]);
//   const isActive =
//     !!selectedWarehouse && (selectedWarehouse.isDeleted === false || String(selectedWarehouse.status || '').toLowerCase() === 'active');
//   const safeDate = selectedWarehouse?.createdAt
//     ? new Date(selectedWarehouse.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
//     : '-';

//   // small dispatch helpers
//   const onChangePickup = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setPickupPincode(digits));
//   };

//   const onChangeDeliver = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setDeliverPincode(digits));
//   };

//   // const onOrderIdManual = (e) => {
//   //   // not allowed in production flow, but kept for backwards compatibility
//   //   setOrderIdError('');
//   //   dispatch(saveStep2({ orderId: e.target.value }));
//   // };

//   const onPickupPoint = (e) => dispatch(saveStep2({ pickupPoint: e.target.value }));
//   const onDeliveryMode = (e) => dispatch(saveStep2({ deliveryMode: e.target.value }));

//   const onSeller = (key) => (e) => dispatch(patchSeller({ [key]: e.target.value }));
//   const onProduct = (key) => (e) => dispatch(patchProduct({ [key]: e.target.value }));
//   const onConsignee = (key) => (e) => {
//     const patch = key === 'stateName' ? { state: e.target.value } : { [key]: e.target.value };
//     dispatch(patchConsignee(patch));
//   };

//   const onProductChange = (index, key) => (e) => dispatch(updateProductField({ index, field: key, value: e.target.value }));

//   const subQuantity = (products || []).reduce((sum, p) => sum + Number(p.quantity || 0), 0);
//   const subTotal = (products || []).reduce((sum, p) => {
//     const q = Number(p.quantity || 0);
//     const price = Number(p.productPrice || 0);
//     const gst = Number(p.GST || 0);
//     const subtotal = q * price;
//     const gstAmount = subtotal * (gst / 100);
//     return sum + subtotal + gstAmount;
//   }, 0);

//   // validators
//   const validateProduct = (p = {}) => {
//     const errs = {};
//     if (!trim(p.productDetail)) errs.productDetail = 'Required';
//     if (!trim(p.productPrice)) errs.productPrice = 'Required';
//     else if (!isMoney(p.productPrice)) errs.productPrice = 'Use 123 or 123.45';
//     if (!trim(p.invoiceNumber)) errs.productInvoiceNumber = 'Required';
//     return errs;
//   };

//   const validate = () => {
//     const errs = {};
//     if (!trim(pickupPoint)) errs.pickupPoint = 'Select a warehouse';
//     if (!trim(deliveryMode)) errs.deliveryMode = 'Select a delivery mode';
//     if (!trim(seller.sellerName)) errs.sellerName = 'Seller name is required';
//     if (!trim(seller.sellerAddress)) {
//       errs.sellerAddress = 'Seller address is required';
//     } else if (trim(seller.sellerAddress).length < 18) {
//       errs.sellerAddress = 'Minimum 18 characters required';
//     }
//     if (!trim(seller.sellerMobileNumber)) errs.sellerMobileNumber = 'Mobile number is required';
//     else if (!isPhone(seller.sellerMobileNumber)) errs.sellerMobileNumber = 'Enter a valid 10-digit number';
//     if (!trim(seller.businessName)) errs.businessName = 'Business name is required';
//     if (!trim(seller.invoiceNumber)) errs.sellerInvoiceNumber = 'Invoice number is required';

//     // legacy single-product validation
//     if (!trim(product.productDetail)) errs.productDetail = 'Product detail is required';
//     if (!trim(product.productPrice)) errs.productPrice = 'Product price is required';
//     else if (!isMoney(product.productPrice)) errs.productPrice = 'Use 123 or 123.45';
//     if (!trim(product.invoiceNumber)) errs.productInvoiceNumber = 'Invoice number is required';

//     if (!trim(consignee.customerName)) errs.customerName = 'Customer name is required';
//     if (!trim(consignee.phoneNumber)) errs.phoneNumber = 'Phone number is required';
//     else if (!isPhone(consignee.phoneNumber)) errs.phoneNumber = 'Enter a valid 10-digit number';
//     if (!trim(consignee.address)) {
//       errs.address = 'Address is required';
//     } else if (trim(consignee.address).length < 18) {
//       errs.address = 'Minimum 18 characters required';
//     }

//     if (!trim(consignee.city)) errs.city = 'City is required';
//     if (!trim(consignee.state)) errs.state = 'State is required';

//     setErrors(errs);
//     return errs;
//   };

//   // auto-generate an Order ID when component mounts (only if none in draft)
//   const generateAndSaveOrderId = useCallback(async () => {
//     setOrderIdError('');
//     setGenerating(true);
//     try {
//       const payload = await dispatch(generateOrderId()).unwrap();
//       const generated = payload?.data?.orderId ?? null;
//       if (!generated) {
//         throw new Error(payload?.message || 'No orderId returned');
//       }
//       // persist into draft
//       dispatch(saveStep2({ orderId: generated }));
//       // best-effort copy to clipboard
//       try {
//         await navigator.clipboard.writeText(generated);
//       } catch {
//         // ignore copy failure
//       }
//       setShowGeneratedSnackbar(true);
//     } catch (err) {
//       const msg = err?.message || 'Failed to generate order ID';
//       setOrderIdError(msg);
//       console.error('generateOrderId error', err);
//     } finally {
//       setGenerating(false);
//     }
//   }, [dispatch]);

//   useEffect(() => {
//     if (!orderId) {
//       generateAndSaveOrderId();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []); // run once on mount

//   /**
//    * handleSave
//    * - validates current step
//    * - builds a safe payload using selectOrderCreateBody + draft products
//    * - coerces numeric fields
//    * - dispatches saveOrder thunk and handles UI feedback
//    * - on success: clear draft and navigate to /shipment/my-order
//    */
//   const handleSave = useCallback(async () => {
//     const errs = validate();
//     if (Object.keys(errs).length) {
//       toast.error('Please fix the highlighted fields.', { position: 'top-right' });
//       return;
//     }

//     try {
//       const safeBody = body || {};

//       // helper: coerce numbers
//       const coerceNumber = (v, fallback = 0) => {
//         if (v === null || v === undefined || v === '') return fallback;
//         const n = Number(v);
//         return Number.isFinite(n) ? n : fallback;
//       };

//       const weightDetails = safeBody.weightDimensionsDetails || {};
//       const modeInvoice = safeBody.modeInvoiceDetails || {};
//       const safeOrderDetails = safeBody.orderDetails || {};

//       // Build items from draft.products (preferred) else fallback
//       const itemsFromDraft = Array.isArray(products)
//         ? products.map((p) => ({
//             productDetail: p.productDetail || '',
//             productPrice: String(p.productPrice ?? ''),
//             HSNCode: p.HSNCode || '',
//             ewaybillNumber: p.ewaybillNumber || '',
//             invoiceNumber: p.invoiceNumber || '',
//             SGST: p.SGST || '',
//             codAmount: p.cod_amount ?? p.codAmount ?? '',
//             GST: p.GST ?? ''
//           }))
//         : [];

//       const itemsFromBody = (safeBody.otherDetails && safeBody.otherDetails.items) || [];
//       const items = itemsFromDraft.length > 0 ? itemsFromDraft : itemsFromBody;

//       const otherDetailsFromBody = safeBody.otherDetails || {};
//       const otherDetails = {
//         items,
//         quantity:
//           String(
//             otherDetailsFromBody.quantity || (Array.isArray(products) ? products.reduce((s, it) => s + Number(it.quantity || 0), 0) : 0)
//           ) || '0',
//         grandTotal: String(otherDetailsFromBody.grandTotal || (subTotal ? String(subTotal) : '0'))
//       };

//       const payload = {
//         pickupDestinationDetails: {
//           pickupPincode: String(safeBody.pickupDestinationDetails?.pickupPincode || pickupPincode || ''),
//           destinationPincode: String(safeBody.pickupDestinationDetails?.destinationPincode || deliverPincode || '')
//         },
//         weightDimensionsDetails: {
//           weight: coerceNumber(weightDetails.weight, 0),
//           quantity: coerceNumber(weightDetails.quantity, 1),
//           length: coerceNumber(weightDetails.length, 0),
//           width: coerceNumber(weightDetails.width, 0),
//           height: coerceNumber(weightDetails.height, 0),
//           volumetricWeight: coerceNumber(weightDetails.volumetricWeight, 0),
//           applicableWeight: coerceNumber(weightDetails.applicableWeight, 0)
//         },
//         modeInvoiceDetails: {
//           payment_mode: String(modeInvoice.payment_mode || modeInvoice.payment_mode || 'Prepaid'),
//           payment_amount: coerceNumber(modeInvoice.payment_amount, 0),
//           transactionId: String(modeInvoice.transactionId || ''),
//           insurance: Boolean(modeInvoice.insurance)
//         },
//         orderDetails: {
//           orderId: String(safeOrderDetails.orderId || orderId || '').trim(),
//           pickupPoint: String(safeOrderDetails.pickupPoint || pickupPoint || ''),
//           deliveryMode: String(safeOrderDetails.deliveryMode || deliveryMode || '').toLowerCase()
//         },
//         sellerDetails: {
//           sellerName: seller.sellerName || safeBody.sellerDetails?.sellerName || '',
//           sellerAddress: seller.sellerAddress || safeBody.sellerDetails?.sellerAddress || '',
//           sellerGSTIN: seller.sellerGSTIN || safeBody.sellerDetails?.sellerGSTIN || '',
//           sellerMobileNumber: seller.sellerMobileNumber || safeBody.sellerDetails?.sellerMobileNumber || '',
//           businessName: seller.businessName || safeBody.sellerDetails?.businessName || '',
//           invoiceNumber: seller.invoiceNumber || safeBody.sellerDetails?.invoiceNumber || '',
//           ewaybilNumber: seller.ewaybilNumber || safeBody.sellerDetails?.ewaybilNumber || ''
//         },
//         otherDetails,
//         destinationDetails: {
//           consigneeGSTIN: consignee.consigneeGSTIN || safeBody.destinationDetails?.consigneeGSTIN || '',
//           customerName: consignee.customerName || safeBody.destinationDetails?.customerName || '',
//           phoneNumber: consignee.phoneNumber || safeBody.destinationDetails?.phoneNumber || '',
//           alternetPhoneNumber: consignee.alternetPhoneNumber || safeBody.destinationDetails?.alternetPhoneNumber || '',
//           emailAddress: consignee.emailAddress || safeBody.destinationDetails?.emailAddress || '',
//           address: consignee.address || safeBody.destinationDetails?.address || '',
//           city: consignee.city || safeBody.destinationDetails?.city || '',
//           state: consignee.state || safeBody.destinationDetails?.state || '',
//           country: safeBody.destinationDetails?.country || 'India'
//         }
//       };

//       // dispatch saveOrder
//       const res = await dispatch(saveOrder(payload)).unwrap();

//       // show success toast (use server message if present)
//       toast.success(res?.message || 'Order saved successfully', { position: 'top-right' });

//       // --- NEW: clear draft and navigate to my orders page ---
//       try {
//         dispatch(clearDraft()); // reset draft to initial state
//       } catch (err) {
//         // non-blocking: log but continue to navigate
//         console.warn('clearDraft failed', err);
//       }
//       await new Promise((resolve) => setTimeout(resolve, 5000));
//       navigate('/shipment/my-order');
//     } catch (err) {
//       // unwrap error or thrown error
//       const message = err?.message || err?.original?.message || (err?.payload && err.payload.message) || 'Failed to save order';
//       toast.error(message, { position: 'top-right' });
//       console.error('saveOrder error', err);
//     }
//   }, [body, consignee, deliveryMode, dispatch, deliverPincode, orderId, pickupPincode, products, seller, subTotal, navigate]);

//   const handleNext = () => {
//     // const errs = validate();
//     // if (Object.keys(errs).length) {
//     //   toast.error('Please fix the highlighted fields.', { position: 'top-right' });
//     //   return;
//     // }
//     setActiveStep(activeStep + 1);
//   };

//   // small UI: show generated snackbar close
//   const handleCloseGeneratedSnackbar = () => setShowGeneratedSnackbar(false);

//   return (
//     <Box sx={{ bgcolor: '#f6f7fb', minHeight: '100vh' }}>
//       <CssBaseline />
//       <Container maxWidth="lg" sx={{ py: 3 }}>
//         {/* ORDER DETAILS */}
//         <Section title="Order Details">
//           <Grid container spacing={2}>
//             {/* Order ID (auto-generated, read-only) */}
//              <Grid item xs={12} sm={2}>
//               <Label text="Order ID" />
//               <TextField
//                 fullWidth
//                 size="small"
//                 placeholder="Generating..."
//                 value={orderId || ''}
//                 InputProps={{
//                   readOnly: true,
//                   endAdornment: generating ? <CircularProgress size={18} /> : null
//                 }}
//                 error={!!orderIdError}
//                 helperText={orderIdError || ' '}
//               />
//             </Grid>

//             {/* <Grid item xs={12} sm={2}>
//               <Label text="Order ID" required />
//               <TextField variant="outlined" size="small" value={orderId} onChange={onOrderIdManual} />
//             </Grid> */}

//             {/* Pincode */}
//             <Grid item xs={12} sm={2}>
//               <Label text="Pin Code" required />
//               <TextField
//                 required
//                 variant="outlined"
//                 size="small"
//                 placeholder="Search by Pincode"
//                 value={pincodeQuery}
//                 onChange={(e) => {
//                   const raw = String(e.target.value || '');
//                   const digits = raw.replace(/\D/g, '').slice(0, 6);
//                   setPincodeQuery(digits);
//                   onChangePickup(digits);
//                 }}
//                 fullWidth
//                 inputProps={{
//                   inputMode: 'numeric',
//                   pattern: '[0-9]*',
//                   maxLength: 6
//                 }}
//               />
//             </Grid>

//             {/* Select Warehouse + Create */}
//             <Grid item xs={12} sm={5}>
//               <Box
//                 sx={{
//                   display: 'flex',
//                   gap: 2,
//                   flexDirection: { xs: 'column', sm: 'row' },
//                   alignItems: 'center',
//                   width: '100%'
//                 }}
//               >
//                 <FormControl
//                   size="small"
//                   error={!!errors.pickupPoint || !pincodeQuery || (pincodeQuery && pincodeQuery.length < 6)}
//                   required
//                   sx={{ flex: 1, minWidth: 0 }}
//                   fullWidth
//                 >
//                   <Label text="Select Warehouse" required />
//                   <Select
//                     value={pickupPoint}
//                     onChange={onPickupPoint}
//                     displayEmpty
//                     disabled={!pincodeQuery || String(pincodeQuery).trim().length !== 6}
//                   >
//                     <MenuItem value="" disabled>
//                       Select...
//                     </MenuItem>

//                     {String(pincodeQuery).trim().length === 6 &&
//                       (filteredPickupPoints || [])
//                         .filter((p) => String(p.pincode || '') === String(pincodeQuery).trim())
//                         .map((p) => (
//                           <MenuItem key={p._id} value={p._id}>
//                             {p.business_name} ({p.pincode})
//                           </MenuItem>
//                         ))}
//                   </Select>

//                   {!pincodeQuery || String(pincodeQuery).trim().length !== 6 ? (
//                     <FormHelperText>Enter a 6-digit pin code to see warehouses</FormHelperText>
//                   ) : !!errors.pickupPoint ? (
//                     <FormHelperText>{errors.pickupPoint}</FormHelperText>
//                   ) : null}
//                 </FormControl>

//                 <Box
//                   sx={{
//                     mt: { xs: 0, sm: 3 },
//                     display: 'flex',
//                     gap: 1,
//                     flexDirection: { xs: 'column', sm: 'row' },
//                     alignItems: 'center',
//                     width: { xs: '100%', sm: 'auto' }
//                   }}
//                 >
//                   {(() => {
//                     const pin = String(pincodeQuery || '').trim();
//                     const isFullPin = pin.length === 6;
//                     const matches = isFullPin ? (filteredPickupPoints || []).filter((p) => String(p.pincode || '') === pin) : [];

//                     if (!isFullPin) {
//                       return null;
//                     }

//                     if (matches.length > 0) {
//                       return (
//                         <Button
//                           variant="outlined"
//                           size="small"
//                           onClick={() => setIsViewOpen(true)}
//                           disabled={!pickupPoint}
//                           sx={{ width: { xs: '100%', sm: 'auto' } }}
//                         >
//                           View
//                         </Button>
//                       );
//                     }

//                     return (
//                       <>
//                         <Typography variant="body2" sx={{ color: 'text.secondary', alignSelf: 'center', mr: 1 }}>
//                           No warehouse found
//                         </Typography>

//                         <Button
//                           variant="outlined"
//                           size="small"
//                           onClick={() => setOpenCreatePickup(true)}
//                           sx={{ width: { xs: '100%', sm: 'auto' } }}
//                         >
//                           Create
//                         </Button>
//                       </>
//                     );
//                   })()}

//                   <AddPickupLocationDialog open={openCreatePickup} onClose={() => setOpenCreatePickup(false)} />
//                 </Box>
//               </Box>
//             </Grid>

//             {/* Delivery Mode */}
//             <Grid item xs={12} sm={2}>
//               <Label text="Delivery Mode" required />
//               <FormControl fullWidth size="small" error={!!errors.deliveryMode} required>
//                 <Select value={deliveryMode} onChange={onDeliveryMode} displayEmpty>
//                   <MenuItem value="" disabled>
//                     Select...
//                   </MenuItem>
//                   <MenuItem value="Door to Door">Door to Door</MenuItem>
//                   <MenuItem value="Office to Office">Office to Office</MenuItem>
//                   <MenuItem value="Door to Office">Door to Office</MenuItem>
//                   <MenuItem value="Office to Door">Office to Door</MenuItem>
//                 </Select>
//                 {!!errors.deliveryMode && <FormHelperText>{errors.deliveryMode}</FormHelperText>}
//               </FormControl>
//             </Grid>
//           </Grid>
//         </Section>

//         {/* PICKUP LOCATION DIALOG */}
//         <Dialog open={isViewOpen} onClose={() => setIsViewOpen(false)} maxWidth="xs" fullWidth>
//           <DialogTitle>Pickup Location</DialogTitle>
//           <DialogContent dividers>
//             {pickupLoading && <Box sx={{ py: 4, textAlign: 'center', color: '#999' }}>⏳ Loading pickup location...</Box>}
//             {pickupError && !pickupLoading && <Box sx={{ py: 4, textAlign: 'center', color: 'red' }}>❌ {String(pickupError)}</Box>}
//             {!pickupLoading && !pickupError && !selectedWarehouse && (
//               <Box sx={{ py: 4, textAlign: 'center', color: '#999' }}>No pickup location selected.</Box>
//             )}
//             {!pickupLoading && !pickupError && selectedWarehouse && (
//               <Paper elevation={0} sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: '#f9fafb' }}>
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
//                   <Typography variant="subtitle1" fontWeight={700} sx={{ color: 'primary.main' }}>
//                     {selectedWarehouse.business_name || '-'}
//                   </Typography>
//                   <Typography variant="body2">
//                     <Box component="span" fontWeight={600}>
//                       Name:
//                     </Box>{' '}
//                     {selectedWarehouse.contact_person || '-'}
//                   </Typography>
//                   <Typography variant="body2">
//                     <Box component="span" fontWeight={600}>
//                       Email:
//                     </Box>{' '}
//                     {selectedWarehouse.email || '-'}
//                   </Typography>
//                   <Typography variant="body2">
//                     <Box component="span" fontWeight={600}>
//                       Address:
//                     </Box>{' '}
//                     {[selectedWarehouse.address, selectedWarehouse.city, selectedWarehouse.state].filter(Boolean).join(', ') || '-'}
//                   </Typography>
//                   <Typography variant="body2">
//                     <Box component="span" fontWeight={600}>
//                       Pincode:
//                     </Box>{' '}
//                     {selectedWarehouse.pincode || '-'}
//                   </Typography>
//                   <Typography variant="body2">
//                     <Box component="span" fontWeight={600}>
//                       Created On:
//                     </Box>{' '}
//                     {safeDate}
//                   </Typography>
//                   <Typography
//                     variant="body2"
//                     sx={{
//                       display: 'inline-block',
//                       bgcolor: isActive ? '#ecfdf5' : '#fee2e2',
//                       color: isActive ? '#059669' : '#dc2626',
//                       borderRadius: '12px',
//                       px: 1.2,
//                       py: 0.5,
//                       fontWeight: 600,
//                       maxWidth: 90,
//                       textAlign: 'center'
//                     }}
//                   >
//                     {isActive ? 'Active' : 'Inactive'}
//                   </Typography>
//                 </Box>
//               </Paper>
//             )}
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => setIsViewOpen(false)} variant="contained">
//               Close
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* SELLER */}
//         <Section title="Seller Details">
//           <Grid container spacing={2}>
//             <Grid item xs={12} sm={3}>
//               <Label text="Seller Name" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 value={seller.sellerName || ''}
//                 onChange={onSeller('sellerName')}
//                 error={!!errors.sellerName}
//                 helperText={errors.sellerName || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Label text="Seller Address" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 value={seller.sellerAddress || ''}
//                 onChange={onSeller('sellerAddress')}
//                 error={!!errors.sellerAddress}
//                 helperText={errors.sellerAddress || ' '}
//                 inputProps={{ minLength: 18 }}
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="Seller GSTIN" />
//               <TextField fullWidth size="small" value={seller.sellerGSTIN || ''} onChange={onSeller('sellerGSTIN')} helperText=" " />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="Seller Mobile Number" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 inputProps={{
//                   inputMode: 'numeric',
//                   maxLength: 10
//                 }}
//                 inputMode="numeric"
//                 value={seller.sellerMobileNumber || ''}
//                 onChange={onSeller('sellerMobileNumber')}
//                 error={!!errors.sellerMobileNumber}
//                 helperText={errors.sellerMobileNumber || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={3}>
//               <Label text="Business Name" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 value={seller.businessName || ''}
//                 onChange={onSeller('businessName')}
//                 error={!!errors.businessName}
//                 helperText={errors.businessName || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={3}>
//               <Label text="Invoice Number" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 value={seller.invoiceNumber || ''}
//                 onChange={onSeller('invoiceNumber')}
//                 error={!!errors.sellerInvoiceNumber}
//                 helperText={errors.sellerInvoiceNumber || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="Pin Code" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 inputProps={{
//                   inputMode: 'numeric',
//                   pattern: '[0-9]*',
//                   maxLength: 6
//                 }}
//               />
//             </Grid>
//           </Grid>
//         </Section>

//         {/* PRODUCT */}
//         <Section title="Product Details">
//           <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
//             {(products || []).map((productItem, index) => {
//               const errs = validateProduct(productItem);
//               const quantity = Number(productItem.quantity ?? 0);
//               const price = Number(productItem.productPrice ?? 0);
//               const gstPercent = Number(productItem.GST ?? 0);

//               const subtotal = quantity * price;
//               const gstAmount = subtotal * (gstPercent / 100);
//               const total = subtotal + gstAmount;

//               const parseInputNumber = (raw, { int = false, min = null } = {}) => {
//                 if (raw === '' || raw == null) return '';
//                 const cleaned = String(raw).trim();
//                 const parsed = int ? parseInt(cleaned, 10) : parseFloat(cleaned);
//                 if (!Number.isFinite(parsed)) return '';
//                 let value = parsed;
//                 if (min !== null) value = Math.max(min, parsed);
//                 return int ? String(Math.trunc(value)) : String(value);
//               };

//               return (
//                 <Grid container spacing={2} key={productItem.id || index} sx={{ mb: 1.5 }}>
//                   <Grid item xs={12} sm={2}>
//                     <Label text="Item" required />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       required
//                       value={productItem.productDetail || ''}
//                       onChange={onProductChange(index, 'productDetail')}
//                       error={!!errs.productDetail}
//                       helperText=" "
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={1}>
//                     <Label text="Quantity" required />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       required
//                       inputMode="numeric"
//                       value={productItem.quantity ?? ''}
//                       onChange={(e) => {
//                         const raw = e.target.value;
//                         const v = parseInputNumber(raw, { int: true, min: 1 });
//                         onProductChange(index, 'quantity')({ target: { value: v } });
//                       }}
//                       error={!!errs.quantity}
//                       helperText={errs.quantity ? 'Required' : ' '}
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={1.5}>
//                     <Label text="Item Price" required />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       required
//                       inputMode="decimal"
//                       value={productItem.productPrice ?? ''}
//                       onChange={(e) => {
//                         const raw = e.target.value;
//                         const v = parseInputNumber(raw, { int: false, min: 0 });
//                         onProductChange(index, 'productPrice')({ target: { value: v } });
//                       }}
//                       error={!!errs.productPrice}
//                       helperText={errs.productPrice ? 'Required' : ' '}
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={1.3}>
//                     <Label text="HSN Code" />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       value={productItem.HSNCode || ''}
//                       onChange={onProductChange(index, 'HSNCode')}
//                       helperText=" "
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={1.7}>
//                     <Label text="Invoice Number" required />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       required
//                       value={productItem.invoiceNumber || ''}
//                       onChange={onProductChange(index, 'invoiceNumber')}
//                       error={!!errs.productInvoiceNumber}
//                       helperText={errs.productInvoiceNumber ? 'Required' : ' '}
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={1}>
//                     <Label text="GST %" />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       inputMode="decimal"
//                       value={productItem.GST ?? ''}
//                       onChange={(e) => {
//                         const raw = e.target.value;
//                         const v = parseInputNumber(raw, { int: false, min: 0 });
//                         onProductChange(index, 'GST')({ target: { value: v } });
//                       }}
//                       helperText=" "
//                     />
//                   </Grid>

//                   <Grid item xs={12} sm={2}>
//                     <Label text="Total" required />
//                     <TextField
//                       fullWidth
//                       size="small"
//                       required
//                       value={Number.isFinite(total) && total > 0 ? total : ''}
//                       InputProps={{ readOnly: true }}
//                       helperText={subtotal > 0 ? `Subtotal: ${subtotal}, GST: ${gstAmount.toFixed(2)}` : ' '}
//                     />
//                   </Grid>

//                   {/* Actions row */}
//                   <Grid item xs={12} sm={1} sx={{ display: 'flex', alignItems: 'center' }}>
//                     {index === (products || []).length - 1 ? (
//                       <Button fullWidth variant="contained" onClick={() => dispatch(addProduct())}>
//                         <AddIcon />
//                       </Button>
//                     ) : (
//                       <Button variant="outlined" onClick={() => dispatch(removeProduct(index))}>
//                         <CloseIcon />
//                       </Button>
//                     )}
//                   </Grid>
//                 </Grid>
//               );
//             })}
//             <Box>
//               <Grid container spacing={2} sx={{ mb: 1.5 }}>
//                 <Grid item xs={12} sm={2}>
//                   <Label text="All Quantity" required />
//                   <TextField fullWidth size="small" required value={subQuantity} InputProps={{ readOnly: true }} />
//                 </Grid>
//                 {subTotal >= 50000 && (
//                   <Grid item xs={12} sm={2}>
//                     <Label text="Ewaybill Number" />
//                     <TextField fullWidth size="small" required />
//                   </Grid>
//                 )}
//                 <Grid item xs={12} sm={2}>
//                   <Label text="Grand Total" required />
//                   <TextField
//                     fullWidth
//                     size="small"
//                     required
//                     value={subTotal ? subTotal.toLocaleString('en-IN') : '0'}
//                     InputProps={{ readOnly: true }}
//                   />
//                 </Grid>
//               </Grid>
//             </Box>
//           </Box>
//         </Section>

//         {/* CONSIGNEE */}
//         <Section title="Delivery Details">
//           <Grid container spacing={2}>
//             <Grid item xs={12} sm={2}>
//               <Label text="Customer Name" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 value={consignee.customerName || ''}
//                 onChange={onConsignee('customerName')}
//                 error={!!errors.customerName}
//                 helperText={errors.customerName || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="Business Name" />
//               <TextField
//                 fullWidth
//                 size="small"
//                 value={consignee.businessName || ''}
//                 onChange={onConsignee('businessName')}
//                 helperText=" "
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="Customer Mobile" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 required
//                 inputMode="numeric"
//                 inputProps={{
//                   inputMode: 'numeric',
//                   maxLength: 10
//                 }}
//                 value={consignee.phoneNumber || ''}
//                 onChange={onConsignee('phoneNumber')}
//                 error={!!errors.phoneNumber}
//                 helperText={errors.phoneNumber || ' '}
//               />
//             </Grid>

//             <Grid item xs={12} sm={2}>
//               <Label text="Alternate Mobile" />
//               <TextField
//                 fullWidth
//                 size="small"
//                 inputMode="numeric"
//                 inputProps={{
//                   inputMode: 'numeric',
//                   maxLength: 10
//                 }}
//                 value={consignee.alternetPhoneNumber || ''}
//                 onChange={onConsignee('alternetPhoneNumber')}
//                 error={!!errors.alternetPhoneNumber}
//                 helperText={errors.alternetPhoneNumber || ' '}
//               />
//             </Grid>

//             <Grid item xs={12} sm={3}>
//               <Label text="Email Address" />
//               <TextField
//                 fullWidth
//                 size="small"
//                 value={consignee.emailAddress || ''}
//                 onChange={onConsignee('emailAddress')}
//                 helperText=" "
//               />
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Label text="Address" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 value={consignee.address || ''}
//                 onChange={onConsignee('address')}
//                 error={!!errors.address}
//                 helperText={errors.address || ' '}
//                 inputProps={{ minLength: 18 }}
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="City" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 value={consignee.city || ''}
//                 onChange={onConsignee('city')}
//                 error={!!errors.city}
//                 helperText={errors.city || ' '}
//               />
//             </Grid>
//             <Grid item xs={12} sm={2}>
//               <Label text="State" required />
//               <TextField
//                 fullWidth
//                 size="small"
//                 value={consignee.state || ''}
//                 onChange={onConsignee('state')}
//                 error={!!errors.state}
//                 helperText={errors.state || ' '}
//               />
//             </Grid>

//             <Grid item xs={12} sm={2}>
//               <Label text="Delivery Area Pincode" required />
//               <TextField
//                 variant="outlined"
//                 fullWidth
//                 value={deliverPincode}
//                 size="small"
//                 onChange={(e) => onChangeDeliver(e.target.value)}
//               />
//             </Grid>
//           </Grid>
//         </Section>

//         {/* ACTIONS */}
//         <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
//           <Button
//             variant="contained"
//             onClick={handleSave}
//             disabled={saveState.loading}
//             startIcon={saveState.loading ? <CircularProgress size={16} /> : null}
//           >
//             {saveState.loading ? 'Saving...' : 'Save Order'}
//           </Button>

//           <Button variant="outlined" onClick={handleNext}>
//             Next
//           </Button>
//         </Box>
//       </Container>

//       <ToastContainer position="top-right" />

//       <Snackbar
//         open={showGeneratedSnackbar}
//         autoHideDuration={2200}
//         onClose={handleCloseGeneratedSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert severity="success" onClose={handleCloseGeneratedSnackbar}>
//           Order ID generated
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }

import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Container,
  Box,
  Button,
  TextField,
  Grid,
  Paper,
  CssBaseline,
  MenuItem,
  Select,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormHelperText,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import AddPickupLocationDialog from '../../Settings/Pickup/AddPickupLocationDialog';
import { fetchPickupLocations, clearPickupState } from '../../../store/settings/pickupLocation/pickupLocationSlice';
import {
  saveStep2,
  patchSeller,
  patchProduct,
  patchConsignee,
  selectOrderCreateBody,
  addProduct,
  removeProduct,
  updateProductField,
  setPickupPincode,
  setDeliverPincode,
  clearDraft
} from '../../../api/newOrder/orderDraftSlice';
import { generateOrderId } from '../../../api/newOrder/createOrderSlice';
import { saveOrder } from '../../../api/newOrder/saveOrderSlice';

const Section = ({ title, children }) => (
  <Paper elevation={1} sx={{ p: 3, mb: 3, mt: 1 }}>
    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
      {title}
    </Typography>
    {children}
  </Paper>
);

const Label = ({ text, required }) => (
  <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
    {text}{' '}
    {required && (
      <Box component="span" sx={{ color: 'error.main' }}>
        *
      </Box>
    )}
  </Typography>
);

// small helpers
const trim = (v) => (v == null ? '' : String(v)).trim();
const isPhone = (v) => /^\d{10}$/.test((v || '').trim());
const isMoney = (v) => /^\d+(\.\d{1,2})?$/.test(String(v == null ? '' : v).trim());
const sanitizeDigits = (v) => (v || '').replace(/\D/g, '');
const isPincode = (v) => /^\d{6}$/.test(String(v || '').trim());

export default function CreateOrderForm({ setActiveStep, activeStep }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // draft + selectorss
  const draft = useSelector((s) => s.orderDraft || {});
  const { orderId = '', pickupPoint = '', deliveryMode = '', seller = {}, product = {}, products = [], consignee = {} } = draft;

  const pickupState = useSelector((s) => s.pickupLocations || {});

  const { locations = [], loading: pickupLoading = false, error: pickupError = null } = pickupState;

  const createState = useSelector((s) => s.createOrder || {});
  const saveState = useSelector((s) => s.saveOrder || { loading: false, error: null, data: null });
  const body = useSelector(selectOrderCreateBody);

  // UI state
  const [pincodeQuery, setPincodeQuery] = useState('');
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [openCreatePickup, setOpenCreatePickup] = useState(false);
  const [errors, setErrors] = useState({});

  // extra local state for Seller Pin Code (INIT FROM DRAFT)
  const [sellerPincode, setSellerPincode] = useState(seller.sellerPincode || '');

  // Order ID local state
  const [generating, setGenerating] = useState(false);
  const [orderIdError, setOrderIdError] = useState('');
  const [showGeneratedSnackbar, setShowGeneratedSnackbar] = useState(false);

  // other redux-derived
  const { pickupPincode, deliverPincode } = useSelector((s) => s.orderDraft || {});
  const { pickupResult, deliverResult } = useSelector((s) => s.checkPostcode || {});

  // fetch pickup locations
  useEffect(() => {
    dispatch(fetchPickupLocations());
    return () => dispatch(clearPickupState());
  }, [dispatch]);

  // derived helpers
  const filteredPickupPoints = useMemo(
    () => (locations || []).filter((p) => p.pincode?.toString().includes(pincodeQuery.trim())),
    [locations, pincodeQuery]
  );

  const selectedWarehouse = useMemo(() => (locations || []).find((loc) => loc._id === pickupPoint), [locations, pickupPoint]);
  const isActive =
    !!selectedWarehouse && (selectedWarehouse.isDeleted === false || String(selectedWarehouse.status || '').toLowerCase() === 'active');
  const safeDate = selectedWarehouse?.createdAt
    ? new Date(selectedWarehouse.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : '-';

  // small dispatch helpers
  const onChangePickup = (rawValue) => {
    const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
    dispatch(setPickupPincode(digits));
  };

  const onChangeDeliver = (rawValue) => {
    const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
    dispatch(setDeliverPincode(digits));
  };

  // const onOrderIdManual = (e) => {
  //   // not allowed in production flow, but kept for backwards compatibility
  //   setOrderIdError('');
  //   dispatch(saveStep2({ orderId: e.target.value }));
  // };

  const onPickupPoint = (e) => dispatch(saveStep2({ pickupPoint: e.target.value }));
  const onDeliveryMode = (e) => dispatch(saveStep2({ deliveryMode: e.target.value }));

  const onSeller = (key) => (e) => {
    let value = e.target.value;
    if (key === 'sellerMobileNumber') {
      value = sanitizeDigits(value).slice(0, 10);
    }
    dispatch(patchSeller({ [key]: value }));
  };

  const onProduct = (key) => (e) => dispatch(patchProduct({ [key]: e.target.value }));
  const onConsignee = (key) => (e) => {
    let value = e.target.value;
    if (key === 'stateName') {
      const patch = { state: value };
      dispatch(patchConsignee(patch));
      return;
    }
    if (key === 'phoneNumber' || key === 'alternetPhoneNumber') {
      value = sanitizeDigits(value).slice(0, 10);
    }
    const patch = { [key]: value };
    dispatch(patchConsignee(patch));
  };

  const onProductChange = (index, key) => (e) => dispatch(updateProductField({ index, field: key, value: e.target.value }));

  const generate4DigitHSN = () => Math.floor(1000 + Math.random() * 9000).toString();

  const subQuantity = (products || []).reduce((sum, p) => sum + Number(p.quantity || 0), 0);
  const subTotal = (products || []).reduce((sum, p) => {
    const q = Number(p.quantity || 0);
    const price = Number(p.productPrice || 0);
    const gst = Number(p.GST || 0);
    const subtotal = q * price;
    const gstAmount = subtotal * (gst / 100);
    return sum + subtotal + gstAmount;
  }, 0);

  // validators
  const validateProduct = (p = {}) => {
    const errs = {};
    if (!trim(p.productDetail)) errs.productDetail = 'Required';
    if (!trim(p.productPrice)) errs.productPrice = 'Required';
    else if (!isMoney(p.productPrice)) errs.productPrice = 'Use 123 or 123.45';
    // if (!trim(p.invoiceNumber)) errs.productInvoiceNumber = 'Required';
    return errs;
  };

  const validate = () => {
    const errs = {};
    if (!trim(pickupPoint)) errs.pickupPoint = 'Select a warehouse';
    if (!trim(deliveryMode)) errs.deliveryMode = 'Select a delivery mode';
    if (!trim(seller.sellerName)) errs.sellerName = 'Seller name is required';
    if (!trim(seller.sellerAddress)) {
      errs.sellerAddress = 'Seller address is required';
    } else if (trim(seller.sellerAddress).length < 18) {
      errs.sellerAddress = 'Minimum 18 characters required';
    }
    if (!trim(seller.sellerMobileNumber)) errs.sellerMobileNumber = 'Mobile number is required';
    else if (!isPhone(seller.sellerMobileNumber)) errs.sellerMobileNumber = 'Enter a valid 10-digit number';

    if (!trim(seller.businessName)) {
      errs.businessName = 'Business name is required';
    } else if (!/^[A-Za-z0-9\s&.,'-]+$/.test(trim(seller.businessName))) {
      errs.businessName = 'Enter a valid business name';
    }

    if (!trim(seller.invoiceNumber)) errs.sellerInvoiceNumber = 'Invoice number is required';

    // Seller Pin Code validation
    if (!trim(sellerPincode)) {
      errs.sellerPincode = 'Pincode is required';
    } else if (!isPincode(sellerPincode)) {
      errs.sellerPincode = 'Enter a valid 6-digit pincode';
    }

    // legacy single-product validation
    if (!trim(product.productDetail)) errs.productDetail = 'Product detail is required';
    if (!trim(product.productPrice)) errs.productPrice = 'Product price is required';
    else if (!isMoney(product.productPrice)) errs.productPrice = 'Use 123 or 123.45';
    // if (!trim(product.invoiceNumber)) errs.productInvoiceNumber = 'Invoice number is required';

    if (!trim(consignee.customerName)) errs.customerName = 'Customer name is required';
    if (!trim(consignee.phoneNumber)) errs.phoneNumber = 'Phone number is required';
    else if (!isPhone(consignee.phoneNumber)) errs.phoneNumber = 'Enter a valid 10-digit number';
    if (!trim(consignee.address)) {
      errs.address = 'Address is required';
    } else if (trim(consignee.address).length < 18) {
      errs.address = 'Minimum 18 characters required';
    }

    if (!trim(consignee.city)) errs.city = 'City is required';
    if (!trim(consignee.state)) errs.state = 'State is required';

    // Delivery Area Pincode validation
    if (!trim(deliverPincode)) {
      errs.deliverPincode = 'Delivery pincode is required';
    } else if (!isPincode(deliverPincode)) {
      errs.deliverPincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(errs);
    return errs;
  };

  // auto-generate an Order ID when component mounts (only if none in draft)
  const generateAndSaveOrderId = useCallback(async () => {
    setOrderIdError('');
    setGenerating(true);
    try {
      const payload = await dispatch(generateOrderId()).unwrap();
      const generated = payload?.data?.orderId ?? null;
      if (!generated) {
        throw new Error(payload?.message || 'No orderId returned');
      }
      // persist into draft
      dispatch(saveStep2({ orderId: generated }));
      // best-effort copy to clipboard
      try {
        await navigator.clipboard.writeText(generated);
      } catch {
        // ignore copy failure
      }
      setShowGeneratedSnackbar(true);
    } catch (err) {
      const msg = err?.message || 'Failed to generate order ID';
      setOrderIdError(msg);
      console.error('generateOrderId error', err);
    } finally {
      setGenerating(false);
    }
  }, [dispatch]);

  useEffect(() => {
    if (!orderId) {
      generateAndSaveOrderId();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  /**
   * handleSave
   * - validates current step
   * - builds a safe payload using selectOrderCreateBody + draft products
   * - coerces numeric fields
   * - dispatches saveOrder thunk and handles UI feedback
   * - on success: clear draft and navigate to /shipment/my-order
   */
  const handleSave = useCallback(async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      toast.error('Please fix the highlighted fields.', { position: 'top-right' });
      return;
    }

    try {
      const safeBody = body || {};

      // helper: coerce numbers
      const coerceNumber = (v, fallback = 0) => {
        if (v === null || v === undefined || v === '') return fallback;
        const n = Number(v);
        return Number.isFinite(n) ? n : fallback;
      };

      const weightDetails = safeBody.weightDimensionsDetails || {};
      const modeInvoice = safeBody.modeInvoiceDetails || {};
      const safeOrderDetails = safeBody.orderDetails || {};

      // Build items from draft.products (preferred) else fallback
      const itemsFromDraft = Array.isArray(products)
        ? products.map((p) => ({
          productDetail: p.productDetail || '',
          productPrice: String(p.productPrice ?? ''),

          // ✅ HSN fallback logic
          HSNCode: p.HSNCode && String(p.HSNCode).trim() !== '' ? String(p.HSNCode) : generate4DigitHSN(),

          ewaybillNumber: p.ewaybillNumber || '',
          SGST: p.SGST || '',
          codAmount: p.cod_amount ?? p.codAmount ?? '',
          GST: p.GST ?? ''
        }))
        : [];

      const itemsFromBody = (safeBody.otherDetails && safeBody.otherDetails.items) || [];
      const items = itemsFromDraft.length > 0 ? itemsFromDraft : itemsFromBody;

      const otherDetailsFromBody = safeBody.otherDetails || {};
      const otherDetails = {
        items,
        quantity:
          String(
            otherDetailsFromBody.quantity || (Array.isArray(products) ? products.reduce((s, it) => s + Number(it.quantity || 0), 0) : 0)
          ) || '0',
        grandTotal: String(otherDetailsFromBody.grandTotal || (subTotal ? String(subTotal) : '0'))
      };

      const payload = {
        pickupDestinationDetails: {
          pickupPincode: String(safeBody.pickupDestinationDetails?.pickupPincode || pickupPincode || ''),
          destinationPincode: String(safeBody.pickupDestinationDetails?.destinationPincode || deliverPincode || '')
        },
        weightDimensionsDetails: {
          weight: coerceNumber(weightDetails.weight, 0),
          quantity: coerceNumber(weightDetails.quantity, 1),
          length: coerceNumber(weightDetails.length, 0),
          width: coerceNumber(weightDetails.width, 0),
          height: coerceNumber(weightDetails.height, 0),
          volumetricWeight: coerceNumber(weightDetails.volumetricWeight, 0),
          applicableWeight: coerceNumber(weightDetails.applicableWeight, 0)
        },
        modeInvoiceDetails: {
          payment_mode: String(modeInvoice.payment_mode || 'Prepaid'),
          payment_amount: coerceNumber(modeInvoice.payment_amount, 0),
          transactionId: String(modeInvoice.transactionId || ''),
          insurance: Boolean(modeInvoice.insurance)
        },
        orderDetails: {
          orderId: String(safeOrderDetails.orderId || orderId || '').trim(),
          pickupPoint: String(safeOrderDetails.pickupPoint || pickupPoint || ''),
          deliveryMode: String(safeOrderDetails.deliveryMode || deliveryMode || '').toLowerCase()
        },
        sellerDetails: {
          sellerName: seller.sellerName || safeBody.sellerDetails?.sellerName || '',
          sellerAddress: seller.sellerAddress || safeBody.sellerDetails?.sellerAddress || '',
          sellerGSTIN: seller.sellerGSTIN || safeBody.sellerDetails?.sellerGSTIN || '',
          sellerMobileNumber: seller.sellerMobileNumber || safeBody.sellerDetails?.sellerMobileNumber || '',
          businessName: seller.businessName || safeBody.sellerDetails?.businessName || '',
          invoiceNumber: seller.invoiceNumber || safeBody.sellerDetails?.invoiceNumber || '',
          ewaybilNumber: seller.ewaybilNumber || safeBody.sellerDetails?.ewaybilNumber || ''
        },
        otherDetails,
        destinationDetails: {
          consigneeGSTIN: consignee.consigneeGSTIN || safeBody.destinationDetails?.consigneeGSTIN || '',
          customerName: consignee.customerName || safeBody.destinationDetails?.customerName || '',
          phoneNumber: consignee.phoneNumber || safeBody.destinationDetails?.phoneNumber || '',
          alternetPhoneNumber: consignee.alternetPhoneNumber || safeBody.destinationDetails?.alternetPhoneNumber || '',
          emailAddress: consignee.emailAddress || safeBody.destinationDetails?.emailAddress || '',
          address: consignee.address || safeBody.destinationDetails?.address || '',
          city: consignee.city || safeBody.destinationDetails?.city || '',
          state: consignee.state || safeBody.destinationDetails?.state || '',
          country: safeBody.destinationDetails?.country || 'India'
        },

        // ✅ products attached
        items: itemsFromDraft
      };

      // dispatch saveOrder
      const res = await dispatch(saveOrder(payload)).unwrap();

      // show success toast (use server message if present)
      toast.success(res?.message || 'Order saved successfully', { position: 'top-right' });

      // --- NEW: clear draft and navigate to my orders page ---
      try {
        dispatch(clearDraft()); // reset draft to initial state
      } catch (err) {
        // non-blocking: log but continue to navigate
        console.warn('clearDraft failed', err);
      }
      await new Promise((resolve) => setTimeout(resolve, 5000));
      navigate('/shipment/my-order?status=NewSaveOrder');
    } catch (err) {
      // unwrap error or thrown error
      const message = err?.message || err?.original?.message || (err?.payload && err.payload.message) || 'Failed to save order';
      toast.error(message, { position: 'top-right' });
      console.error('saveOrder error', err);
    }
  }, [body, consignee, deliveryMode, dispatch, deliverPincode, orderId, pickupPincode, products, seller, subTotal, navigate]);

  const handleNext = () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      toast.error('Please fix the highlighted fields.', { position: 'top-right' });
      return;
    }
    setActiveStep(activeStep + 1);
  };

  // small UI: show generated snackbar close
  const handleCloseGeneratedSnackbar = () => setShowGeneratedSnackbar(false);

  return (
    <Box sx={{ bgcolor: '#f6f7fb', minHeight: '100vh' }}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {/* ORDER DETAILS */}
        <Section title="Order Details">
          <Grid container spacing={2}>
            {/* Order ID (auto-generated, read-only) */}
            <Grid item xs={12} sm={2}>
              <Label text="Order ID" />
              <TextField
                fullWidth
                size="small"
                placeholder="Generating..."
                value={orderId || ''}
                InputProps={{
                  readOnly: true,
                  endAdornment: generating ? <CircularProgress size={18} /> : null
                }}
                error={!!orderIdError}
                helperText={orderIdError || ' '}
              />
            </Grid>

            {/* Pincode */}
            <Grid item xs={12} sm={2}>
              <Label text="Pin Code" required />
              <TextField
                required
                variant="outlined"
                size="small"
                placeholder="Search by Pincode"
                value={pincodeQuery}
                onChange={(e) => {
                  const raw = String(e.target.value || '');
                  const digits = raw.replace(/\D/g, '').slice(0, 6);
                  setPincodeQuery(digits);
                  onChangePickup(digits);
                }}
                fullWidth
                inputProps={{
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                  maxLength: 6
                }}
              />
            </Grid>

            {/* Select Warehouse + Create */}
            <Grid item xs={12} sm={5}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                <FormControl
                  size="small"
                  error={!!errors.pickupPoint || !pincodeQuery || (pincodeQuery && pincodeQuery.length < 6)}
                  required
                  sx={{ flex: 1, minWidth: 0 }}
                  fullWidth
                >
                  <Label text="Select Warehouse" required />
                  <Select
                    value={pickupPoint}
                    onChange={onPickupPoint}
                    displayEmpty
                    disabled={!pincodeQuery || String(pincodeQuery).trim().length !== 6}
                  >
                    <MenuItem value="" disabled>
                      Select...
                    </MenuItem>

                    {String(pincodeQuery).trim().length === 6 &&
                      (filteredPickupPoints || [])
                        .filter((p) => String(p.pincode || '') === String(pincodeQuery).trim())
                        .map((p) => (
                          <MenuItem key={p._id} value={p._id}>
                            {p.business_name} ({p.pincode})
                          </MenuItem>
                        ))}
                  </Select>

                  {!pincodeQuery || String(pincodeQuery).trim().length !== 6 ? (
                    <FormHelperText>Enter a 6-digit pin code to see warehouses</FormHelperText>
                  ) : !!errors.pickupPoint ? (
                    <FormHelperText>{errors.pickupPoint}</FormHelperText>
                  ) : null}
                </FormControl>

                <Box
                  sx={{
                    mt: { xs: 0, sm: 3 },
                    display: 'flex',
                    gap: 1,
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'center',
                    width: { xs: '100%', sm: 'auto' }
                  }}
                >
                  {(() => {
                    const pin = String(pincodeQuery || '').trim();
                    const isFullPin = pin.length === 6;
                    const matches = isFullPin ? (filteredPickupPoints || []).filter((p) => String(p.pincode || '') === pin) : [];

                    if (!isFullPin) {
                      return null;
                    }

                    if (matches.length > 0) {
                      return (
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => setIsViewOpen(true)}
                          disabled={!pickupPoint}
                          sx={{ width: { xs: '100%', sm: 'auto' } }}
                        >
                          View
                        </Button>
                      );
                    }

                    return (
                      <>
                        <Typography variant="body2" sx={{ color: 'text.secondary', alignSelf: 'center', mr: 1 }}>
                          No warehouse found
                        </Typography>

                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => setOpenCreatePickup(true)}
                          sx={{ width: { xs: '100%', sm: 'auto' } }}
                        >
                          Create
                        </Button>
                      </>
                    );
                  })()}

                  <AddPickupLocationDialog open={openCreatePickup} onClose={() => setOpenCreatePickup(false)} />
                </Box>
              </Box>
            </Grid>

            {/* Delivery Mode */}
            <Grid item xs={12} sm={2}>
              <Label text="Delivery Mode" required />
              <FormControl fullWidth size="small" error={!!errors.deliveryMode} required>
                <Select value={deliveryMode} onChange={onDeliveryMode} displayEmpty>
                  <MenuItem value="" disabled>
                    Select...
                  </MenuItem>
                  <MenuItem value="Door to Door">Door to Door</MenuItem>
                  <MenuItem value="Office to Office">Office to Office</MenuItem>
                  <MenuItem value="Door to Office">Door to Office</MenuItem>
                  <MenuItem value="Office to Door">Office to Door</MenuItem>
                </Select>
                {!!errors.deliveryMode && <FormHelperText>{errors.deliveryMode}</FormHelperText>}
              </FormControl>
            </Grid>
          </Grid>
        </Section>

        {/* PICKUP LOCATION DIALOG */}
        <Dialog open={isViewOpen} onClose={() => setIsViewOpen(false)} maxWidth="xs" fullWidth>
          <DialogTitle>Pickup Location</DialogTitle>
          <DialogContent dividers>
            {pickupLoading && <Box sx={{ py: 4, textAlign: 'center', color: '#999' }}>⏳ Loading pickup location...</Box>}
            {pickupError && !pickupLoading && <Box sx={{ py: 4, textAlign: 'center', color: 'red' }}>❌ {String(pickupError)}</Box>}
            {!pickupLoading && !pickupError && !selectedWarehouse && (
              <Box sx={{ py: 4, textAlign: 'center', color: '#999' }}>No pickup location selected.</Box>
            )}
            {!pickupLoading && !pickupError && selectedWarehouse && (
              <Paper elevation={0} sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: '#f9fafb' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  <Typography variant="subtitle1" fontWeight={700} sx={{ color: 'primary.main' }}>
                    {selectedWarehouse.business_name || '-'}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" fontWeight={600}>
                      Name:
                    </Box>{' '}
                    {selectedWarehouse.contact_person || '-'}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" fontWeight={600}>
                      Email:
                    </Box>{' '}
                    {selectedWarehouse.email || '-'}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" fontWeight={600}>
                      Address:
                    </Box>{' '}
                    {[selectedWarehouse.address, selectedWarehouse.city, selectedWarehouse.state].filter(Boolean).join(', ') || '-'}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" fontWeight={600}>
                      Pincode:
                    </Box>{' '}
                    {selectedWarehouse.pincode || '-'}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" fontWeight={600}>
                      Created On:
                    </Box>{' '}
                    {safeDate}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      display: 'inline-block',
                      bgcolor: isActive ? '#ecfdf5' : '#fee2e2',
                      color: isActive ? '#059669' : '#dc2626',
                      borderRadius: '12px',
                      px: 1.2,
                      py: 0.5,
                      fontWeight: 600,
                      maxWidth: 90,
                      textAlign: 'center'
                    }}
                  >
                    {isActive ? 'Active' : 'Inactive'}
                  </Typography>
                </Box>
              </Paper>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setIsViewOpen(false)} variant="contained">
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* SELLER */}
        <Section title="Seller Details">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Label text="Seller Name" required />
              <TextField
                fullWidth
                size="small"
                required
                value={seller.sellerName || ''}
                onChange={onSeller('sellerName')}
                error={!!errors.sellerName}
                helperText={errors.sellerName || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Label text="Seller Address" required />
              <TextField
                fullWidth
                size="small"
                required
                value={seller.sellerAddress || ''}
                onChange={onSeller('sellerAddress')}
                error={!!errors.sellerAddress}
                helperText={errors.sellerAddress || ' '}
                inputProps={{ minLength: 18 }}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="Seller GSTIN" />
              <TextField fullWidth size="small" value={seller.sellerGSTIN || ''} onChange={onSeller('sellerGSTIN')} helperText=" " />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="Seller Mobile Number" required />
              <TextField
                fullWidth
                size="small"
                required
                inputProps={{
                  inputMode: 'numeric',
                  maxLength: 10
                }}
                inputMode="numeric"
                value={seller.sellerMobileNumber || ''}
                onChange={onSeller('sellerMobileNumber')}
                error={!!errors.sellerMobileNumber}
                helperText={errors.sellerMobileNumber || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Label text="Business Name" required />
              <TextField
                fullWidth
                size="small"
                required
                value={seller.businessName || ''}
                onChange={onSeller('businessName')}
                error={!!errors.businessName}
                helperText={errors.businessName || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Label text="Invoice Number" required />
              <TextField
                fullWidth
                size="small"
                required
                value={seller.invoiceNumber || ''}
                onChange={onSeller('invoiceNumber')}
                error={errors.sellerInvoiceNumber ? true : false}
                helperText={errors.sellerInvoiceNumber || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="Pin Code" required />
              <TextField
                fullWidth
                size="small"
                required
                value={sellerPincode}
                onChange={(e) => {
                  const digits = sanitizeDigits(e.target.value).slice(0, 6);
                  setSellerPincode(digits);
                  // SEND TO DRAFT
                  dispatch(patchSeller({ sellerPincode: digits }));
                }}
                error={!!errors.sellerPincode}
                helperText={errors.sellerPincode || ' '}
                inputProps={{
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                  maxLength: 6
                }}
              />
            </Grid>
          </Grid>
        </Section>

        {/* PRODUCT */}
        <Section title="Product Details">
          <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
            {(products || []).map((productItem, index) => {
              const errs = validateProduct(productItem);
              const quantity = Number(productItem.quantity ?? 0);
              const price = Number(productItem.productPrice ?? 0);
              const gstPercent = Number(productItem.GST ?? 0);

              const subtotal = quantity * price;
              const gstAmount = subtotal * (gstPercent / 100);
              const total = subtotal + gstAmount;

              const parseInputNumber = (raw, { int = false, min = null } = {}) => {
                if (raw === '' || raw == null) return '';
                const cleaned = String(raw).trim();
                const parsed = int ? parseInt(cleaned, 10) : parseFloat(cleaned);
                if (!Number.isFinite(parsed)) return '';
                let value = parsed;
                if (min !== null) value = Math.max(min, parsed);
                return int ? String(Math.trunc(value)) : String(value);
              };

              return (
                <Grid container spacing={2} key={productItem.id || index} sx={{ mb: 1.5 }}>
                  <Grid item xs={12} sm={2}>
                    <Label text="Item" required />
                    <TextField
                      fullWidth
                      size="small"
                      required
                      value={productItem.productDetail || ''}
                      onChange={onProductChange(index, 'productDetail')}
                      error={!!errs.productDetail}
                      helperText=" "
                    />
                  </Grid>

                  <Grid item xs={12} sm={1}>
                    <Label text="Quantity" required />
                    <TextField
                      fullWidth
                      size="small"
                      required
                      inputMode="numeric"
                      value={productItem.quantity ?? ''}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const v = parseInputNumber(raw, { int: true, min: 1 });
                        onProductChange(index, 'quantity')({ target: { value: v } });
                      }}
                      error={!!errs.quantity}
                      helperText={errs.quantity ? 'Required' : ' '}
                    />
                  </Grid>

                  <Grid item xs={12} sm={1.5}>
                    <Label text="Item Price" required />
                    <TextField
                      fullWidth
                      size="small"
                      required
                      inputMode="decimal"
                      value={productItem.productPrice ?? ''}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const v = parseInputNumber(raw, { int: false, min: 0 });
                        onProductChange(index, 'productPrice')({ target: { value: v } });
                      }}
                      error={!!errs.productPrice}
                      helperText={errs.productPrice ? 'Required' : ' '}
                    />
                  </Grid>

                  <Grid item xs={12} sm={1.3}>
                    <Label text="HSN Code" />
                    <TextField
                      fullWidth
                      size="small"
                      value={productItem.HSNCode || ''}
                      onChange={onProductChange(index, 'HSNCode')}
                      helperText=" "
                    />
                  </Grid>

                  {/* <Grid item xs={12} sm={1.7}>
                    <Label text="Invoice Number" />
                    <TextField
                      fullWidth
                      size="small"
                      value={productItem.invoiceNumber || ''}
                      onChange={onProductChange(index, 'invoiceNumber')}
                    />
                  </Grid> */}

                  <Grid item xs={12} sm={1}>
                    <Label text="GST %" />
                    <TextField
                      fullWidth
                      size="small"
                      inputMode="decimal"
                      value={productItem.GST ?? ''}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const v = parseInputNumber(raw, { int: false, min: 0 });
                        onProductChange(index, 'GST')({ target: { value: v } });
                      }}
                      helperText=" "
                    />
                  </Grid>

                  <Grid item xs={12} sm={2}>
                    <Label text="Total" required />
                    <TextField
                      fullWidth
                      size="small"
                      required
                      value={Number.isFinite(total) && total > 0 ? total : ''}
                      InputProps={{ readOnly: true }}
                      helperText={subtotal > 0 ? `Subtotal: ${subtotal}, GST: ${gstAmount.toFixed(2)}` : ' '}
                    />
                  </Grid>

                  {/* Actions row */}
                  <Grid item xs={12} sm={1} sx={{ display: 'flex', alignItems: 'center' }}>
                    {index === (products || []).length - 1 ? (
                      <Button fullWidth variant="contained" onClick={() => dispatch(addProduct())}>
                        <AddIcon />
                      </Button>
                    ) : (
                      <Button variant="outlined" onClick={() => dispatch(removeProduct(index))}>
                        <CloseIcon />
                      </Button>
                    )}
                  </Grid>
                </Grid>
              );
            })}
            <Box>
              <Grid container spacing={2} sx={{ mb: 1.5 }}>
                <Grid item xs={12} sm={2}>
                  <Label text="All Quantity" required />
                  <TextField fullWidth size="small" required value={subQuantity} InputProps={{ readOnly: true }} />
                </Grid>
                {subTotal >= 50000 && (
                  <Grid item xs={12} sm={2}>
                    <Label text="Ewaybill Number" />
                    <TextField fullWidth size="small" required />
                  </Grid>
                )}
                <Grid item xs={12} sm={2}>
                  <Label text="Grand Total" required />
                  <TextField
                    fullWidth
                    size="small"
                    required
                    value={subTotal ? subTotal.toLocaleString('en-IN') : '0'}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Section>

        {/* CONSIGNEE */}
        <Section title="Delivery Details">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={2}>
              <Label text="Customer Name" required />
              <TextField
                fullWidth
                size="small"
                required
                value={consignee.customerName || ''}
                onChange={onConsignee('customerName')}
                error={!!errors.customerName}
                helperText={errors.customerName || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="Business Name" />
              <TextField
                fullWidth
                size="small"
                value={consignee.businessName || ''}
                onChange={onConsignee('businessName')}
                helperText=" "
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="Customer Mobile" required />
              <TextField
                fullWidth
                size="small"
                required
                inputMode="numeric"
                inputProps={{
                  inputMode: 'numeric',
                  maxLength: 10
                }}
                value={consignee.phoneNumber || ''}
                onChange={onConsignee('phoneNumber')}
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber || ' '}
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <Label text="Alternate Mobile" />
              <TextField
                fullWidth
                size="small"
                inputMode="numeric"
                inputProps={{
                  inputMode: 'numeric',
                  maxLength: 10
                }}
                value={consignee.alternetPhoneNumber || ''}
                onChange={onConsignee('alternetPhoneNumber')}
                error={!!errors.alternetPhoneNumber}
                helperText={errors.alternetPhoneNumber || ' '}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <Label text="Email Address" />
              <TextField
                fullWidth
                size="small"
                value={consignee.emailAddress || ''}
                onChange={onConsignee('emailAddress')}
                helperText=" "
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Label text="Address" required />
              <TextField
                fullWidth
                size="small"
                value={consignee.address || ''}
                onChange={onConsignee('address')}
                error={!!errors.address}
                helperText={errors.address || ' '}
                inputProps={{ minLength: 18 }}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="City" required />
              <TextField
                fullWidth
                size="small"
                value={consignee.city || ''}
                onChange={onConsignee('city')}
                error={!!errors.city}
                helperText={errors.city || ' '}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Label text="State" required />
              <TextField
                fullWidth
                size="small"
                value={consignee.state || ''}
                onChange={onConsignee('state')}
                error={!!errors.state}
                helperText={errors.state || ' '}
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <Label text="Delivery Area Pincode" required />
              <TextField
                variant="outlined"
                fullWidth
                required
                value={deliverPincode}
                size="small"
                onChange={(e) => onChangeDeliver(e.target.value)}
                error={!!errors.deliverPincode}
                helperText={errors.deliverPincode || ' '}
                inputProps={{
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                  maxLength: 6
                }}
              />
            </Grid>
          </Grid>
        </Section>

        {/* ACTIONS */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saveState.loading}
            startIcon={saveState.loading ? <CircularProgress size={16} /> : null}
          >
            {saveState.loading ? 'Saving...' : 'Save Order'}
          </Button>

          <Button variant="outlined" onClick={handleNext}>
            Next
          </Button>
        </Box>
      </Container>

      <ToastContainer position="top-right" />

      <Snackbar
        open={showGeneratedSnackbar}
        autoHideDuration={2200}
        onClose={handleCloseGeneratedSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={handleCloseGeneratedSnackbar}>
          Order ID generated
        </Alert>
      </Snackbar>
    </Box>
  );
}
