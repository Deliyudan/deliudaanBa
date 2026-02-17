//  components/orders/CreateOrderForm.jsx
// import React, { useMemo } from 'react';
// import {
//   Box,
//   Grid,
//   TextField,
//   Typography,
//   Select,
//   MenuItem,
//   Button,
//   FormControlLabel,
//   Divider,
//   Chip,
//   IconButton,
//   Radio,
//   RadioGroup,
//   InputAdornment,
//   useMediaQuery
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import CloseIcon from '@mui/icons-material/Close';
// import CheckIcon from '@mui/icons-material/Check';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import {
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   saveStep1
// } from '../../../api/newOrder/orderDraftSlice'; // <-- adjust path if needed

// import { checkPickupPincodeThunk, checkDeliverPincodeThunk } from '../../../api/check-postcode/checkPostcodeSlice'; // <-- adjust path if needed

// const toNum = (v) => Number(v || 0);
// const isSixDigit = (p) => /^\d{6}$/.test(String(p || ''));
// const computeVolumetricKg = ({ length, width, height }) => +((toNum(length) * toNum(width) * toNum(height)) / 5000).toFixed(2);

// export default function CreateOrderForm({ setActiveStep, activeStep }) {
//   const theme = useTheme();
//   const isXs = useMediaQuery(theme.breakpoints.down('sm'));
//   const isSmDown = useMediaQuery(theme.breakpoints.down('md'));
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   // Redux state
//   const { pickupPincode, deliverPincode, packages, paymentMode, paymentAmount, insuranceChoice } = useSelector((s) => s.orderDraft);
//   const { pickupResult, deliverResult } = useSelector((s) => s.checkPostcode);

//   // --- Define onChange handlers that update Redux (these names match your JSX) ---
//   const onChangePickup = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setPickupPincode(digits));
//   };

//   const onChangeDeliver = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setDeliverPincode(digits));
//   };

//   // Serviceability checks
//   const onCheckPickup = () => {
//     if (isSixDigit(pickupPincode)) {
//       dispatch(checkPickupPincodeThunk({ postcode: pickupPincode.trim() }));
//     }
//   };
//   const onCheckDeliver = () => {
//     if (isSixDigit(deliverPincode)) {
//       dispatch(checkDeliverPincodeThunk({ postcode: deliverPincode.trim() }));
//     }
//   };

//   // ... (validation + rest of component unchanged) ...
//   const isPkgValid = (pkg) => {
//     const w = toNum(pkg.weight);
//     const L = toNum(pkg.length);
//     const W = toNum(pkg.width);
//     const H = toNum(pkg.height);
//     const unitOk = pkg.unit === 'gm' || pkg.unit === 'kg';
//     return unitOk && w > 0 && L > 0 && W > 0 && H > 0;
//   };

//   const pickupOk = isSixDigit(pickupPincode) && pickupResult?.status === 'succeeded' && pickupResult?.isDeliverable === true;
//   const deliverOk = isSixDigit(deliverPincode) && deliverResult?.status === 'succeeded' && deliverResult?.isDeliverable === true;
//   const packagesOk = packages.length > 0 && packages.every(isPkgValid);
//   const codOk = paymentMode === 'COD' ? toNum(paymentAmount) > 0 : true;
//   const insurancePicked = insuranceChoice === 'yes' || insuranceChoice === 'no';

//   // const isFormValid = useMemo(
//   //   () => codOk && insurancePicked,
//   //   [codOk, insurancePicked]
//   // );

//   const handleNextClick = () => {
//     // if (!isFormValid) return;
//     dispatch(
//       saveStep1({
//         pickupPincode,
//         deliverPincode,
//         packages,
//         paymentMode,
//         paymentAmount,
//         transactionId: '',
//         insuranceChoice
//       })
//     );
//     setActiveStep(activeStep + 1);
//   };

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #e0e0e0' }}>
//       {/* <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Pickup & Destination Details
//       </Typography>

//        <Grid container spacing={2} sx={{ mb: 2 }}>
//         <Grid item xs={12} sm={6}>
//           <TextField
//             label="Pickup Area Pincode"
//             variant="outlined"
//             fullWidth
//             value={pickupPincode}
//             onChange={(e) => onChangePickup(e.target.value)} // <-- uses the defined function
//             onBlur={onCheckPickup}
//             error={
//               !!pickupPincode &&
//               (!isSixDigit(pickupPincode) || (pickupResult.status === 'succeeded' && pickupResult.isDeliverable === false))
//             }
//             helperText={
//               pickupPincode && !isSixDigit(pickupPincode)
//                 ? 'Enter a valid 6-digit pincode'
//                 : pickupResult.status === 'succeeded' && pickupResult.isDeliverable === false
//                   ? ''
//                   : ''
//             }
//             inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 6 }}
//           />

//           <Box sx={{ mt: 0.5, display: 'flex', gap: 1, alignItems: 'flex-start', flexDirection: 'column' }}>
//             {pickupResult.status === 'loading' && <Typography variant="caption">Checking serviceability…</Typography>}

//             {isSixDigit(pickupPincode) && pickupResult.isDeliverable === false && pickupResult.status === 'succeeded' && (
//               <Chip
//                 icon={<CloseIcon />}
//                 label="Not Deliverable at this Pickup Pincode"
//                 color="error"
//                 variant="filled"
//                 sx={{ fontWeight: 600, color: 'red' }}
//               />
//             )}
//             <Box>
//               {pickupResult.district && (
//                 <Chip icon={<CheckIcon />} label={pickupResult.district} sx={{ fontWeight: 600, color: 'green', mr: 1, mt: 1 }} />
//               )}
//               {pickupResult.stateCode && <Chip label={pickupResult.stateCode} sx={{ fontWeight: 600, color: 'green', mt: 1 }} />}
//             </Box>
//           </Box>
//         </Grid>

//         <Grid item xs={12} sm={6}>
//           <TextField
//             label="Deliver Area Pincode"
//             variant="outlined"
//             fullWidth
//             value={deliverPincode}
//             onChange={(e) => onChangeDeliver(e.target.value)} // <-- uses the defined function
//             onBlur={onCheckDeliver}
//             error={
//               !!deliverPincode &&
//               (!isSixDigit(deliverPincode) || (deliverResult.status === 'succeeded' && deliverResult.isDeliverable === false))
//             }
//             helperText={
//               deliverPincode && !isSixDigit(deliverPincode)
//                 ? 'Enter a valid 6-digit pincode'
//                 : deliverResult.status === 'succeeded' && deliverResult.isDeliverable === false
//                   ? ''
//                   : ''
//             }
//             inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 6 }}
//           />

//           <Box sx={{ mt: 0.5, display: 'flex', gap: 1, alignItems: 'flex-start', flexDirection: 'column' }}>
//             {deliverResult.status === 'loading' && <Typography variant="caption">Checking serviceability…</Typography>}

//             {isSixDigit(deliverPincode) && deliverResult.isDeliverable === false && deliverResult.status === 'succeeded' && (
//               <Chip
//                 icon={<CloseIcon />}
//                 label="Not Deliverable at this destination pincode"
//                 color="error"
//                 variant="filled"
//                 sx={{ fontWeight: 600, color: 'red' }}
//               />
//             )}
//             <Box>
//               {deliverResult.district && (
//                 <Chip icon={<CheckIcon />} label={deliverResult.district} sx={{ fontWeight: 600, color: 'green', mr: 1, mt: 1 }} />
//               )}
//               {deliverResult.stateCode && <Chip label={deliverResult.stateCode} sx={{ fontWeight: 600, color: 'green', mt: 1 }} />}
//             </Box>
//           </Box>
//         </Grid>
//       </Grid> */}

//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Weight & Dimensions (In cm)
//       </Typography>

//       <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
//         {packages.map((pkg, index) => {
//           const volumetric = computeVolumetricKg({
//             length: pkg.length,
//             width: pkg.width,
//             height: pkg.height,
//             // qty: pkg.qty
//           });
//           const actualKg = pkg.unit === 'gm' ? toNum(pkg.weight) / 1000 : toNum(pkg.weight);
//           const applicable = Math.max(actualKg, volumetric);

//           const errs = {
//             weight: !(toNum(pkg.weight) > 0),
//             // qty: !(toNum(pkg.qty) >= 1),
//             length: !(toNum(pkg.length) > 0),
//             width: !(toNum(pkg.width) > 0),
//             height: !(toNum(pkg.height) > 0)
//           };

//           return (
//             <Grid container spacing={2} key={index} sx={{ mb: 1.5 }} size={12}>
//               <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
//                 <TextField
//                   label="Weight"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.weight}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'weight', value: e.target.value }))}
//                   error={errs.weight}
//                   helperText={errs.weight ? 'Required' : ' '}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end" sx={{ minWidth: 56 }}>
//                         <Select
//                           value={pkg.unit || 'gm'}
//                           onChange={(e) => dispatch(updatePackageField({ index, field: 'unit', value: e.target.value }))}
//                           size="small"
//                           sx={{ fontSize: 13 }}
//                         >
//                           <MenuItem value="gm">gm</MenuItem>
//                           <MenuItem value="kg">kg</MenuItem>
//                         </Select>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               </Grid>

//               {/* <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
//                 <TextField
//                   label="Qty"
//                   type="text"
//                   inputMode="numeric"
//                   fullWidth
//                   value={pkg.qty}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'qty', value: e.target.value }))}
//                   error={errs.qty}
//                   helperText={errs.qty ? 'Min 1' : ' '}
//                 />
//               </Grid> */}

//               <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
//                 <TextField
//                   label="Length (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.length}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'length', value: e.target.value }))}
//                   error={errs.length}
//                   helperText={errs.length ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
//                 <TextField
//                   label="Width (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.width}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'width', value: e.target.value }))}
//                   error={errs.width}
//                   helperText={errs.width ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex', alignItems: 'stretch' }}>
//                 <TextField
//                   label="Height (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.height}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'height', value: e.target.value }))}
//                   error={errs.height}
//                   helperText={errs.height ? 'Required' : ' '}
//                 />
//               </Grid>

//               {/* Actions row */}
//               {/* <Grid item size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex', alignItems: 'center' }}>
//                 {index === packages.length - 1 ? (
//                   <Button fullWidth={isSmDown} variant="contained" onClick={() => dispatch(addPackage())}>
//                     + Add More
//                   </Button>
//                 ) : (
//                   <IconButton
//                     color="inherit"
//                     sx={{ bgcolor: 'white', border: '1px solid #ddd' }}
//                     onClick={() => dispatch(removePackage(index))}
//                   >
//                     <CloseIcon />
//                   </IconButton>
//                 )}
//               </Grid> */}

//               <Grid item xs={12}>
//                 <Box
//                   sx={{
//                     mt: 0.5,
//                     p: { xs: 1, sm: 1.25 },
//                     borderRadius: 1.5,
//                     bgcolor: 'rgba(0, 0, 0, 0.06)',
//                     display: 'flex',
//                     gap: 1,
//                     flexWrap: 'wrap',
//                     color: 'black'
//                   }}
//                 >
//                   <Chip sx={{ color: 'black' }} color="default" label={`Volumetric: ${volumetric} kg`} />
//                   <Chip
//                     color="success"
//                     label={
//                       applicable < 1
//                         ? `Applicable: ${(applicable * 1000).toFixed(0)} gm (${applicable.toFixed(2)} kg)`
//                         : `Applicable: ${applicable.toFixed(2)} kg`
//                     }
//                     sx={{ fontWeight: 600, color: 'black' }}
//                   />
//                   <Typography variant="caption" sx={{ color: 'black', opacity: 0.9 }}>
//                     Charged weight is the higher of actual or volumetric.
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>
//           );
//         })}
//       </Box>

//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Mode & Invoice Details
//       </Typography>

//       <Grid container spacing={2}>
//         <Grid item xs={12} md={6}>
//           <Select fullWidth value={paymentMode} onChange={(e) => dispatch(setPaymentMode(e.target.value))}>
//             <MenuItem value="Prepaid">Prepaid</MenuItem>
//             <MenuItem value="COD">COD</MenuItem>
//           </Select>
//         </Grid>

//         {paymentMode === 'COD' && (
//           <Grid item xs={12} md={6}>
//             <TextField
//               label="COD Amount"
//               type="text"
//               inputMode="decimal"
//               fullWidth
//               value={paymentAmount}
//               onChange={(e) => dispatch(setPaymentAmount(e.target.value))}
//               error={!(toNum(paymentAmount) > 0)}
//               helperText={!(toNum(paymentAmount) > 0) ? 'Enter COD amount (> 0)' : ' '}
//             />
//           </Grid>
//         )}
//       </Grid>

//       <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#f5ebf915' }}>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
//             <RadioGroup
//               sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
//               name="insurance"
//               value={insuranceChoice}
//               onChange={(e) => dispatch(setInsuranceChoice(e.target.value))}
//             >
//               <FormControlLabel value="yes" control={<Radio />} label="Yes – Insurance (Carrier's Risk)" />
//               <FormControlLabel value="no" control={<Radio />} label="No – Owner's Risk" />
//             </RadioGroup>
//             {!insuranceChoice && (
//               <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>Please choose an insurance option</Typography>
//             )}
//             <Typography sx={{ fontSize: 10, mt: 1 }}>Insurance may add charges; see pricing details.</Typography>
//           </Grid>
//         </Grid>
//       </Box>

//       <Box
//         sx={{
//           mt: 3,
//           display: 'flex',
//           justifyContent: { xs: 'stretch', sm: 'flex-end' }
//         }}
//       >
//         <Button
//           fullWidth={isSmDown}
//           variant="contained"
//           onClick={handleNextClick}
//           // disabled={!isFormValid}
//           title={'Continue'}
//           // title={!isFormValid ? 'Fill all required fields & pass checks to continue' : 'Continue'}
//         >
//           Next
//         </Button>
//       </Box>
//     </Box>
//   );
// }


// import React, { useMemo, useState } from 'react';
// import {
//   Box,
//   Grid,
//   TextField,
//   Typography,
//   Select,
//   MenuItem,
//   Button,
//   FormControlLabel,
//   Divider,
//   Chip,
//   IconButton,
//   Radio,
//   RadioGroup,
//   InputAdornment,
//   useMediaQuery
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import CloseIcon from '@mui/icons-material/Close';
// import CheckIcon from '@mui/icons-material/Check';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import {
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   saveStep1
// } from '../../../api/newOrder/orderDraftSlice'; // <-- adjust path if needed

// import { checkPickupPincodeThunk, checkDeliverPincodeThunk } from '../../../api/check-postcode/checkPostcodeSlice'; // <-- adjust path if needed

// const toNum = (v) => Number(v || 0);
// const isSixDigit = (p) => /^\d{6}$/.test(String(p || ''));
// const computeVolumetricKg = ({ length, width, height }) => +((toNum(length) * toNum(width) * toNum(height)) / 5000).toFixed(2);

// export default function CreateOrderForm({ setActiveStep, activeStep }) {
//   const theme = useTheme();
//   const isXs = useMediaQuery(theme.breakpoints.down('sm'));
//   const isSmDown = useMediaQuery(theme.breakpoints.down('md'));
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [showErrors, setShowErrors] = useState(false);

//   // Redux state
//   const {
//     pickupPincode = '',
//     deliverPincode = '',
//     packages = [],
//     paymentMode = 'Prepaid',
//     paymentAmount = '',
//     insuranceChoice = ''
//   } = useSelector((s) => s.orderDraft || {});

//   // check-postcode slice may have loading/result structure — guard against undefined
//   const checkPostcode = useSelector((s) => s.checkPostcode || {});
//   const pickupResult = checkPostcode?.pickupResult || {};
//   const deliverResult = checkPostcode?.deliverResult || {};

//   // --- Define onChange handlers that update Redux (these names match your JSX) ---
//   const onChangePickup = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setPickupPincode(digits));
//   };

//   const onChangeDeliver = (rawValue) => {
//     const digits = String(rawValue).replace(/\D/g, '').slice(0, 6);
//     dispatch(setDeliverPincode(digits));
//   };

//   // Serviceability checks
//   const onCheckPickup = () => {
//     if (isSixDigit(pickupPincode)) {
//       dispatch(checkPickupPincodeThunk({ postcode: pickupPincode.trim() }));
//     }
//   };
//   const onCheckDeliver = () => {
//     if (isSixDigit(deliverPincode)) {
//       dispatch(checkDeliverPincodeThunk({ postcode: deliverPincode.trim() }));
//     }
//   };

//   // ----- Validation helpers -----
//   const isPkgValid = (pkg) => {
//     const w = toNum(pkg.weight);
//     const L = toNum(pkg.length);
//     const W = toNum(pkg.width);
//     const H = toNum(pkg.height);
//     const unitOk = pkg.unit === 'gm' || pkg.unit === 'kg';
//     return unitOk && w > 0 && L > 0 && W > 0 && H > 0;
//   };

//   // compute derived booleans with useMemo so they update correctly
//   const pickupOk = useMemo(() => {
//     return isSixDigit(pickupPincode) && pickupResult?.status === 'succeeded' && pickupResult?.isDeliverable === true;
//   }, [pickupPincode, pickupResult]);

//   const deliverOk = useMemo(() => {
//     return isSixDigit(deliverPincode) && deliverResult?.status === 'succeeded' && deliverResult?.isDeliverable === true;
//   }, [deliverPincode, deliverResult]);

//   const packagesOk = useMemo(() => {
//     return Array.isArray(packages) && packages.length > 0 && packages.every(isPkgValid);
//   }, [packages]);

//   const codOk = useMemo(() => {
//     return paymentMode === 'COD' ? toNum(paymentAmount) > 0 : true;
//   }, [paymentMode, paymentAmount]);

//   const insurancePicked = useMemo(() => insuranceChoice === 'yes' || insuranceChoice === 'no', [insuranceChoice]);

//   // final form validity (add or remove requirements as you need)
//   const isFormValid = useMemo(() => {
//     // require pickup/deliver to be checked & serviceable, packages valid, COD valid and insurance chosen
//     return packagesOk && codOk && insurancePicked;
//   }, [packagesOk, codOk, insurancePicked]);

//   const handleNextClick = () => {
//     if (!isFormValid) {
//       // show inline message near button
//       setShowErrors(true);
//       // optional: scroll to top or focus first invalid input
//       return;
//     }
//     setShowErrors(false);

//     dispatch(
//       saveStep1({
//         pickupPincode,
//         deliverPincode,
//         packages,
//         paymentMode,
//         paymentAmount,
//         transactionId: '',
//         insuranceChoice
//       })
//     );
//     setActiveStep(activeStep + 1);
//   };

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #e0e0e0' }}>
//       {/* <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Pickup & Destination Details
//       </Typography>

//        <Grid container spacing={2} sx={{ mb: 2 }}>
//         <Grid item xs={12} sm={6}>
//           <TextField
//             label="Pickup Area Pincode"
//             variant="outlined"
//             fullWidth
//             value={pickupPincode}
//             onChange={(e) => onChangePickup(e.target.value)} // <-- uses the defined function
//             onBlur={onCheckPickup}
//             error={
//               !!pickupPincode &&
//               (!isSixDigit(pickupPincode) || (pickupResult.status === 'succeeded' && pickupResult.isDeliverable === false))
//             }
//             helperText={
//               pickupPincode && !isSixDigit(pickupPincode)
//                 ? 'Enter a valid 6-digit pincode'
//                 : pickupResult.status === 'succeeded' && pickupResult.isDeliverable === false
//                   ? ''
//                   : ''
//             }
//             inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 6 }}
//           />

//           <Box sx={{ mt: 0.5, display: 'flex', gap: 1, alignItems: 'flex-start', flexDirection: 'column' }}>
//             {pickupResult.status === 'loading' && <Typography variant="caption">Checking serviceability…</Typography>}

//             {isSixDigit(pickupPincode) && pickupResult.isDeliverable === false && pickupResult.status === 'succeeded' && (
//               <Chip
//                 icon={<CloseIcon />}
//                 label="Not Deliverable at this Pickup Pincode"
//                 color="error"
//                 variant="filled"
//                 sx={{ fontWeight: 600, color: 'red' }}
//               />
//             )}
//             <Box>
//               {pickupResult.district && (
//                 <Chip icon={<CheckIcon />} label={pickupResult.district} sx={{ fontWeight: 600, color: 'green', mr: 1, mt: 1 }} />
//               )}
//               {pickupResult.stateCode && <Chip label={pickupResult.stateCode} sx={{ fontWeight: 600, color: 'green', mt: 1 }} />}
//             </Box>
//           </Box>
//         </Grid>

//         <Grid item xs={12} sm={6}>
//           <TextField
//             label="Deliver Area Pincode"
//             variant="outlined"
//             fullWidth
//             value={deliverPincode}
//             onChange={(e) => onChangeDeliver(e.target.value)} // <-- uses the defined function
//             onBlur={onCheckDeliver}
//             error={
//               !!deliverPincode &&
//               (!isSixDigit(deliverPincode) || (deliverResult.status === 'succeeded' && deliverResult.isDeliverable === false))
//             }
//             helperText={
//               deliverPincode && !isSixDigit(deliverPincode)
//                 ? 'Enter a valid 6-digit pincode'
//                 : deliverResult.status === 'succeeded' && deliverResult.isDeliverable === false
//                   ? ''
//                   : ''
//             }
//             inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 6 }}
//           />

//           <Box sx={{ mt: 0.5, display: 'flex', gap: 1, alignItems: 'flex-start', flexDirection: 'column' }}>
//             {deliverResult.status === 'loading' && <Typography variant="caption">Checking serviceability…</Typography>}

//             {isSixDigit(deliverPincode) && deliverResult.isDeliverable === false && deliverResult.status === 'succeeded' && (
//               <Chip
//                 icon={<CloseIcon />}
//                 label="Not Deliverable at this destination pincode"
//                 color="error"
//                 variant="filled"
//                 sx={{ fontWeight: 600, color: 'red' }}
//               />
//             )}
//             <Box>
//               {deliverResult.district && (
//                 <Chip icon={<CheckIcon />} label={deliverResult.district} sx={{ fontWeight: 600, color: 'green', mr: 1, mt: 1 }} />
//               )}
//               {deliverResult.stateCode && <Chip label={deliverResult.stateCode} sx={{ fontWeight: 600, color: 'green', mt: 1 }} />}
//             </Box>
//           </Box>
//         </Grid>
//       </Grid> */}

//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Weight & Dimensions (In cm)
//       </Typography>

//       <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
//         {packages.map((pkg, index) => {
//           const volumetric = computeVolumetricKg({
//             length: pkg.length,
//             width: pkg.width,
//             height: pkg.height
//           });
//           const actualKg = pkg.unit === 'gm' ? toNum(pkg.weight) / 1000 : toNum(pkg.weight);
//           const applicable = Math.max(actualKg, volumetric);

//           const errs = {
//             weight: !(toNum(pkg.weight) > 0),
//             length: !(toNum(pkg.length) > 0),
//             width: !(toNum(pkg.width) > 0),
//             height: !(toNum(pkg.height) > 0)
//           };

//           return (
//             <Grid container spacing={2} key={index} sx={{ mb: 1.5 }}>
//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Weight"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.weight}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'weight', value: e.target.value }))}
//                   error={errs.weight}
//                   helperText={errs.weight ? 'Required' : ' '}
//                 InputProps={{
//                   endAdornment: (
//                     <InputAdornment position="end" sx={{ minWidth: 56 }}>
//                       <Select
//                         value={pkg.unit || 'gm'}
//                         onChange={(e) => dispatch(updatePackageField({ index, field: 'unit', value: e.target.value }))}
//                         size="small"
//                         sx={{ fontSize: 13 }}
//                       >
//                         <MenuItem value="gm">gm</MenuItem>
//                         <MenuItem value="kg">kg</MenuItem>
//                       </Select>
//                     </InputAdornment>
//                   )
//                 }}
//                 />
//               </Grid>

//               {/* <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Qty"
//                   type="text"
//                   inputMode="numeric"
//                   fullWidth
//                   value={pkg.qty}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'qty', value: e.target.value }))}
//                   error={errs.qty}
//                   helperText={errs.qty ? 'Min 1' : ' '}
//                 />
//               </Grid> */}

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Length (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.length}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'length', value: e.target.value }))}
//                   error={errs.length}
//                   helperText={errs.length ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Width (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.width}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'width', value: e.target.value }))}
//                   error={errs.width}
//                   helperText={errs.width ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'stretch' }}>
//                 <TextField
//                   label="Height (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.height}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'height', value: e.target.value }))}
//                   error={errs.height}
//                   helperText={errs.height ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Box
//                   sx={{
//                     mt: 0.5,
//                     p: { xs: 1, sm: 1.25 },
//                     borderRadius: 1.5,
//                     bgcolor: 'rgba(0, 0, 0, 0.06)',
//                     display: 'flex',
//                     gap: 1,
//                     flexWrap: 'wrap',
//                     color: 'black'
//                   }}
//                 >
//                   <Chip sx={{ color: 'black' }} color="default" label={`Volumetric: ${volumetric} kg`} />
//                   <Chip
//                     color="success"
//                     label={
//                       applicable < 1
//                         ? `Applicable: ${(applicable * 1000).toFixed(0)} gm (${applicable.toFixed(2)} kg)`
//                         : `Applicable: ${applicable.toFixed(2)} kg`
//                     }
//                     sx={{ fontWeight: 600, color: 'black' }}
//                   />
//                   <Typography variant="caption" sx={{ color: 'black', opacity: 0.9 }}>
//                     Charged weight is the higher of actual or volumetric.
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>
//           );
//         })}
//       </Box>

//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Mode & Invoice Details
//       </Typography>

//       <Grid container spacing={2}>
//         <Grid item xs={12} md={6}>
//           <Select fullWidth value={paymentMode} onChange={(e) => dispatch(setPaymentMode(e.target.value))}>
//             <MenuItem value="Prepaid">Prepaid</MenuItem>
//             <MenuItem value="COD">COD</MenuItem>
//           </Select>
//         </Grid>

//         {paymentMode === 'COD' && (
//           <Grid item xs={12} md={6}>
//             <TextField
//               label="COD Amount"
//               type="text"
//               inputMode="decimal"
//               fullWidth
//               value={paymentAmount}
//               onChange={(e) => dispatch(setPaymentAmount(e.target.value))}
//               error={!(toNum(paymentAmount) > 0)}
//               helperText={!(toNum(paymentAmount) > 0) ? 'Enter COD amount (> 0)' : ' '}
//             />
//           </Grid>
//         )}
//       </Grid>

//       <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#f5ebf915' }}>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
//             <RadioGroup
//               sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
//               name="insurance"
//               value={insuranceChoice}
//               onChange={(e) => dispatch(setInsuranceChoice(e.target.value))}
//             >
//               <FormControlLabel value="yes" control={<Radio />} label="Yes – Insurance (Carrier's Risk)" />
//               <FormControlLabel value="no" control={<Radio />} label="No – Owner's Risk" />
//             </RadioGroup>
//             {!insuranceChoice && (
//               <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>Please choose an insurance option</Typography>
//             )}
//             <Typography sx={{ fontSize: 10, mt: 1 }}>Insurance may add charges; see pricing details.</Typography>
//           </Grid>
//         </Grid>
//       </Box>

//       {/* Show summary error when user tries to continue but form invalid */}
//       {showErrors && !isFormValid && (
//         <Box sx={{ mt: 2 }}>
//           <Typography color="error" variant="body2">
//             Please fix the highlighted fields above and ensure pickup & destination are serviceable before continuing.
//           </Typography>
//           <Box sx={{ mt: 1 }}>
//             <Typography variant="caption" color={pickupOk ? 'success.main' : 'text.secondary'}>
//               Pickup check: {pickupOk ? 'OK' : pickupPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={deliverOk ? 'success.main' : 'text.secondary'}>
//               Destination check: {deliverOk ? 'OK' : deliverPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={packagesOk ? 'success.main' : 'text.secondary'}>
//               Packages: {packagesOk ? 'OK' : 'Fill valid weight & dimensions for all packages'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={codOk ? 'success.main' : 'text.secondary'}>
//               COD amount: {codOk ? 'OK' : 'Enter COD amount greater than 0'}
//             </Typography>
//           </Box>
//         </Box>
//       )}

//       <Box
//         sx={{
//           mt: 3,
//           display: 'flex',
//           justifyContent: { xs: 'stretch', sm: 'flex-end' }
//         }}
//       >
//         <Button
//           fullWidth={isSmDown}
//           variant="contained"
//           onClick={handleNextClick}
//           disabled={!isFormValid}
//           title={!isFormValid ? 'Fill all required fields & pass checks to continue' : 'Continue'}
//         >
//           Next
//         </Button>
//       </Box>
//     </Box>
//   );
// }

// import React, { useMemo, useState, useRef } from 'react';
// import {
//   Box,
//   Grid,
//   TextField,
//   Typography,
//   Select,
//   MenuItem,
//   Button,
//   FormControlLabel,
//   Divider,
//   Chip,
//   IconButton,
//   Radio,
//   RadioGroup,
//   InputAdornment,
//   useMediaQuery,
//   Avatar,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import CloseIcon from '@mui/icons-material/Close';
// import CheckIcon from '@mui/icons-material/Check';
// import AddIcon from '@mui/icons-material/Add';
// import SearchIcon from '@mui/icons-material/Search';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import ImageIcon from '@mui/icons-material/Image';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import {
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   saveStep1,
//   setChannel,
//   setUploadedImage
// } from '../../../api/newOrder/orderDraftSlice';

// import { checkPickupPincodeThunk, checkDeliverPincodeThunk } from '../../../api/check-postcode/checkPostcodeSlice';

// const toNum = (v) => Number(v || 0);
// const isSixDigit = (p) => /^\d{6}$/.test(String(p || ''));
// const computeVolumetricKg = ({ length, width, height }) => +((toNum(length) * toNum(width) * toNum(height)) / 5000).toFixed(2);

// // Channel options data with default options
// const DEFAULT_CHANNELS = [
//   { 
//     value: 'shopify', 
//     label: 'Shopify', 
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
//   },
//   { 
//     value: 'woocommerce', 
//     label: 'Woocommerce', 
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
//   },
//   { 
//     value: 'amazon', 
//     label: 'Amazon', 
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174856.png'
//   },
//   { 
//     value: 'custom', 
//     label: 'Custom', 
//     image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//   },
//   { 
//     value: 'yedishwari', 
//     label: 'yedishwari', 
//     image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//   }
// ];

// export default function CreateOrderForm({ setActiveStep, activeStep }) {
//   const theme = useTheme();
//   const isXs = useMediaQuery(theme.breakpoints.down('sm'));
//   const isSmDown = useMediaQuery(theme.breakpoints.down('md'));
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const fileInputRef = useRef(null);

//   const [showErrors, setShowErrors] = useState(false);
//   const [openChannelDialog, setOpenChannelDialog] = useState(false);
//   const [openCreateChannelDialog, setOpenCreateChannelDialog] = useState(false);
//   const [newChannelName, setNewChannelName] = useState('');
//   const [searchChannel, setSearchChannel] = useState('');
//   const [channels, setChannels] = useState(DEFAULT_CHANNELS);
//   const [defaultPickupLocation, setDefaultPickupLocation] = useState('');
//   const [defaultBrandName, setDefaultBrandName] = useState('');

//   // Redux state - ADDED channel and uploadedImage
//   const {
//     pickupPincode = '',
//     deliverPincode = '',
//     packages = [],
//     paymentMode = 'Prepaid',
//     paymentAmount = '',
//     insuranceChoice = '',
//     channel = '',
//     uploadedImage = null
//   } = useSelector((s) => s.orderDraft || {});

//   // check-postcode slice may have loading/result structure — guard against undefined
//   const checkPostcode = useSelector((s) => s.checkPostcode || {});
//   const pickupResult = checkPostcode?.pickupResult || {};
//   const deliverResult = checkPostcode?.deliverResult || {};

//   // Filter channels based on search
//   const filteredChannels = useMemo(() => {
//     if (!searchChannel) return channels;
//     return channels.filter(ch => 
//       ch.label.toLowerCase().includes(searchChannel.toLowerCase())
//     );
//   }, [channels, searchChannel]);

//   // Handler for channel selection
//   const handleChannelSelect = (channelValue) => {
//     dispatch(setChannel(channelValue));
//     setOpenChannelDialog(false);
//     setSearchChannel('');
//   };

//   // Handler for opening create channel dialog
//   const handleOpenCreateChannelDialog = () => {
//     setOpenChannelDialog(false);
//     setOpenCreateChannelDialog(true);
//     setNewChannelName('');
//     setDefaultPickupLocation('');
//     setDefaultBrandName('');
//   };

//   // Handler for creating new channel
//   const handleCreateNewChannel = () => {
//     if (newChannelName.trim()) {
//       const newChannel = {
//         value: newChannelName.toLowerCase().replace(/\s+/g, '_'),
//         label: newChannelName,
//         image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//       };

//       setChannels(prev => [...prev, newChannel]);
//       dispatch(setChannel(newChannel.value));

//       setNewChannelName('');
//       setDefaultPickupLocation('');
//       setDefaultBrandName('');
//       setOpenCreateChannelDialog(false);
//     }
//   };

//   // Handler for image upload
//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       if (!file.type.match('image.*')) {
//         alert('Please select an image file');
//         return;
//       }

//       if (file.size > 5 * 1024 * 1024) {
//         alert('File size should be less than 5MB');
//         return;
//       }

//       const reader = new FileReader();
//       reader.onload = (e) => {
//         dispatch(setUploadedImage({
//           file: file,
//           preview: e.target.result,
//           name: file.name
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Handler for removing uploaded image
//   const handleRemoveImage = () => {
//     dispatch(setUploadedImage(null));
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const handleOpenChannelDialog = () => {
//     setOpenChannelDialog(true);
//     setSearchChannel('');
//   };

//   const handleCloseChannelDialog = () => {
//     setOpenChannelDialog(false);
//     setSearchChannel('');
//   };

//   const handleCloseCreateChannelDialog = () => {
//     setOpenCreateChannelDialog(false);
//     setNewChannelName('');
//     setDefaultPickupLocation('');
//     setDefaultBrandName('');
//   };

//   // ----- Validation helpers -----
//   const isPkgValid = (pkg) => {
//     const w = toNum(pkg.weight);
//     const L = toNum(pkg.length);
//     const W = toNum(pkg.width);
//     const H = toNum(pkg.height);
//     const unitOk = pkg.unit === 'gm' || pkg.unit === 'kg';
//     return unitOk && w > 0 && L > 0 && W > 0 && H > 0;
//   };

//   // compute derived booleans with useMemo so they update correctly
//   const pickupOk = useMemo(() => {
//     return isSixDigit(pickupPincode) && pickupResult?.status === 'succeeded' && pickupResult?.isDeliverable === true;
//   }, [pickupPincode, pickupResult]);

//   const deliverOk = useMemo(() => {
//     return isSixDigit(deliverPincode) && deliverResult?.status === 'succeeded' && deliverResult?.isDeliverable === true;
//   }, [deliverPincode, deliverResult]);

//   const packagesOk = useMemo(() => {
//     return Array.isArray(packages) && packages.length > 0 && packages.every(isPkgValid);
//   }, [packages]);

//   const codOk = useMemo(() => {
//     return paymentMode === 'COD' ? toNum(paymentAmount) > 0 : true;
//   }, [paymentMode, paymentAmount]);

//   const insurancePicked = useMemo(() => insuranceChoice === 'yes' || insuranceChoice === 'no', [insuranceChoice]);

//   // ADDED: Channel validation
//   const channelOk = useMemo(() => {
//     return !!channel;
//   }, [channel]);

//   // UPDATED final form validity to include channel
//   const isFormValid = useMemo(() => {
//     return packagesOk && codOk && insurancePicked && channelOk;
//   }, [packagesOk, codOk, insurancePicked, channelOk]);

//   // UPDATED handleNextClick to include channel and uploadedImage
//   const handleNextClick = () => {
//     if (!isFormValid) {
//       setShowErrors(true);
//       return;
//     }
//     setShowErrors(false);

//     dispatch(
//       saveStep1({
//         pickupPincode,
//         deliverPincode,
//         packages,
//         paymentMode,
//         paymentAmount,
//         transactionId: '',
//         insuranceChoice,
//         channel,
//         uploadedImage
//       })
//     );
//     setActiveStep(activeStep + 1);
//   };

//   const selectedChannel = channels.find(ch => ch.value === channel);

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #e0e0e0' }}>
//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Weight & Dimensions (In cm)
//       </Typography>

//       <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
//         {packages.map((pkg, index) => {
//           const volumetric = computeVolumetricKg({
//             length: pkg.length,
//             width: pkg.width,
//             height: pkg.height
//           });
//           const actualKg = pkg.unit === 'gm' ? toNum(pkg.weight) / 1000 : toNum(pkg.weight);
//           const applicable = Math.max(actualKg, volumetric);

//           const errs = {
//             weight: !(toNum(pkg.weight) > 0),
//             length: !(toNum(pkg.length) > 0),
//             width: !(toNum(pkg.width) > 0),
//             height: !(toNum(pkg.height) > 0)
//           };

//           return (
//             <Grid container spacing={2} key={index} sx={{ mb: 1.5 }}>
//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Weight"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.weight}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'weight', value: e.target.value }))}
//                   error={errs.weight}
//                   helperText={errs.weight ? 'Required' : ' '}
//                 InputProps={{
//                   endAdornment: (
//                     <InputAdornment position="end" sx={{ minWidth: 56 }}>
//                       <Select
//                         value={pkg.unit || 'gm'}
//                         onChange={(e) => dispatch(updatePackageField({ index, field: 'unit', value: e.target.value }))}
//                         size="small"
//                         sx={{ fontSize: 13 }}
//                       >
//                         <MenuItem value="gm">gm</MenuItem>
//                         <MenuItem value="kg">kg</MenuItem>
//                       </Select>
//                     </InputAdornment>
//                   )
//                 }}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Length (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.length}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'length', value: e.target.value }))}
//                   error={errs.length}
//                   helperText={errs.length ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Width (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.width}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'width', value: e.target.value }))}
//                   error={errs.width}
//                   helperText={errs.width ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'stretch' }}>
//                 <TextField
//                   label="Height (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.height}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'height', value: e.target.value }))}
//                   error={errs.height}
//                   helperText={errs.height ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Box
//                   sx={{
//                     mt: 0.5,
//                     p: { xs: 1, sm: 1.25 },
//                     borderRadius: 1.5,
//                     bgcolor: 'rgba(0, 0, 0, 0.06)',
//                     display: 'flex',
//                     gap: 1,
//                     flexWrap: 'wrap',
//                     color: 'black'
//                   }}
//                 >
//                   <Chip sx={{ color: 'black' }} color="default" label={`Volumetric: ${volumetric} kg`} />
//                   <Chip
//                     color="success"
//                     label={
//                       applicable < 1
//                         ? `Applicable: ${(applicable * 1000).toFixed(0)} gm (${applicable.toFixed(2)} kg)`
//                         : `Applicable: ${applicable.toFixed(2)} kg`
//                     }
//                     sx={{ fontWeight: 600, color: 'black' }}
//                   />
//                   <Typography variant="caption" sx={{ color: 'black', opacity: 0.9 }}>
//                     Charged weight is the higher of actual or volumetric.
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>
//           );
//         })}
//       </Box>

//       <Divider sx={{ my: 2 }} />

//       {/* ADDED: Mode & Invoice Details with 3 fields in one row */}
//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
//         Mode & Invoice Details
//       </Typography>

//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         {/* Payment Mode Field - FIRST (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Payment Mode
//           </Typography>
//           <Select 
//             fullWidth 
//             value={paymentMode} 
//             onChange={(e) => dispatch(setPaymentMode(e.target.value))}
//             sx={{ height: 56 }}
//           >
//             <MenuItem value="Prepaid">Prepaid</MenuItem>
//             <MenuItem value="COD">COD</MenuItem>
//           </Select>
//         </Grid>

//         {/* Channel Field - SECOND (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Select Channel
//           </Typography>
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={handleOpenChannelDialog}
//             sx={{
//               justifyContent: 'flex-start',
//               textTransform: 'none',
//               height: 56,
//               borderColor: selectedChannel ? 'inherit' : 'rgba(0, 0, 0, 0.23)',
//               '&:hover': {
//                 borderColor: 'inherit'
//               }
//             }}
//           >
//             {selectedChannel ? (
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Avatar 
//                   src={selectedChannel.image} 
//                   sx={{ width: 24, height: 24 }}
//                   alt={selectedChannel.label}
//                 />
//                 <Typography>{selectedChannel.label}</Typography>
//               </Box>
//             ) : (
//               <Typography color="textSecondary">Select Channel</Typography>
//             )}
//           </Button>
//           {showErrors && !channelOk && (
//             <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>
//               Please select a channel
//             </Typography>
//           )}
//         </Grid>

//         {/* Image Upload Field - THIRD (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Upload Image (Optional)
//           </Typography>

//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageUpload}
//             style={{ display: 'none' }}
//             ref={fileInputRef}
//             id="image-upload-input"
//           />

//           {uploadedImage ? (
//             <Box
//               sx={{
//                 border: '1px solid',
//                 borderColor: 'rgba(0, 0, 0, 0.23)',
//                 borderRadius: 1,
//                 p: 1.5,
//                 height: 56,
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 backgroundColor: 'background.paper'
//               }}
//             >
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, overflow: 'hidden' }}>
//                 <ImageIcon color="primary" />
//                 <Typography 
//                   variant="body2" 
//                   sx={{ 
//                     whiteSpace: 'nowrap',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                     maxWidth: 150
//                   }}
//                 >
//                   {uploadedImage.name}
//                 </Typography>
//               </Box>
//               <IconButton 
//                 size="small" 
//                 onClick={handleRemoveImage}
//                 sx={{ ml: 1 }}
//               >
//                 <DeleteIcon fontSize="small" />
//               </IconButton>
//             </Box>
//           ) : (
//             <Button
//               fullWidth
//               variant="outlined"
//               component="label"
//               startIcon={<CloudUploadIcon />}
//               sx={{
//                 justifyContent: 'flex-start',
//                 textTransform: 'none',
//                 height: 56,
//                 borderColor: 'rgba(0, 0, 0, 0.23)',
//                 '&:hover': {
//                   borderColor: 'inherit'
//                 }
//               }}
//             >
//               <Typography color="textSecondary">Choose File</Typography>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageUpload}
//                 style={{ display: 'none' }}
//               />
//             </Button>
//           )}

//           <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//             Upload product or document image (optional)
//           </Typography>
//         </Grid>

//         {/* COD Amount Field - appears below when COD is selected */}
//         {paymentMode === 'COD' && (
//           <Grid item xs={12} md={4}>
//             <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//               COD Amount
//             </Typography>
//             <TextField
//               fullWidth
//               type="text"
//               inputMode="decimal"
//               value={paymentAmount}
//               onChange={(e) => dispatch(setPaymentAmount(e.target.value))}
//               error={!(toNum(paymentAmount) > 0)}
//               helperText={!(toNum(paymentAmount) > 0) ? 'Enter COD amount (> 0)' : ' '}
//               sx={{ 
//                 '& .MuiInputBase-root': {
//                   height: 56
//                 }
//               }}
//             />
//           </Grid>
//         )}
//       </Grid>

//       <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#f5ebf915' }}>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
//             <RadioGroup
//               sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
//               name="insurance"
//               value={insuranceChoice}
//               onChange={(e) => dispatch(setInsuranceChoice(e.target.value))}
//             >
//               <FormControlLabel value="yes" control={<Radio />} label="Yes – Insurance (Carrier's Risk)" />
//               <FormControlLabel value="no" control={<Radio />} label="No – Owner's Risk" />
//             </RadioGroup>
//             {!insuranceChoice && (
//               <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>Please choose an insurance option</Typography>
//             )}
//             <Typography sx={{ fontSize: 10, mt: 1 }}>Insurance may add charges; see pricing details.</Typography>
//           </Grid>
//         </Grid>
//       </Box>

//       {/* UPDATED: Added channel validation to error summary */}
//       {showErrors && !isFormValid && (
//         <Box sx={{ mt: 2 }}>
//           <Typography color="error" variant="body2">
//             Please fix the highlighted fields above and ensure pickup & destination are serviceable before continuing.
//           </Typography>
//           <Box sx={{ mt: 1 }}>
//             <Typography variant="caption" color={pickupOk ? 'success.main' : 'text.secondary'}>
//               Pickup check: {pickupOk ? 'OK' : pickupPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={deliverOk ? 'success.main' : 'text.secondary'}>
//               Destination check: {deliverOk ? 'OK' : deliverPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={packagesOk ? 'success.main' : 'text.secondary'}>
//               Packages: {packagesOk ? 'OK' : 'Fill valid weight & dimensions for all packages'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={codOk ? 'success.main' : 'text.secondary'}>
//               COD amount: {codOk ? 'OK' : 'Enter COD amount greater than 0'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={channelOk ? 'success.main' : 'text.secondary'}>
//               Channel: {channelOk ? 'OK' : 'Please select a channel'}
//             </Typography>
//           </Box>
//         </Box>
//       )}

//       <Box
//         sx={{
//           mt: 3,
//           display: 'flex',
//           justifyContent: { xs: 'stretch', sm: 'flex-end' }
//         }}
//       >
//         <Button
//           fullWidth={isSmDown}
//           variant="contained"
//           onClick={handleNextClick}
//           disabled={!isFormValid}
//           title={!isFormValid ? 'Fill all required fields & pass checks to continue' : 'Continue'}
//         >
//           Next
//         </Button>
//       </Box>

//       {/* Channel Selection Dialog */}
//       <Dialog 
//         open={openChannelDialog} 
//         onClose={handleCloseChannelDialog}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//           Select Channel
//         </DialogTitle>
//         <DialogContent>
//           <TextField
//             fullWidth
//             placeholder="Search Channel"
//             value={searchChannel}
//             onChange={(e) => setSearchChannel(e.target.value)}
//             sx={{ mb: 2 }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
//             Popular Channels
//           </Typography>

//           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
//             {filteredChannels.map((ch) => (
//               <Button
//                 key={ch.value}
//                 variant="outlined"
//                 onClick={() => handleChannelSelect(ch.value)}
//                 sx={{
//                   justifyContent: 'flex-start',
//                   textTransform: 'none',
//                   py: 1.5,
//                   borderColor: 'rgba(0, 0, 0, 0.23)',
//                   '&:hover': {
//                     borderColor: 'primary.main',
//                     backgroundColor: 'rgba(25, 118, 210, 0.04)'
//                   }
//                 }}
//               >
//                 <Avatar 
//                   src={ch.image} 
//                   sx={{ width: 24, height: 24, mr: 2 }}
//                   alt={ch.label}
//                 />
//                 {ch.label}
//               </Button>
//             ))}
//           </Box>

//           <Button
//             fullWidth
//             variant="outlined"
//             startIcon={<AddIcon />}
//             onClick={handleOpenCreateChannelDialog}
//             sx={{
//               mt: 2,
//               borderColor: 'rgba(0, 0, 0, 0.23)',
//               '&:hover': {
//                 borderColor: 'primary.main',
//                 backgroundColor: 'rgba(25, 118, 210, 0.04)'
//               }
//             }}
//           >
//             + Add New Channel
//           </Button>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={handleCloseChannelDialog}>
//             Cancel
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Create Channel Dialog */}
//       <Dialog 
//         open={openCreateChannelDialog} 
//         onClose={handleCloseCreateChannelDialog}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//           Create Channel
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
//             Channel Details
//           </Typography>

//           <TextField
//             fullWidth
//             label="Channel Name"
//             value={newChannelName}
//             onChange={(e) => setNewChannelName(e.target.value)}
//             placeholder="Channel Name"
//             sx={{ mb: 3 }}
//           />

//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
//             Default Preference
//           </Typography>

//           <Box sx={{ mb: 3 }}>
//             <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
//               Default Pickup Location
//             </Typography>
//             <Select
//               fullWidth
//               value={defaultPickupLocation}
//               onChange={(e) => setDefaultPickupLocation(e.target.value)}
//               displayEmpty
//               size="small"
//             >
//               <MenuItem value="">Select Facility</MenuItem>
//               <MenuItem value="facility1">Main Facility</MenuItem>
//               <MenuItem value="facility2">Warehouse 1</MenuItem>
//               <MenuItem value="facility3">Warehouse 2</MenuItem>
//             </Select>
//             <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//               This will be your default pickup location for orders from this channel
//             </Typography>
//           </Box>

//           <Box sx={{ mb: 2 }}>
//             <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
//               Default Brand Name
//             </Typography>
//             <TextField
//               fullWidth
//               placeholder="Enter Brand Name"
//               value={defaultBrandName}
//               onChange={(e) => setDefaultBrandName(e.target.value)}
//               size="small"
//             />
//             <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//               This brand name will appear on invoices, shipping labels, and WhatsApp communications for all orders in this channel - enhancing your brand's visibility.
//             </Typography>
//           </Box>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={handleCloseCreateChannelDialog}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained" 
//             onClick={handleCreateNewChannel}
//             disabled={!newChannelName.trim()}
//           >
//             Create Channel
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }


// import React, { useMemo, useState, useRef, useEffect } from 'react';
// import {
//   Box,
//   Grid,
//   TextField,
//   Typography,
//   Select,
//   MenuItem,
//   Button,
//   FormControlLabel,
//   Divider,
//   Chip,
//   IconButton,
//   Radio,
//   RadioGroup,
//   InputAdornment,
//   useMediaQuery,
//   Avatar,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   LinearProgress,
//   Alert,
//   Snackbar
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import CloseIcon from '@mui/icons-material/Close';
// import CheckIcon from '@mui/icons-material/Check';
// import AddIcon from '@mui/icons-material/Add';
// import SearchIcon from '@mui/icons-material/Search';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import ImageIcon from '@mui/icons-material/Image';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import {
//   setPickupPincode,
//   setDeliverPincode,
//   setPaymentMode,
//   setPaymentAmount,
//   setInsuranceChoice,
//   addPackage,
//   removePackage,
//   updatePackageField,
//   saveStep1,
//   setChannel,
//   setUploadedImage
// } from '../../../api/newOrder/orderDraftSlice';

// import { checkPickupPincodeThunk, checkDeliverPincodeThunk } from '../../../api/check-postcode/checkPostcodeSlice';
// import {
//   uploadImage,
//   uploadMultipleImages,
//   deleteImage,
//   resetUpload,
//   clearUploadedImage,
//   setManualUploadedImage,
//   selectUploadStatus,
//   selectUploadedImage as selectUploadedImageFromSlice,
//   selectUploadedImages,
//   selectUploadError,
//   selectUploadProgress,
//   selectDeleteStatus,
//   selectDeleteError,
//   selectIsUploading,
//   selectIsDeleting
// } from '../../../api/newOrder/imageUploadSlice';

// const toNum = (v) => Number(v || 0);
// const isSixDigit = (p) => /^\d{6}$/.test(String(p || ''));
// const computeVolumetricKg = ({ length, width, height }) => +((toNum(length) * toNum(width) * toNum(height)) / 5000).toFixed(2);

// // Channel options data with default options
// const DEFAULT_CHANNELS = [
//   {
//     value: 'shopify',
//     label: 'Shopify',
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
//   },
//   {
//     value: 'woocommerce',
//     label: 'Woocommerce',
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
//   },
//   {
//     value: 'amazon',
//     label: 'Amazon',
//     image: 'https://cdn-icons-png.flaticon.com/512/174/174856.png'
//   },
//   {
//     value: 'custom',
//     label: 'Custom',
//     image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//   },
//   {
//     value: 'yedishwari',
//     label: 'yedishwari',
//     image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//   }
// ];

// export default function CreateOrderForm({ setActiveStep, activeStep }) {
//   const theme = useTheme();
//   const isXs = useMediaQuery(theme.breakpoints.down('sm'));
//   const isSmDown = useMediaQuery(theme.breakpoints.down('md'));
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const fileInputRef = useRef(null);
//   const multipleFileInputRef = useRef(null);

//   const [showErrors, setShowErrors] = useState(false);
//   const [openChannelDialog, setOpenChannelDialog] = useState(false);
//   const [openCreateChannelDialog, setOpenCreateChannelDialog] = useState(false);
//   const [newChannelName, setNewChannelName] = useState('');
//   const [searchChannel, setSearchChannel] = useState('');
//   const [channels, setChannels] = useState(DEFAULT_CHANNELS);
//   const [defaultPickupLocation, setDefaultPickupLocation] = useState('');
//   const [defaultBrandName, setDefaultBrandName] = useState('');
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   // Redux state - ADDED channel and uploadedImage
//   const {
//     pickupPincode = '',
//     deliverPincode = '',
//     packages = [],
//     paymentMode = 'Prepaid',
//     paymentAmount = '',
//     insuranceChoice = '',
//     channel = '',
//     uploadedImage = null
//   } = useSelector((s) => s.orderDraft || {});

//   // Image upload state from imageUploadSlice
//   const uploadStatus = useSelector(selectUploadStatus);
//   const deleteStatus = useSelector(selectDeleteStatus);
//   const uploadError = useSelector(selectUploadError);
//   const deleteError = useSelector(selectDeleteError);
//   const uploadProgress = useSelector(selectUploadProgress);
//   const isUploading = useSelector(selectIsUploading);
//   const isDeleting = useSelector(selectIsDeleting);
//   const uploadedImageFromSlice = useSelector(selectUploadedImageFromSlice);
//   const uploadedImagesFromSlice = useSelector(selectUploadedImages);

//   // check-postcode slice may have loading/result structure — guard against undefined
//   const checkPostcode = useSelector((s) => s.checkPostcode || {});
//   const pickupResult = checkPostcode?.pickupResult || {};
//   const deliverResult = checkPostcode?.deliverResult || {};

//   // Show snackbar notification
//   const showNotification = (message, severity = 'success') => {
//     setSnackbar({
//       open: true,
//       message,
//       severity
//     });
//   };

//   // Handle snackbar close
//   const handleSnackbarClose = () => {
//     setSnackbar(prev => ({ ...prev, open: false }));
//   };

//   // Cleanup function for object URLs
//   useEffect(() => {
//     return () => {
//       // Cleanup object URLs to prevent memory leaks
//       if (uploadedImage?.preview && uploadedImage.preview.startsWith('blob:')) {
//         URL.revokeObjectURL(uploadedImage.preview);
//       }
//     };
//   }, [uploadedImage]);

//   // Filter channels based on search
//   const filteredChannels = useMemo(() => {
//     if (!searchChannel) return channels;
//     return channels.filter(ch =>
//       ch.label.toLowerCase().includes(searchChannel.toLowerCase())
//     );
//   }, [channels, searchChannel]);

//   // Handler for channel selection
//   const handleChannelSelect = (channelValue) => {
//     dispatch(setChannel(channelValue));
//     setOpenChannelDialog(false);
//     setSearchChannel('');
//   };

//   // Handler for opening create channel dialog
//   const handleOpenCreateChannelDialog = () => {
//     setOpenChannelDialog(false);
//     setOpenCreateChannelDialog(true);
//     setNewChannelName('');
//     setDefaultPickupLocation('');
//     setDefaultBrandName('');
//   };

//   // Handler for creating new channel
//   const handleCreateNewChannel = () => {
//     if (newChannelName.trim()) {
//       const newChannel = {
//         value: newChannelName.toLowerCase().replace(/\s+/g, '_'),
//         label: newChannelName,
//         image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
//       };

//       setChannels(prev => [...prev, newChannel]);
//       dispatch(setChannel(newChannel.value));

//       setNewChannelName('');
//       setDefaultPickupLocation('');
//       setDefaultBrandName('');
//       setOpenCreateChannelDialog(false);
//     }
//   };

//   // Handler for single image upload with fallback
//   const handleImageUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     // Validation
//     if (!file.type.match('image.*')) {
//       alert('Please select an image file');
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       alert('File size should be less than 5MB');
//       return;
//     }

//     try {
//       // Create local preview first
//       const preview = URL.createObjectURL(file);

//       // Try to upload to server
//       const result = await dispatch(uploadImage(file)).unwrap();

//       // Check if we have a token
//       const token = localStorage.getItem('token');

//       if (!token) {
//         // No token, store locally
//         dispatch(setUploadedImage({
//           file: file,
//           preview: preview,
//           name: file.name,
//           url: null,
//           uploadedAt: new Date().toISOString(),
//           isLocal: true,
//           publicId: null,
//         }));
//         showNotification('Image stored locally (login required for server upload)', 'info');
//       } else if (result.success) {
//         // Server upload successful
//         dispatch(setUploadedImage({
//           file: file,
//           preview: preview,
//           name: file.name,
//           url: result.data?.url,
//           uploadedAt: new Date().toISOString(),
//           isLocal: false,
//           publicId: result.data?.publicId,
//           serverData: result.data,
//         }));
//         showNotification('Image uploaded successfully');
//       } else {
//         // Server upload failed but has response
//         dispatch(setUploadedImage({
//           file: file,
//           preview: preview,
//           name: file.name,
//           url: null,
//           uploadedAt: new Date().toISOString(),
//           isLocal: true,
//           publicId: null,
//           error: result.message,
//         }));
//         showNotification('Image stored locally. Server upload failed.', 'warning');
//       }

//     } catch (error) {
//       console.error('Upload failed:', error);

//       // Create local preview for fallback
//       const preview = URL.createObjectURL(file);

//       dispatch(setUploadedImage({
//         file: file,
//         preview: preview,
//         name: file.name,
//         url: null,
//         uploadedAt: new Date().toISOString(),
//         isLocal: true,
//         publicId: null,
//         error: error.message,
//       }));

//       showNotification('Image stored locally. Server upload failed.', 'warning');
//     }
//   };

//   // Handler for multiple image upload
//   const handleMultipleImageUpload = async (event) => {
//     const files = Array.from(event.target.files);
//     if (!files.length) return;

//     // Validate files
//     const validFiles = files.filter(file => {
//       if (!file.type.match('image.*')) {
//         showNotification(`Skipped ${file.name}: Not an image file`, 'warning');
//         return false;
//       }
//       if (file.size > 5 * 1024 * 1024) {
//         showNotification(`Skipped ${file.name}: File too large (max 5MB)`, 'warning');
//         return false;
//       }
//       return true;
//     });

//     if (validFiles.length === 0) return;

//     try {
//       const onProgress = (percent) => {
//         console.log('Upload progress:', percent);
//       };

//       const result = await dispatch(
//         uploadMultipleImages({ files: validFiles, onProgress })
//       ).unwrap();

//       if (result.success) {
//         showNotification(`${validFiles.length} image(s) uploaded successfully`);
//       } else {
//         showNotification(result.message || 'Upload completed with issues', 'warning');
//       }
//     } catch (error) {
//       console.error('Multiple upload failed:', error);
//       showNotification('Failed to upload images. Please try again.', 'error');
//     }
//   };

//   // Handler for deleting uploaded image
//   const handleDeleteImage = async () => {
//     if (!uploadedImage) return;

//     // If image is only stored locally
//     if (uploadedImage.isLocal || !uploadedImage.publicId) {
//       handleRemoveImage();
//       showNotification('Local image removed');
//       return;
//     }

//     // If image has publicId, delete from server
//     try {
//       const result = await dispatch(deleteImage(uploadedImage.publicId)).unwrap();

//       if (result.success) {
//         handleRemoveImage();
//         showNotification('Image deleted successfully');
//       } else {
//         showNotification(result.message || 'Failed to delete image', 'error');
//       }
//     } catch (error) {
//       console.error('Delete failed:', error);
//       showNotification(error || 'Failed to delete image', 'error');
//     }
//   };

//   // Handler for removing uploaded image (local cleanup)
//   const handleRemoveImage = () => {
//     // Cleanup object URL
//     if (uploadedImage?.preview && uploadedImage.preview.startsWith('blob:')) {
//       URL.revokeObjectURL(uploadedImage.preview);
//     }

//     // Clear from both slices
//     dispatch(setUploadedImage(null));
//     dispatch(clearUploadedImage());

//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const handleOpenChannelDialog = () => {
//     setOpenChannelDialog(true);
//     setSearchChannel('');
//   };

//   const handleCloseChannelDialog = () => {
//     setOpenChannelDialog(false);
//     setSearchChannel('');
//   };

//   const handleCloseCreateChannelDialog = () => {
//     setOpenCreateChannelDialog(false);
//     setNewChannelName('');
//     setDefaultPickupLocation('');
//     setDefaultBrandName('');
//   };

//   // ----- Validation helpers -----
//   const isPkgValid = (pkg) => {
//     const w = toNum(pkg.weight);
//     const L = toNum(pkg.length);
//     const W = toNum(pkg.width);
//     const H = toNum(pkg.height);
//     const unitOk = pkg.unit === 'gm' || pkg.unit === 'kg';
//     return unitOk && w > 0 && L > 0 && W > 0 && H > 0;
//   };

//   // compute derived booleans with useMemo so they update correctly
//   const pickupOk = useMemo(() => {
//     return isSixDigit(pickupPincode) && pickupResult?.status === 'succeeded' && pickupResult?.isDeliverable === true;
//   }, [pickupPincode, pickupResult]);

//   const deliverOk = useMemo(() => {
//     return isSixDigit(deliverPincode) && deliverResult?.status === 'succeeded' && deliverResult?.isDeliverable === true;
//   }, [deliverPincode, deliverResult]);

//   const packagesOk = useMemo(() => {
//     return Array.isArray(packages) && packages.length > 0 && packages.every(isPkgValid);
//   }, [packages]);

//   const codOk = useMemo(() => {
//     return paymentMode === 'COD' ? toNum(paymentAmount) > 0 : true;
//   }, [paymentMode, paymentAmount]);

//   const insurancePicked = useMemo(() => insuranceChoice === 'yes' || insuranceChoice === 'no', [insuranceChoice]);

//   // ADDED: Channel validation
//   const channelOk = useMemo(() => {
//     return !!channel;
//   }, [channel]);

//   // UPDATED final form validity to include channel
//   const isFormValid = useMemo(() => {
//     return packagesOk && codOk && insurancePicked && channelOk;
//   }, [packagesOk, codOk, insurancePicked, channelOk]);

//   // UPDATED handleNextClick to include channel and uploadedImage
//   const handleNextClick = () => {
//     if (!isFormValid) {
//       setShowErrors(true);
//       return;
//     }
//     setShowErrors(false);

//     dispatch(
//       saveStep1({
//         pickupPincode,
//         deliverPincode,
//         packages,
//         paymentMode,
//         paymentAmount,
//         transactionId: '',
//         insuranceChoice,
//         channel,
//         uploadedImage
//       })
//     );
//     setActiveStep(activeStep + 1);
//   };

//   const selectedChannel = channels.find(ch => ch.value === channel);

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #e0e0e0' }}>
//       <Divider sx={{ my: 2 }} />

//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
//         Weight & Dimensions (In cm)
//       </Typography>

//       <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
//         {packages.map((pkg, index) => {
//           const volumetric = computeVolumetricKg({
//             length: pkg.length,
//             width: pkg.width,
//             height: pkg.height
//           });
//           const actualKg = pkg.unit === 'gm' ? toNum(pkg.weight) / 1000 : toNum(pkg.weight);
//           const applicable = Math.max(actualKg, volumetric);

//           const errs = {
//             weight: !(toNum(pkg.weight) > 0),
//             length: !(toNum(pkg.length) > 0),
//             width: !(toNum(pkg.width) > 0),
//             height: !(toNum(pkg.height) > 0)
//           };

//           return (
//             <Grid container spacing={2} key={index} sx={{ mb: 1.5 }}>
//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Weight"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.weight}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'weight', value: e.target.value }))}
//                   error={errs.weight}
//                   helperText={errs.weight ? 'Required' : ' '}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end" sx={{ minWidth: 56 }}>
//                         <Select
//                           value={pkg.unit || 'gm'}
//                           onChange={(e) => dispatch(updatePackageField({ index, field: 'unit', value: e.target.value }))}
//                           size="small"
//                           sx={{ fontSize: 13 }}
//                         >
//                           <MenuItem value="gm">gm</MenuItem>
//                           <MenuItem value="kg">kg</MenuItem>
//                         </Select>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Length (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.length}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'length', value: e.target.value }))}
//                   error={errs.length}
//                   helperText={errs.length ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3}>
//                 <TextField
//                   label="Width (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.width}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'width', value: e.target.value }))}
//                   error={errs.width}
//                   helperText={errs.width ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'stretch' }}>
//                 <TextField
//                   label="Height (cm)"
//                   type="text"
//                   inputMode="decimal"
//                   fullWidth
//                   value={pkg.height}
//                   onChange={(e) => dispatch(updatePackageField({ index, field: 'height', value: e.target.value }))}
//                   error={errs.height}
//                   helperText={errs.height ? 'Required' : ' '}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Box
//                   sx={{
//                     mt: 0.5,
//                     p: { xs: 1, sm: 1.25 },
//                     borderRadius: 1.5,
//                     bgcolor: 'rgba(0, 0, 0, 0.06)',
//                     display: 'flex',
//                     gap: 1,
//                     flexWrap: 'wrap',
//                     color: 'black'
//                   }}
//                 >
//                   <Chip sx={{ color: 'black' }} color="default" label={`Volumetric: ${volumetric} kg`} />
//                   <Chip
//                     color="success"
//                     label={
//                       applicable < 1
//                         ? `Applicable: ${(applicable * 1000).toFixed(0)} gm (${applicable.toFixed(2)} kg)`
//                         : `Applicable: ${applicable.toFixed(2)} kg`
//                     }
//                     sx={{ fontWeight: 600, color: 'black' }}
//                   />
//                   <Typography variant="caption" sx={{ color: 'black', opacity: 0.9 }}>
//                     Charged weight is the higher of actual or volumetric.
//                   </Typography>
//                 </Box>
//               </Grid>
//             </Grid>
//           );
//         })}
//       </Box>

//       <Divider sx={{ my: 2 }} />

//       {/* ADDED: Mode & Invoice Details with 3 fields in one row */}
//       <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
//         Mode & Invoice Details
//       </Typography>

//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         {/* Payment Mode Field - FIRST (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Payment Mode
//           </Typography>
//           <Select
//             fullWidth
//             value={paymentMode}
//             onChange={(e) => dispatch(setPaymentMode(e.target.value))}
//             sx={{ height: 56 }}
//           >
//             <MenuItem value="Prepaid">Prepaid</MenuItem>
//             <MenuItem value="COD">COD</MenuItem>
//           </Select>
//         </Grid>

//         {/* Channel Field - SECOND (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Select Channel
//           </Typography>
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={handleOpenChannelDialog}
//             sx={{
//               justifyContent: 'flex-start',
//               textTransform: 'none',
//               height: 56,
//               borderColor: selectedChannel ? 'inherit' : 'rgba(0, 0, 0, 0.23)',
//               '&:hover': {
//                 borderColor: 'inherit'
//               }
//             }}
//           >
//             {selectedChannel ? (
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Avatar
//                   src={selectedChannel.image}
//                   sx={{ width: 24, height: 24 }}
//                   alt={selectedChannel.label}
//                 />
//                 <Typography>{selectedChannel.label}</Typography>
//               </Box>
//             ) : (
//               <Typography color="textSecondary">Select Channel</Typography>
//             )}
//           </Button>
//           {showErrors && !channelOk && (
//             <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>
//               Please select a channel
//             </Typography>
//           )}
//         </Grid>

//         {/* Image Upload Field - THIRD (4 columns) */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//             Upload Image (Optional)
//           </Typography>

//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageUpload}
//             style={{ display: 'none' }}
//             ref={fileInputRef}
//             id="image-upload-input"
//             disabled={isUploading || isDeleting}
//           />

//           {isUploading && (
//             <Box sx={{ mb: 1 }}>
//               <LinearProgress
//                 variant="determinate"
//                 value={uploadProgress}
//                 sx={{ height: 6, borderRadius: 3 }}
//               />
//               <Typography variant="caption" color="textSecondary">
//                 Uploading... {uploadProgress}%
//               </Typography>
//             </Box>
//           )}

//           {isDeleting && (
//             <Box sx={{ mb: 1 }}>
//               <LinearProgress
//                 sx={{ height: 6, borderRadius: 3 }}
//               />
//               <Typography variant="caption" color="textSecondary">
//                 Deleting image...
//               </Typography>
//             </Box>
//           )}

//           {uploadError && (
//             <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
//               Upload Error: {uploadError}
//             </Typography>
//           )}

//           {deleteError && (
//             <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
//               Delete Error: {deleteError}
//             </Typography>
//           )}

//           {uploadedImage ? (
//             <Box
//               sx={{
//                 border: '1px solid',
//                 borderColor: uploadedImage.url ? 'success.main' : uploadedImage.isLocal ? 'warning.main' : 'inherit',
//                 borderRadius: 1,
//                 p: 1.5,
//                 height: 56,
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 backgroundColor: 'background.paper'
//               }}
//             >
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, overflow: 'hidden' }}>
//                 <ImageIcon color={uploadedImage.url ? "success" : uploadedImage.isLocal ? "warning" : "inherit"} />
//                 <Box sx={{ minWidth: 0 }}>
//                   <Typography
//                     variant="body2"
//                     sx={{
//                       whiteSpace: 'nowrap',
//                       overflow: 'hidden',
//                       textOverflow: 'ellipsis',
//                     }}
//                   >
//                     {uploadedImage.name}
//                   </Typography>
//                   {uploadedImage.isLocal && (
//                     <Typography variant="caption" color="warning.main" sx={{ display: 'block' }}>
//                       (Local Storage)
//                     </Typography>
//                   )}
//                 </Box>
//                 {uploadedImage.url && (
//                   <CheckIcon fontSize="small" color="success" />
//                 )}
//               </Box>
//               <IconButton
//                 size="small"
//                 onClick={handleDeleteImage}
//                 disabled={isUploading || isDeleting}
//                 sx={{ ml: 1 }}
//               >
//                 <DeleteIcon fontSize="small" />
//               </IconButton>
//             </Box>
//           ) : (
//             <Button
//               fullWidth
//               variant="outlined"
//               component="label"
//               startIcon={<CloudUploadIcon />}
//               disabled={isUploading || isDeleting}
//               sx={{
//                 justifyContent: 'flex-start',
//                 textTransform: 'none',
//                 height: 56,
//                 borderColor: 'rgba(0, 0, 0, 0.23)',
//                 '&:hover': {
//                   borderColor: 'inherit'
//                 }
//               }}
//             >
//               <Typography color="textSecondary">
//                 {isUploading ? 'Uploading...' : 'Choose File'}
//               </Typography>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageUpload}
//                 style={{ display: 'none' }}
//                 disabled={isUploading || isDeleting}
//               />
//             </Button>
//           )}

//           {/* Multiple Image Upload Button */}
//           <Box sx={{ mt: 2 }}>
//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleMultipleImageUpload}
//               style={{ display: 'none' }}
//               ref={multipleFileInputRef}
//               multiple
//               disabled={isUploading}
//             />
//             <Button
//               fullWidth
//               variant="outlined"
//               onClick={() => multipleFileInputRef.current?.click()}
//               disabled={isUploading}
//               startIcon={<CloudUploadIcon />}
//               sx={{
//                 textTransform: 'none',
//                 height: 40,
//                 borderColor: 'rgba(0, 0, 0, 0.23)',
//                 '&:hover': {
//                   borderColor: 'inherit'
//                 }
//               }}
//             >
//               Upload Multiple Images
//             </Button>
//           </Box>

//           <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//             {uploadedImage?.url
//               ? 'Image uploaded to server'
//               : uploadedImage?.isLocal
//                 ? 'Image stored locally only'
//                 : 'Upload product or document image (optional)'}
//           </Typography>

//           {uploadedImagesFromSlice?.length > 0 && (
//             <Box sx={{ mt: 2 }}>
//               <Typography variant="subtitle2" sx={{ mb: 1 }}>
//                 Uploaded Images
//               </Typography>

//               <Grid container spacing={1}>
//                 {uploadedImagesFromSlice.map((img, index) => (
//                   <Grid item xs={4} sm={3} md={2} key={index}>
//                     <Box
//                       sx={{
//                         position: 'relative',
//                         border: '1px solid #e0e0e0',
//                         borderRadius: 1,
//                         overflow: 'hidden',
//                         height: 80,
//                       }}
//                     >
//                       <img
//                         src={img.url || img.preview}
//                         alt={`uploaded-${index}`}
//                         style={{
//                           width: '100%',
//                           height: '100%',
//                           objectFit: 'cover',
//                         }}
//                       />

//                       {/* Delete button */}
//                       <IconButton
//                         size="small"
//                         sx={{
//                           position: 'absolute',
//                           top: 2,
//                           right: 2,
//                           background: 'rgba(0,0,0,0.5)',
//                           color: '#fff',
//                           '&:hover': {
//                             background: 'rgba(0,0,0,0.7)',
//                           },
//                         }}
//                         onClick={() => {
//                           // optional: delete single image later
//                           console.log('delete image', img.publicId);
//                         }}
//                       >
//                         <DeleteIcon fontSize="small" />
//                       </IconButton>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>
//           )}


//           {/* {uploadedImagesFromSlice?.length > 0 && (
//             <Box sx={{ mt: 2 }}>
//               <Typography variant="caption" color="textSecondary">
//                 Multiple images uploaded: {uploadedImagesFromSlice.length}
//               </Typography>
//             </Box>
//           )} */}
//         </Grid>

//         {/* COD Amount Field - appears below when COD is selected */}
//         {paymentMode === 'COD' && (
//           <Grid item xs={12} md={4}>
//             <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
//               COD Amount
//             </Typography>
//             <TextField
//               fullWidth
//               type="text"
//               inputMode="decimal"
//               value={paymentAmount}
//               onChange={(e) => dispatch(setPaymentAmount(e.target.value))}
//               error={!(toNum(paymentAmount) > 0)}
//               helperText={!(toNum(paymentAmount) > 0) ? 'Enter COD amount (> 0)' : ' '}
//               sx={{
//                 '& .MuiInputBase-root': {
//                   height: 56
//                 }
//               }}
//             />
//           </Grid>
//         )}
//       </Grid>

//       <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#f5ebf915' }}>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
//             <RadioGroup
//               sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
//               name="insurance"
//               value={insuranceChoice}
//               onChange={(e) => dispatch(setInsuranceChoice(e.target.value))}
//             >
//               <FormControlLabel value="yes" control={<Radio />} label="Yes – Insurance (Carrier's Risk)" />
//               <FormControlLabel value="no" control={<Radio />} label="No – Owner's Risk" />
//             </RadioGroup>
//             {!insuranceChoice && (
//               <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>Please choose an insurance option</Typography>
//             )}
//             <Typography sx={{ fontSize: 10, mt: 1 }}>Insurance may add charges; see pricing details.</Typography>
//           </Grid>
//         </Grid>
//       </Box>

//       {/* UPDATED: Added channel validation to error summary */}
//       {showErrors && !isFormValid && (
//         <Box sx={{ mt: 2 }}>
//           <Typography color="error" variant="body2">
//             Please fix the highlighted fields above and ensure pickup & destination are serviceable before continuing.
//           </Typography>
//           <Box sx={{ mt: 1 }}>
//             <Typography variant="caption" color={pickupOk ? 'success.main' : 'text.secondary'}>
//               Pickup check: {pickupOk ? 'OK' : pickupPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={deliverOk ? 'success.main' : 'text.secondary'}>
//               Destination check: {deliverOk ? 'OK' : deliverPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={packagesOk ? 'success.main' : 'text.secondary'}>
//               Packages: {packagesOk ? 'OK' : 'Fill valid weight & dimensions for all packages'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={codOk ? 'success.main' : 'text.secondary'}>
//               COD amount: {codOk ? 'OK' : 'Enter COD amount greater than 0'}
//             </Typography>
//             <br />
//             <Typography variant="caption" color={channelOk ? 'success.main' : 'text.secondary'}>
//               Channel: {channelOk ? 'OK' : 'Please select a channel'}
//             </Typography>
//           </Box>
//         </Box>
//       )}

//       <Box
//         sx={{
//           mt: 3,
//           display: 'flex',
//           justifyContent: { xs: 'stretch', sm: 'flex-end' }
//         }}
//       >
//         <Button
//           fullWidth={isSmDown}
//           variant="contained"
//           onClick={handleNextClick}
//           disabled={!isFormValid}
//           title={!isFormValid ? 'Fill all required fields & pass checks to continue' : 'Continue'}
//         >
//           Next
//         </Button>
//       </Box>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity={snackbar.severity}
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Channel Selection Dialog */}
//       <Dialog
//         open={openChannelDialog}
//         onClose={handleCloseChannelDialog}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//           Select Channel
//         </DialogTitle>
//         <DialogContent>
//           <TextField
//             fullWidth
//             placeholder="Search Channel"
//             value={searchChannel}
//             onChange={(e) => setSearchChannel(e.target.value)}
//             sx={{ mb: 2 }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
//             Popular Channels
//           </Typography>

//           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
//             {filteredChannels.map((ch) => (
//               <Button
//                 key={ch.value}
//                 variant="outlined"
//                 onClick={() => handleChannelSelect(ch.value)}
//                 sx={{
//                   justifyContent: 'flex-start',
//                   textTransform: 'none',
//                   py: 1.5,
//                   borderColor: 'rgba(0, 0, 0, 0.23)',
//                   '&:hover': {
//                     borderColor: 'primary.main',
//                     backgroundColor: 'rgba(25, 118, 210, 0.04)'
//                   }
//                 }}
//               >
//                 <Avatar
//                   src={ch.image}
//                   sx={{ width: 24, height: 24, mr: 2 }}
//                   alt={ch.label}
//                 />
//                 {ch.label}
//               </Button>
//             ))}
//           </Box>

//           <Button
//             fullWidth
//             variant="outlined"
//             startIcon={<AddIcon />}
//             onClick={handleOpenCreateChannelDialog}
//             sx={{
//               mt: 2,
//               borderColor: 'rgba(0, 0, 0, 0.23)',
//               '&:hover': {
//                 borderColor: 'primary.main',
//                 backgroundColor: 'rgba(25, 118, 210, 0.04)'
//               }
//             }}
//           >
//             + Add New Channel
//           </Button>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={handleCloseChannelDialog}>
//             Cancel
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Create Channel Dialog */}
//       <Dialog
//         open={openCreateChannelDialog}
//         onClose={handleCloseCreateChannelDialog}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//           Create Channel
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
//             Channel Details
//           </Typography>

//           <TextField
//             fullWidth
//             label="Channel Name"
//             value={newChannelName}
//             onChange={(e) => setNewChannelName(e.target.value)}
//             placeholder="Channel Name"
//             sx={{ mb: 3 }}
//           />

//           <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
//             Default Preference
//           </Typography>

//           <Box sx={{ mb: 3 }}>
//             <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
//               Default Pickup Location
//             </Typography>
//             <Select
//               fullWidth
//               value={defaultPickupLocation}
//               onChange={(e) => setDefaultPickupLocation(e.target.value)}
//               displayEmpty
//               size="small"
//             >
//               <MenuItem value="">Select Facility</MenuItem>
//               <MenuItem value="facility1">Main Facility</MenuItem>
//               <MenuItem value="facility2">Warehouse 1</MenuItem>
//               <MenuItem value="facility3">Warehouse 2</MenuItem>
//             </Select>
//             <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//               This will be your default pickup location for orders from this channel
//             </Typography>
//           </Box>

//           <Box sx={{ mb: 2 }}>
//             <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
//               Default Brand Name
//             </Typography>
//             <TextField
//               fullWidth
//               placeholder="Enter Brand Name"
//               value={defaultBrandName}
//               onChange={(e) => setDefaultBrandName(e.target.value)}
//               size="small"
//             />
//             <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
//               This brand name will appear on invoices, shipping labels, and WhatsApp communications for all orders in this channel - enhancing your brand's visibility.
//             </Typography>
//           </Box>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={handleCloseCreateChannelDialog}>
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             onClick={handleCreateNewChannel}
//             disabled={!newChannelName.trim()}
//           >
//             Create Channel
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }


import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Box,
  Grid,
  TextField,
  Typography,
  Select,
  MenuItem,
  Button,
  FormControlLabel,
  Divider,
  Chip,
  IconButton,
  Radio,
  RadioGroup,
  InputAdornment,
  useMediaQuery,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Alert,
  Snackbar,
  Tooltip,
  Menu
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ImageIcon from '@mui/icons-material/Image';
import DeleteIcon from '@mui/icons-material/Delete';
import CollectionsIcon from '@mui/icons-material/Collections';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  setPickupPincode,
  setDeliverPincode,
  setPaymentMode,
  setPaymentAmount,
  setInsuranceChoice,
  addPackage,
  removePackage,
  updatePackageField,
  saveStep1,
  setChannel,
  setUploadedImage
} from '../../../api/newOrder/orderDraftSlice';

import { checkPickupPincodeThunk, checkDeliverPincodeThunk } from '../../../api/check-postcode/checkPostcodeSlice';
import {
  uploadImage,
  uploadMultipleImages,
  deleteImage,
  resetUpload,
  clearUploadedImage,
  setManualUploadedImage,
  selectUploadStatus,
  selectUploadedImage as selectUploadedImageFromSlice,
  selectUploadedImages,
  selectUploadError,
  selectUploadProgress,
  selectDeleteStatus,
  selectDeleteError,
  selectIsUploading,
  selectIsDeleting
} from '../../../api/newOrder/imageUploadSlice';

const toNum = (v) => Number(v || 0);
const isSixDigit = (p) => /^\d{6}$/.test(String(p || ''));
const computeVolumetricKg = ({ length, width, height }) => +((toNum(length) * toNum(width) * toNum(height)) / 5000).toFixed(2);

// Channel options data with default options
const DEFAULT_CHANNELS = [
  {
    value: 'shopify',
    label: 'Shopify',
    image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
  },
  {
    value: 'woocommerce',
    label: 'Woocommerce',
    image: 'https://cdn-icons-png.flaticon.com/512/174/174881.png'
  },
  {
    value: 'amazon',
    label: 'Amazon',
    image: 'https://cdn-icons-png.flaticon.com/512/174/174856.png'
  },
  {
    value: 'custom',
    label: 'Custom',
    image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
  },
  {
    value: 'yedishwari',
    label: 'yedishwari',
    image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
  }
];

export default function CreateOrderForm({ setActiveStep, activeStep }) {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));
  const isSmDown = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const multipleFileInputRef = useRef(null);
  const [uploadAnchorEl, setUploadAnchorEl] = useState(null);

  const [showErrors, setShowErrors] = useState(false);
  const [openChannelDialog, setOpenChannelDialog] = useState(false);
  const [openCreateChannelDialog, setOpenCreateChannelDialog] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [searchChannel, setSearchChannel] = useState('');
  const [channels, setChannels] = useState(DEFAULT_CHANNELS);
  const [defaultPickupLocation, setDefaultPickupLocation] = useState('');
  const [defaultBrandName, setDefaultBrandName] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // Redux state - ADDED channel and uploadedImage
  const {
    pickupPincode = '',
    deliverPincode = '',
    packages = [],
    paymentMode = 'Prepaid',
    paymentAmount = '',
    insuranceChoice = '',
    channel = '',
    uploadedImage = null
  } = useSelector((s) => s.orderDraft || {});

  // Image upload state from imageUploadSlice
  const uploadStatus = useSelector(selectUploadStatus);
  const deleteStatus = useSelector(selectDeleteStatus);
  const uploadError = useSelector(selectUploadError);
  const deleteError = useSelector(selectDeleteError);
  const uploadProgress = useSelector(selectUploadProgress);
  const isUploading = useSelector(selectIsUploading);
  const isDeleting = useSelector(selectIsDeleting);
  const uploadedImageFromSlice = useSelector(selectUploadedImageFromSlice);
  const uploadedImagesFromSlice = useSelector(selectUploadedImages);

  // check-postcode slice may have loading/result structure — guard against undefined
  const checkPostcode = useSelector((s) => s.checkPostcode || {});
  const pickupResult = checkPostcode?.pickupResult || {};
  const deliverResult = checkPostcode?.deliverResult || {};

  // Show snackbar notification
  const showNotification = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  // Handle snackbar close
  const handleSnackbarClose = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  // Upload menu handlers
  const handleUploadMenuOpen = (event) => {
    setUploadAnchorEl(event.currentTarget);
  };

  const handleUploadMenuClose = () => {
    setUploadAnchorEl(null);
  };

  // Cleanup function for object URLs
  useEffect(() => {
    return () => {
      // Cleanup object URLs to prevent memory leaks
      if (uploadedImage?.preview && uploadedImage.preview.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedImage.preview);
      }
    };
  }, [uploadedImage]);

  // Filter channels based on search
  const filteredChannels = useMemo(() => {
    if (!searchChannel) return channels;
    return channels.filter(ch =>
      ch.label.toLowerCase().includes(searchChannel.toLowerCase())
    );
  }, [channels, searchChannel]);

  // Handler for channel selection
  const handleChannelSelect = (channelValue) => {
    dispatch(setChannel(channelValue));
    setOpenChannelDialog(false);
    setSearchChannel('');
  };

  // Handler for opening create channel dialog
  const handleOpenCreateChannelDialog = () => {
    setOpenChannelDialog(false);
    setOpenCreateChannelDialog(true);
    setNewChannelName('');
    setDefaultPickupLocation('');
    setDefaultBrandName('');
  };

  // Handler for creating new channel
  const handleCreateNewChannel = () => {
    if (newChannelName.trim()) {
      const newChannel = {
        value: newChannelName.toLowerCase().replace(/\s+/g, '_'),
        label: newChannelName,
        image: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png'
      };

      setChannels(prev => [...prev, newChannel]);
      dispatch(setChannel(newChannel.value));

      setNewChannelName('');
      setDefaultPickupLocation('');
      setDefaultBrandName('');
      setOpenCreateChannelDialog(false);
    }
  };

  // Handler for single image upload with fallback
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validation
    if (!file.type.match('image.*')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    try {
      // Create local preview first
      const preview = URL.createObjectURL(file);

      // Try to upload to server
      const result = await dispatch(uploadImage(file)).unwrap();

      // Check if we have a token
      const token = localStorage.getItem('token');

      if (!token) {
        // No token, store locally
        dispatch(setUploadedImage({
          file: file,
          preview: preview,
          name: file.name,
          url: null,
          uploadedAt: new Date().toISOString(),
          isLocal: true,
          publicId: null,
        }));
        showNotification('Image stored locally (login required for server upload)', 'info');
      } else if (result.success) {
        // Server upload successful
        dispatch(setUploadedImage({
          file: file,
          preview: preview,
          name: file.name,
          url: result.data?.url,
          uploadedAt: new Date().toISOString(),
          isLocal: false,
          publicId: result.data?.publicId,
          serverData: result.data,
        }));
        showNotification('Image uploaded successfully');
      } else {
        // Server upload failed but has response
        dispatch(setUploadedImage({
          file: file,
          preview: preview,
          name: file.name,
          url: null,
          uploadedAt: new Date().toISOString(),
          isLocal: true,
          publicId: null,
          error: result.message,
        }));
        showNotification('Image stored locally. Server upload failed.', 'warning');
      }

    } catch (error) {
      console.error('Upload failed:', error);

      // Create local preview for fallback
      const preview = URL.createObjectURL(file);

      dispatch(setUploadedImage({
        file: file,
        preview: preview,
        name: file.name,
        url: null,
        uploadedAt: new Date().toISOString(),
        isLocal: true,
        publicId: null,
        error: error.message,
      }));

      showNotification('Image stored locally. Server upload failed.', 'warning');
    }
  };

  // Handler for multiple image upload
  const handleMultipleImageUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;

    // Validate files
    const validFiles = files.filter(file => {
      if (!file.type.match('image.*')) {
        showNotification(`Skipped ${file.name}: Not an image file`, 'warning');
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        showNotification(`Skipped ${file.name}: File too large (max 5MB)`, 'warning');
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    try {
      const onProgress = (percent) => {
        console.log('Upload progress:', percent);
      };

      const result = await dispatch(
        uploadMultipleImages({ files: validFiles, onProgress })
      ).unwrap();

      if (result.success) {
        showNotification(`${validFiles.length} image(s) uploaded successfully`);
      } else {
        showNotification(result.message || 'Upload completed with issues', 'warning');
      }
    } catch (error) {
      console.error('Multiple upload failed:', error);
      showNotification('Failed to upload images. Please try again.', 'error');
    }
  };

  // Handler for deleting uploaded image
  const handleDeleteImage = async () => {
    if (!uploadedImage) return;

    // If image is only stored locally
    if (uploadedImage.isLocal || !uploadedImage.publicId) {
      handleRemoveImage();
      showNotification('Local image removed');
      return;
    }

    // If image has publicId, delete from server
    try {
      const result = await dispatch(deleteImage(uploadedImage.publicId)).unwrap();

      if (result.success) {
        handleRemoveImage();
        showNotification('Image deleted successfully');
      } else {
        showNotification(result.message || 'Failed to delete image', 'error');
      }
    } catch (error) {
      console.error('Delete failed:', error);
      showNotification(error || 'Failed to delete image', 'error');
    }
  };

  // Handler for removing uploaded image (local cleanup)
  const handleRemoveImage = () => {
    // Cleanup object URL
    if (uploadedImage?.preview && uploadedImage.preview.startsWith('blob:')) {
      URL.revokeObjectURL(uploadedImage.preview);
    }

    // Clear from both slices
    dispatch(setUploadedImage(null));
    dispatch(clearUploadedImage());

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handler for deleting single image from multiple images
  const handleDeleteMultipleImage = (index) => {
    // For now, just log - you can implement actual deletion later
    console.log('Delete image at index:', index);
    showNotification('Image removed from list');
  };

  const handleOpenChannelDialog = () => {
    setOpenChannelDialog(true);
    setSearchChannel('');
  };

  const handleCloseChannelDialog = () => {
    setOpenChannelDialog(false);
    setSearchChannel('');
  };

  const handleCloseCreateChannelDialog = () => {
    setOpenCreateChannelDialog(false);
    setNewChannelName('');
    setDefaultPickupLocation('');
    setDefaultBrandName('');
  };

  // ----- Validation helpers -----
  const isPkgValid = (pkg) => {
    const w = toNum(pkg.weight);
    const L = toNum(pkg.length);
    const W = toNum(pkg.width);
    const H = toNum(pkg.height);
    const unitOk = pkg.unit === 'gm' || pkg.unit === 'kg';
    return unitOk && w > 0 && L > 0 && W > 0 && H > 0;
  };

  // compute derived booleans with useMemo so they update correctly
  const pickupOk = useMemo(() => {
    return isSixDigit(pickupPincode) && pickupResult?.status === 'succeeded' && pickupResult?.isDeliverable === true;
  }, [pickupPincode, pickupResult]);

  const deliverOk = useMemo(() => {
    return isSixDigit(deliverPincode) && deliverResult?.status === 'succeeded' && deliverResult?.isDeliverable === true;
  }, [deliverPincode, deliverResult]);

  const packagesOk = useMemo(() => {
    return Array.isArray(packages) && packages.length > 0 && packages.every(isPkgValid);
  }, [packages]);

  const codOk = useMemo(() => {
    return paymentMode === 'COD' ? toNum(paymentAmount) > 0 : true;
  }, [paymentMode, paymentAmount]);

  const insurancePicked = useMemo(() => insuranceChoice === 'yes' || insuranceChoice === 'no', [insuranceChoice]);

  // ADDED: Channel validation
  const channelOk = useMemo(() => {
    return !!channel;
  }, [channel]);

  // UPDATED final form validity to include channel
  const isFormValid = useMemo(() => {
    return packagesOk && codOk && insurancePicked && channelOk;
  }, [packagesOk, codOk, insurancePicked, channelOk]);

  // UPDATED handleNextClick to include channel and uploadedImage
  const handleNextClick = () => {
    if (!isFormValid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);

    dispatch(
      saveStep1({
        pickupPincode,
        deliverPincode,
        packages,
        paymentMode,
        paymentAmount,
        transactionId: '',
        insuranceChoice,
        channel,
        uploadedImage
      })
    );
    setActiveStep(activeStep + 1);
  };

  const selectedChannel = channels.find(ch => ch.value === channel);

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #e0e0e0' }}>
      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        Weight & Dimensions (In cm)
      </Typography>

      <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, background: '#f7f4f4', mb: 2 }}>
        {packages.map((pkg, index) => {
          const volumetric = computeVolumetricKg({
            length: pkg.length,
            width: pkg.width,
            height: pkg.height
          });
          const actualKg = pkg.unit === 'gm' ? toNum(pkg.weight) / 1000 : toNum(pkg.weight);
          const applicable = Math.max(actualKg, volumetric);

          const errs = {
            weight: !(toNum(pkg.weight) > 0),
            length: !(toNum(pkg.length) > 0),
            width: !(toNum(pkg.width) > 0),
            height: !(toNum(pkg.height) > 0)
          };

          return (
            <Grid container spacing={2} key={index} sx={{ mb: 1.5 }}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  label="Weight"
                  type="text"
                  inputMode="decimal"
                  fullWidth
                  value={pkg.weight}
                  onChange={(e) => dispatch(updatePackageField({ index, field: 'weight', value: e.target.value }))}
                  error={errs.weight}
                  helperText={errs.weight ? 'Required' : ' '}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end" sx={{ minWidth: 56 }}>
                        <Select
                          value={pkg.unit || 'gm'}
                          onChange={(e) => dispatch(updatePackageField({ index, field: 'unit', value: e.target.value }))}
                          size="small"
                          sx={{ fontSize: 13 }}
                        >
                          <MenuItem value="gm">gm</MenuItem>
                          <MenuItem value="kg">kg</MenuItem>
                        </Select>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  label="Length (cm)"
                  type="text"
                  inputMode="decimal"
                  fullWidth
                  value={pkg.length}
                  onChange={(e) => dispatch(updatePackageField({ index, field: 'length', value: e.target.value }))}
                  error={errs.length}
                  helperText={errs.length ? 'Required' : ' '}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  label="Width (cm)"
                  type="text"
                  inputMode="decimal"
                  fullWidth
                  value={pkg.width}
                  onChange={(e) => dispatch(updatePackageField({ index, field: 'width', value: e.target.value }))}
                  error={errs.width}
                  helperText={errs.width ? 'Required' : ' '}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'stretch' }}>
                <TextField
                  label="Height (cm)"
                  type="text"
                  inputMode="decimal"
                  fullWidth
                  value={pkg.height}
                  onChange={(e) => dispatch(updatePackageField({ index, field: 'height', value: e.target.value }))}
                  error={errs.height}
                  helperText={errs.height ? 'Required' : ' '}
                />
              </Grid>

              <Grid item xs={12}>
                <Box
                  sx={{
                    mt: 0.5,
                    p: { xs: 1, sm: 1.25 },
                    borderRadius: 1.5,
                    bgcolor: 'rgba(0, 0, 0, 0.06)',
                    display: 'flex',
                    gap: 1,
                    flexWrap: 'wrap',
                    color: 'black'
                  }}
                >
                  <Chip sx={{ color: 'black' }} color="default" label={`Volumetric: ${volumetric} kg`} />
                  <Chip
                    color="success"
                    label={
                      applicable < 1
                        ? `Applicable: ${(applicable * 1000).toFixed(0)} gm (${applicable.toFixed(2)} kg)`
                        : `Applicable: ${applicable.toFixed(2)} kg`
                    }
                    sx={{ fontWeight: 600, color: 'black' }}
                  />
                  <Typography variant="caption" sx={{ color: 'black', opacity: 0.9 }}>
                    Charged weight is the higher of actual or volumetric.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          );
        })}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* ADDED: Mode & Invoice Details with 3 fields in one row */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
        Mode & Invoice Details
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* Payment Mode Field - FIRST (4 columns) */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
            Payment Mode
          </Typography>
          <Select
            fullWidth
            value={paymentMode}
            onChange={(e) => dispatch(setPaymentMode(e.target.value))}
            sx={{ height: 56 }}
          >
            <MenuItem value="Prepaid">Prepaid</MenuItem>
            <MenuItem value="COD">COD</MenuItem>
          </Select>
        </Grid>

        {/* Channel Field - SECOND (4 columns) */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
            Select Channel
          </Typography>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleOpenChannelDialog}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              height: 56,
              borderColor: selectedChannel ? 'inherit' : 'rgba(0, 0, 0, 0.23)',
              '&:hover': {
                borderColor: 'inherit'
              }
            }}
          >
            {selectedChannel ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar
                  src={selectedChannel.image}
                  sx={{ width: 24, height: 24 }}
                  alt={selectedChannel.label}
                />
                <Typography>{selectedChannel.label}</Typography>
              </Box>
            ) : (
              <Typography color="textSecondary">Select Channel</Typography>
            )}
          </Button>
          {showErrors && !channelOk && (
            <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>
              Please select a channel
            </Typography>
          )}
        </Grid>

        {/* Image Upload Field - THIRD (4 columns) */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
            Upload Image (Optional)
          </Typography>

          {/* Hidden file inputs */}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
            ref={fileInputRef}
            id="single-image-upload-input"
            disabled={isUploading || isDeleting}
          />
          
          <input
            type="file"
            accept="image/*"
            onChange={handleMultipleImageUpload}
            style={{ display: 'none' }}
            ref={multipleFileInputRef}
            multiple
            id="multiple-image-upload-input"
            disabled={isUploading}
          />

          {isUploading && (
            <Box sx={{ mb: 1 }}>
              <LinearProgress
                variant="determinate"
                value={uploadProgress}
                sx={{ height: 6, borderRadius: 3 }}
              />
              <Typography variant="caption" color="textSecondary">
                Uploading... {uploadProgress}%
              </Typography>
            </Box>
          )}

          {isDeleting && (
            <Box sx={{ mb: 1 }}>
              <LinearProgress
                sx={{ height: 6, borderRadius: 3 }}
              />
              <Typography variant="caption" color="textSecondary">
                Deleting image...
              </Typography>
            </Box>
          )}

          {uploadError && (
            <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
              Upload Error: {uploadError}
            </Typography>
          )}

          {deleteError && (
            <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
              Delete Error: {deleteError}
            </Typography>
          )}

          {/* Main Upload Button with dropdown */}
          <Box sx={{ mb: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              endIcon={<ArrowDropDownIcon />}
              onClick={handleUploadMenuOpen}
              disabled={isUploading || isDeleting}
              sx={{
                textTransform: 'none',
                height: 56,
                borderColor: 'rgba(0, 0, 0, 0.23)',
                '&:hover': {
                  borderColor: 'inherit'
                }
              }}
            >
              {uploadedImage || uploadedImagesFromSlice?.length > 0 
                ? `Upload Images (${uploadedImage ? 1 : uploadedImagesFromSlice.length} selected)` 
                : 'Upload Images'}
            </Button>

            {/* Upload Options Menu */}
            <Menu
              anchorEl={uploadAnchorEl}
              open={Boolean(uploadAnchorEl)}
              onClose={handleUploadMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              <MenuItem 
                onClick={() => {
                  fileInputRef.current?.click();
                  handleUploadMenuClose();
                }}
              >
                <ImageIcon sx={{ mr: 1, fontSize: 20 }} />
                Upload Single Image
              </MenuItem>
              <MenuItem 
                onClick={() => {
                  multipleFileInputRef.current?.click();
                  handleUploadMenuClose();
                }}
              >
                <CollectionsIcon sx={{ mr: 1, fontSize: 20 }} />
                Upload Multiple Images
              </MenuItem>
            </Menu>
          </Box>

          {/* Display uploaded single image */}
          {uploadedImage && (
            <Box
              sx={{
                border: '1px solid',
                borderColor: uploadedImage.url ? 'success.main' : uploadedImage.isLocal ? 'warning.main' : 'inherit',
                borderRadius: 1,
                p: 1.5,
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'background.paper'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, overflow: 'hidden' }}>
                <ImageIcon color={uploadedImage.url ? "success" : uploadedImage.isLocal ? "warning" : "inherit"} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {uploadedImage.name}
                  </Typography>
                  {uploadedImage.isLocal && (
                    <Typography variant="caption" color="warning.main" sx={{ display: 'block' }}>
                      (Local Storage)
                    </Typography>
                  )}
                </Box>
                {uploadedImage.url && (
                  <CheckIcon fontSize="small" color="success" />
                )}
              </Box>
              <IconButton
                size="small"
                onClick={handleDeleteImage}
                disabled={isUploading || isDeleting}
                sx={{ ml: 1 }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          )}

          {/* Display uploaded multiple images */}
          {uploadedImagesFromSlice?.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Uploaded Images ({uploadedImagesFromSlice.length})
              </Typography>

              <Grid container spacing={1}>
                {uploadedImagesFromSlice.map((img, index) => (
                  <Grid item xs={6} sm={4} md={3} key={index}>
                    <Box
                      sx={{
                        position: 'relative',
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        overflow: 'hidden',
                        height: 80,
                        '&:hover': {
                          borderColor: 'primary.main',
                        }
                      }}
                    >
                      {/* Image preview */}
                      <Box sx={{ width: '100%', height: '100%' }}>
                        <img
                          src={img.url || img.preview}
                          alt={`uploaded-${index}`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      </Box>

                      {/* Status indicator */}
                      {img.url && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 2,
                            left: 2,
                            background: 'rgba(76, 175, 80, 0.9)',
                            color: '#fff',
                            borderRadius: '50%',
                            width: 18,
                            height: 18,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <CheckIcon sx={{ fontSize: 12 }} />
                        </Box>
                      )}

                      {img.isLocal && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 2,
                            left: 2,
                            background: 'rgba(255, 152, 0, 0.9)',
                            color: '#fff',
                            borderRadius: '50%',
                            width: 18,
                            height: 18,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 10,
                            fontWeight: 'bold',
                          }}
                        >
                          L
                        </Box>
                      )}

                      {/* Delete button */}
                      <Tooltip title="Delete Image">
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            background: 'rgba(0,0,0,0.5)',
                            color: '#fff',
                            '&:hover': {
                              background: 'rgba(0,0,0,0.7)',
                            },
                          }}
                          onClick={() => handleDeleteMultipleImage(index)}
                          disabled={isDeleting}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      {/* Image info overlay */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: 'rgba(0,0,0,0.7)',
                          color: '#fff',
                          padding: '2px 4px',
                        }}
                      >
                        <Typography variant="caption" sx={{ 
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: 'block',
                          fontSize: 10
                        }}>
                          {img.name.length > 15 ? `${img.name.substring(0, 12)}...` : img.name}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Clear all button for multiple images */}
              {uploadedImagesFromSlice.length > 1 && (
                <Box sx={{ mt: 1, textAlign: 'right' }}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => {
                      // Implement clear all functionality
                      console.log('Clear all images');
                      showNotification('All images removed');
                    }}
                    sx={{ fontSize: 12 }}
                  >
                    Clear All
                  </Button>
                </Box>
              )}
            </Box>
          )}

          <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
            {uploadedImage?.url
              ? 'Image uploaded to server'
              : uploadedImage?.isLocal
                ? 'Image stored locally only'
                : uploadedImagesFromSlice?.length > 0
                ? `${uploadedImagesFromSlice.length} image(s) uploaded`
                : 'Upload product or document image (optional)'}
          </Typography>
        </Grid>

        {/* COD Amount Field - appears below when COD is selected */}
        {paymentMode === 'COD' && (
          <Grid item xs={12} md={4}>
            <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
              COD Amount
            </Typography>
            <TextField
              fullWidth
              type="text"
              inputMode="decimal"
              value={paymentAmount}
              onChange={(e) => dispatch(setPaymentAmount(e.target.value))}
              error={!(toNum(paymentAmount) > 0)}
              helperText={!(toNum(paymentAmount) > 0) ? 'Enter COD amount (> 0)' : ' '}
              sx={{
                '& .MuiInputBase-root': {
                  height: 56
                }
              }}
            />
          </Grid>
        )}
      </Grid>

      <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#f5ebf915' }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
            <RadioGroup
              sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
              name="insurance"
              value={insuranceChoice}
              onChange={(e) => dispatch(setInsuranceChoice(e.target.value))}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes – Insurance (Carrier's Risk)" />
              <FormControlLabel value="no" control={<Radio />} label="No – Owner's Risk" />
            </RadioGroup>
            {!insuranceChoice && (
              <Typography sx={{ fontSize: 10, color: 'error.main', mt: 0.5 }}>Please choose an insurance option</Typography>
            )}
            <Typography sx={{ fontSize: 10, mt: 1 }}>Insurance may add charges; see pricing details.</Typography>
          </Grid>
        </Grid>
      </Box>

      {/* UPDATED: Added channel validation to error summary */}
      {showErrors && !isFormValid && (
        <Box sx={{ mt: 2 }}>
          <Typography color="error" variant="body2">
            Please fix the highlighted fields above and ensure pickup & destination are serviceable before continuing.
          </Typography>
          <Box sx={{ mt: 1 }}>
            <Typography variant="caption" color={pickupOk ? 'success.main' : 'text.secondary'}>
              Pickup check: {pickupOk ? 'OK' : pickupPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
            </Typography>
            <br />
            <Typography variant="caption" color={deliverOk ? 'success.main' : 'text.secondary'}>
              Destination check: {deliverOk ? 'OK' : deliverPincode ? 'Requires a valid/serviceable pincode' : 'Enter pincode and check'}
            </Typography>
            <br />
            <Typography variant="caption" color={packagesOk ? 'success.main' : 'text.secondary'}>
              Packages: {packagesOk ? 'OK' : 'Fill valid weight & dimensions for all packages'}
            </Typography>
            <br />
            <Typography variant="caption" color={codOk ? 'success.main' : 'text.secondary'}>
              COD amount: {codOk ? 'OK' : 'Enter COD amount greater than 0'}
            </Typography>
            <br />
            <Typography variant="caption" color={channelOk ? 'success.main' : 'text.secondary'}>
              Channel: {channelOk ? 'OK' : 'Please select a channel'}
            </Typography>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          mt: 3,
          display: 'flex',
          justifyContent: { xs: 'stretch', sm: 'flex-end' }
        }}
      >
        <Button
          fullWidth={isSmDown}
          variant="contained"
          onClick={handleNextClick}
          disabled={!isFormValid}
          title={!isFormValid ? 'Fill all required fields & pass checks to continue' : 'Continue'}
        >
          Next
        </Button>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Channel Selection Dialog */}
      <Dialog
        open={openChannelDialog}
        onClose={handleCloseChannelDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
          Select Channel
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            placeholder="Search Channel"
            value={searchChannel}
            onChange={(e) => setSearchChannel(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Popular Channels
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
            {filteredChannels.map((ch) => (
              <Button
                key={ch.value}
                variant="outlined"
                onClick={() => handleChannelSelect(ch.value)}
                sx={{
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  borderColor: 'rgba(0, 0, 0, 0.23)',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(25, 118, 210, 0.04)'
                  }
                }}
              >
                <Avatar
                  src={ch.image}
                  sx={{ width: 24, height: 24, mr: 2 }}
                  alt={ch.label}
                />
                {ch.label}
              </Button>
            ))}
          </Box>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={handleOpenCreateChannelDialog}
            sx={{
              mt: 2,
              borderColor: 'rgba(0, 0, 0, 0.23)',
              '&:hover': {
                borderColor: 'primary.main',
                backgroundColor: 'rgba(25, 118, 210, 0.04)'
              }
            }}
          >
            + Add New Channel
          </Button>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseChannelDialog}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create Channel Dialog */}
      <Dialog
        open={openCreateChannelDialog}
        onClose={handleCloseCreateChannelDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
          Create Channel
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Channel Details
          </Typography>

          <TextField
            fullWidth
            label="Channel Name"
            value={newChannelName}
            onChange={(e) => setNewChannelName(e.target.value)}
            placeholder="Channel Name"
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Default Preference
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Default Pickup Location
            </Typography>
            <Select
              fullWidth
              value={defaultPickupLocation}
              onChange={(e) => setDefaultPickupLocation(e.target.value)}
              displayEmpty
              size="small"
            >
              <MenuItem value="">Select Facility</MenuItem>
              <MenuItem value="facility1">Main Facility</MenuItem>
              <MenuItem value="facility2">Warehouse 1</MenuItem>
              <MenuItem value="facility3">Warehouse 2</MenuItem>
            </Select>
            <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
              This will be your default pickup location for orders from this channel
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Default Brand Name
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter Brand Name"
              value={defaultBrandName}
              onChange={(e) => setDefaultBrandName(e.target.value)}
              size="small"
            />
            <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
              This brand name will appear on invoices, shipping labels, and WhatsApp communications for all orders in this channel - enhancing your brand's visibility.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseCreateChannelDialog}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreateNewChannel}
            disabled={!newChannelName.trim()}
          >
            Create Channel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}