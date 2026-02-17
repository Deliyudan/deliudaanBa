// import React, { useState } from 'react';
// import {
//   Box,
//   Grid,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Divider,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
//   MenuItem,
//   Alert,
//   Chip
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import { useDispatch, useSelector } from 'react-redux';
// import { calculateShipping, resetRateCalculatorState } from '../../api/rateCalculator/rateCalculatorSlice';

// const VOL_DIVISOR = 5000; // cm volumetric divisor (kg)

// const computeChargeableWeightGrams = (dimensions, actualWeightKg) => {
//   const volKg = dimensions.reduce((sum, d) => {
//     const qty = Number(d.qty) || 0;
//     const l = Number(d.length) || 0;
//     const w = Number(d.width) || 0;
//     const h = Number(d.height) || 0;
//     const itemVolKg = (l * w * h) / VOL_DIVISOR; // per piece
//     return sum + itemVolKg * qty;
//   }, 0);

//   const actualKg = Number(actualWeightKg) || 0;
//   const chargeableKg = Math.max(actualKg, volKg);
//   return Math.ceil(chargeableKg * 1000); // grams
// };

// export default function ShippingCalculator() {
//   const dispatch = useDispatch();
//   const { data, loading, error } = useSelector((state) => state.rateCalculator);

//   const defaultForm = {
//     origin: '',
//     destination: '',
//     billingMode: 'S',
//     shipmentStatus: 'Delivered',
//     mode: 'Pre-paid',
//     invoice_value: '',
//     cod_amount: '',
//     profit: '',
//     weight: '',
//     insurance: 'no'
//   };

//   const defaultDims = [{ qty: 1, length: 10, height: 10, width: 10 }];

//   const [formData, setFormData] = useState(defaultForm);
//   const [dimensions, setDimensions] = useState(defaultDims);
//   const [showResults, setShowResults] = useState(false);
//   const [courierData, setCourierData] = useState([]);

//   const handleFieldChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleChange = (index, field, value) => {
//     const newDims = [...dimensions];
//     newDims[index][field] = value;
//     setDimensions(newDims);
//   };

//   const addMore = () => {
//     setDimensions((prev) => [...prev, { qty: 1, length: 0, height: 0, width: 0 }]);
//   };

//   const removeDim = (index) => {
//     setDimensions((prev) => prev.filter((_, i) => i !== index));
//   };

//   const handleReset = () => {
//     setFormData(defaultForm);
//     setDimensions(defaultDims);
//     setShowResults(false);
//     setCourierData([]);
//     dispatch(resetOrderState());
//   };

//   const handleCalculate = async () => {
//     // Build API payload per new spec
//     const chargeableWeight = computeChargeableWeightGrams(dimensions, formData.weight);

//     const paymentType = formData.mode === 'COD' ? 'COD' : formData.mode || 'Pre-paid';
//     const cod = paymentType === 'COD' ? Number(formData.cod_amount || 0) : 0;

//     const apiPayload = {
//       billingMode: formData.billingMode, // surface/standard; change if your backend expects something else
//       chargeableWeight, // grams
//       originPincode: String(formData.origin).trim(),
//       destinationPincode: String(formData.destination).trim(),
//       shipmentStatus: formData.shipmentStatus, // per doc example; adjust if your backend uses other statuses
//       paymentType, // "Prepaid" | "COD" | "ToPay" | "FranchiseToPay"
//       cod // number
//     };

//     try {
//       const response = await dispatch(calculateShipping(apiPayload)).unwrap();

//       if (response?.success && Array.isArray(response.data)) {
//         setCourierData(response.data);
//         setShowResults(true);
//       } else {
//         setCourierData([]);
//         setShowResults(false);
//       }
//     } catch (err) {
//       console.error('API call failed:', err);
//       setCourierData([]);
//       setShowResults(false);
//     }
//   };

//   const toCurrency = (n) => (n == null ? '-' : `₹ ${Number(n).toFixed(2)}`);
//   const gramsToKg = (g) => (g == null ? '-' : `${(Number(g) / 1000).toFixed(2)} kg`);

//   return (
//     <Grid container spacing={2} p={2}>
//       {/* Left Section */}
//       <Grid item xs={12} md={6}>
//         <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
//           <Typography variant="h6" fontWeight="bold" mb={2}>
//             Shipping Rate Calculator
//           </Typography>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {typeof error === 'string' ? error : error?.message || 'Something went wrong'}
//             </Alert>
//           )}

//           <Grid container spacing={2}>
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Origin Pincode"
//                 required
//                 size="small"
//                 value={formData.origin}
//                 onChange={(e) => handleFieldChange('origin', e.target.value)}
//               />
//             </Grid>
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Destination Pincode"
//                 required
//                 size="small"
//                 value={formData.destination}
//                 onChange={(e) => handleFieldChange('destination', e.target.value)}
//               />
//             </Grid>

//             {/* <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Billing Mode"
//                 required
//                 size="small"
//                 value={formData.billingMode}
//                 onChange={(e) => handleFieldChange('billingMode', e.target.value)}
//               >
//                 <MenuItem value="S">Surface</MenuItem>
//                 <MenuItem value="E">Express</MenuItem>
//               </TextField>
//             </Grid> */}

//             {/* <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Status"
//                 required
//                 size="small"
//                 value={formData.shipmentStatus}
//                 onChange={(e) => handleFieldChange('shipmentStatus', e.target.value)}
//               >
//                 <MenuItem value="Delivered">Delivered</MenuItem>
//                 <MenuItem value="RTO">RTO</MenuItem>
//                 <MenuItem value="DTO">DTO</MenuItem>
//               </TextField>
//             </Grid> */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Payment Mode"
//                 required
//                 size="small"
//                 value={formData.mode}
//                 onChange={(e) => handleFieldChange('mode', e.target.value)}
//               >
//                 <MenuItem value="Pre-paid">Prepaid</MenuItem>
//                 <MenuItem value="COD">COD</MenuItem>
//                 <MenuItem value="ToPay">To Pay</MenuItem>
//                 <MenuItem value="FranchiseToPay">Franchise To Pay</MenuItem>
//               </TextField>
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Approx Weight (Kg)"
//                 required
//                 size="small"
//                 value={formData.weight}
//                 onChange={(e) => handleFieldChange('weight', e.target.value)}
//                 helperText="Actual shipment weight"
//               />
//             </Grid>

//             {formData.mode === 'COD' && (
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="COD Amount"
//                   size="small"
//                   value={formData.cod_amount}
//                   onChange={(e) => handleFieldChange('cod_amount', e.target.value)}
//                 />
//               </Grid>
//             )}
//           </Grid>

//           {/* Dimensions */}
//           <Box mt={3} p={2} borderRadius={2} sx={{ bgcolor: '#f6f0ff' }}>
//             <Box display="flex" alignItems="center" gap={1} mb={1}>
//               <Typography fontWeight="bold">Dimensions in cm</Typography>
//               <Chip size="small" label="Volumetric divisor 5000" variant="outlined" />
//             </Box>

//             {dimensions.map((dim, index) => (
//               <Grid sx={{ display: 'flex' }} key={index}>
//                 <Grid container spacing={1} alignItems="center" mb={1}>
//                   <Grid item xs={3}>
//                     <TextField
//                       size="small"
//                       fullWidth
//                       type="number"
//                       label="Qty"
//                       value={dim.qty}
//                       onChange={(e) => handleChange(index, 'qty', e.target.value)}
//                     />
//                   </Grid>
//                   <Grid item xs={3}>
//                     <TextField
//                       size="small"
//                       fullWidth
//                       type="number"
//                       label="Length"
//                       value={dim.length}
//                       onChange={(e) => handleChange(index, 'length', e.target.value)}
//                     />
//                   </Grid>
//                   <Grid item xs={3}>
//                     <TextField
//                       size="small"
//                       fullWidth
//                       type="number"
//                       label="Height"
//                       value={dim.height}
//                       onChange={(e) => handleChange(index, 'height', e.target.value)}
//                     />
//                   </Grid>
//                   <Grid item xs={3}>
//                     <TextField
//                       size="small"
//                       fullWidth
//                       type="number"
//                       label="Width"
//                       value={dim.width}
//                       onChange={(e) => handleChange(index, 'width', e.target.value)}
//                     />
//                   </Grid>
//                 </Grid>

//                 {index > 0 && (
//                   <Button color="error" onClick={() => removeDim(index)}>
//                     X
//                   </Button>
//                 )}
//               </Grid>
//             ))}

//             <Button variant="contained" color="error" onClick={addMore}>
//               + Add More
//             </Button>
//           </Box>

//           <Divider sx={{ my: 2 }} />

//           {/* Insurance (kept for UI, not sent to API) */}
//           <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <Typography>Insurance?</Typography>
//               <RadioGroup row value={formData.insurance} onChange={(e) => handleFieldChange('insurance', e.target.value)}>
//                 <FormControlLabel value="yes" control={<Radio />} label="Yes" />
//                 <FormControlLabel value="no" control={<Radio />} label="No" />
//               </RadioGroup>
//             </Grid>
//           </Grid>

//           <Box mt={2} display="flex" gap={2}>
//             <Button variant="contained" sx={{ flex: 1, bgcolor: 'green' }} onClick={handleCalculate} disabled={loading}>
//               {loading ? 'Calculating...' : 'Calculate'}
//             </Button>
//             <Button variant="outlined" sx={{ flex: 1 }} onClick={handleReset}>
//               Reset
//             </Button>
//           </Box>
//         </Paper>
//       </Grid>

//       {/* Right Section */}
//       <Grid item xs={12} md={6}>
//         {!showResults ? (
//           <Box display="flex" justifyContent="center" alignItems="center" height="100%">
//             <img
//               src="https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjc4LTE3Ny1wLWwxNjRxd2l4LnBuZw.png"
//               alt="India"
//               style={{ width: '70%', opacity: 0.8 }}
//             />
//           </Box>
//         ) : (
//           courierData.map((c, idx) => (
//             <Accordion key={idx} sx={{ mb: 1, borderRadius: 2 }}>
//               <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//                 <Box width="100%">
//                   <Box display="flex" justifyContent="space-between" width="100%" alignItems="center" p={1}>
//                     <Box display="flex" alignItems="center" gap={1}>
//                       <Typography fontWeight="bold">Zone {c.zone ?? '-'}</Typography>
//                       <LocalShippingIcon />
//                     </Box>

//                     <Box textAlign="right">
//                       <Typography fontWeight="bold">{toCurrency(c.total_amount)}</Typography>
//                       <Typography variant="caption">Gross: {toCurrency(c.gross_amount)}</Typography>
//                     </Box>
//                   </Box>

//                   <Box mt={1} display="flex" justifyContent="space-between">
//                     <Typography>
//                       Status: <strong>{c.status ?? '-'}</strong>
//                     </Typography>
//                     <Typography>Charged Weight: {gramsToKg(c.charged_weight)}</Typography>
//                   </Box>

//                   <Button variant="contained" color="success" sx={{ bgcolor: '#109D29', mt: 1 }} fullWidth>
//                     Charges Bifurcation
//                   </Button>
//                 </Box>
//               </AccordionSummary>

//               <AccordionDetails>
//                 <Box mt={1}>
//                   <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                     Zone: <LocationOnIcon fontSize="small" /> {c.zone ?? '-'}
//                   </Typography>

//                   <Divider sx={{ my: 1 }} />

//                   <Typography>Delivery (DL): {toCurrency(c.charge_DL)}</Typography>
//                   <Typography>COD Charge: {toCurrency(c.charge_COD)}</Typography>
//                   <Typography>Peak: {toCurrency(c.charge_PEAK)}</Typography>
//                   <Typography>DPH: {toCurrency(c.charge_DPH)}</Typography>

//                   <Divider sx={{ my: 1 }} />

//                   <Typography fontWeight="bold" mb={0.5}>
//                     Taxes
//                   </Typography>
//                   <Typography>CGST: {toCurrency(c?.tax_data?.CGST)}</Typography>
//                   <Typography>SGST: {toCurrency(c?.tax_data?.SGST)}</Typography>
//                   <Typography>IGST: {toCurrency(c?.tax_data?.IGST)}</Typography>
//                   <Typography>Service Tax: {toCurrency(c?.tax_data?.service_tax)}</Typography>
//                   <Typography>Swachh Bharat: {toCurrency(c?.tax_data?.swacch_bharat_tax)}</Typography>
//                   <Typography>Krishi Kalyan: {toCurrency(c?.tax_data?.krishi_kalyan_cess)}</Typography>
//                 </Box>
//               </AccordionDetails>
//             </Accordion>
//           ))
//         )}
//       </Grid>
//     </Grid>
//   );
// }

// ------------------------------
//  Shipping Rate Calculator Page
// ------------------------------
import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  RadioGroup,
  FormControlLabel,
  MenuItem,
  Alert,
  Chip,
  Avatar,
  Radio,
  Collapse
} from '@mui/material';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import courierLogos from '../../assets/courier-logo';
import { useDispatch, useSelector } from 'react-redux';
import { calculateShipping, resetRateCalculatorState } from '../../api/rateCalculator/rateCalculatorSlice';

const BRAND = {
  primary: '#602182',
  primarySoft: '#f6f0ff',
  accent: '#22a53b',
  accentSoft: '#e4f8ea',
  borderSoft: 'rgba(96,33,130,0.12)'
};

const VOL_DIVISOR = 5000;

const computeChargeableWeightGrams = (dimensions, actualWeightKg) => {
  const volKg = dimensions.reduce((sum, d) => {
    const qty = Number(d.qty) || 0;
    const l = Number(d.length) || 0;
    const w = Number(d.width) || 0;
    const h = Number(d.height) || 0;
    const itemVolKg = (l * w * h) / VOL_DIVISOR;
    return sum + itemVolKg * qty;
  }, 0);

  const actualKg = Number(actualWeightKg) || 0;
  const chargeableKg = Math.max(actualKg, volKg);
  return Math.ceil(chargeableKg * 1000);
};

export default function ShippingCalculator() {
  const dispatch = useDispatch();
  const [isCalculating, setIsCalculating] = useState(false);
  const { error } = useSelector((state) => state.rateCalculator);

  const defaultForm = {
    origin: '',
    destination: '',
    shipmentStatus: 'Delivered',
    mode: 'Pre-paid',
    cod_amount: '',
    weight: '',
    price: '',
    insurance: 'no'
  };

  const defaultDims = [{ qty: 1, length: 10, height: 10, width: 10 }];

  const [formData, setFormData] = useState(defaultForm);
  const [dimensions, setDimensions] = useState(defaultDims);
  const [showResults, setShowResults] = useState(false);
  const [courierData, setCourierData] = useState([]);
  const [expandedCouriers, setExpandedCouriers] = useState({});

  const handleFieldChange = (field, value) => setFormData((p) => ({ ...p, [field]: value }));

  const handleChangeDim = (index, field, value) => {
    const s = [...dimensions];
    s[index][field] = value;
    setDimensions(s);
  };

  const addDimensionRow = () => setDimensions((p) => [...p, { qty: 1, length: 0, height: 0, width: 0 }]);
  const removeDimensionRow = (index) => setDimensions((p) => p.filter((_, i) => i !== index));

  const handleReset = () => {
    setFormData(defaultForm);
    setDimensions(defaultDims);
    setShowResults(false);
    setCourierData([]);
    setExpandedCouriers({});
    dispatch(resetRateCalculatorState());
  };

  const normalizeResponseToArray = (env, billingMode) => {
    const final = [];
    if (!env) return final;

    const combined = env?.data?.combined;
    const listing = env?.data?.listing;

    // 1) Delhivery
    if (combined?.delhivery?.success && Array.isArray(combined.delhivery.data)) {
      combined.delhivery.data.forEach((d) => {
        // Force distinct names for the two modes
        const distinctName = billingMode === 'E' ? 'Delhivery Air' : 'Delhivery Surface';
        final.push({
          _source: 'delhivery',
          name: distinctName,
          total_amount: d.total_amount ?? d.total_charge ?? null,
          gross_amount: d.gross_amount ?? null,
          charged_weight: d.charged_weight ?? null,
          zone: d.zone ?? null,
          status: d.status ?? null,
          billingMode: billingMode,
          tax_data: d.tax_data ?? {},
          raw: d
        });
      });
    }

    const processShiprocketList = (list) => {
      if (Array.isArray(list)) {
        list.forEach((c) => {
          const courierName = c.courier_name || 'Unknown';
          // Filter: Hide Delhivery from Shiprocket results
          if (courierName.toLowerCase().includes('delhivery')) return;

          final.push({
            _source: 'shiprocket',
            name: courierName,
            total_amount: c.rate ?? c.freight_charge ?? null,
            gross_amount: c.freight_charge ?? null,
            charged_weight: c.charge_weight ?? null,
            zone: c.zone ?? null,
            billingMode: billingMode,
            tax_data: {},
            raw: c,
            estimated_delivery_days: c.estimated_delivery_days,
            etd: c.etd
          });
        });
      }
    };

    if (combined?.shiprocket?.success) processShiprocketList(combined.shiprocket.data?.data?.available_courier_companies);
    if (listing?.shiprocket_services) processShiprocketList(listing.shiprocket_services.available_courier_companies);

    return final;
  };

  const handleCalculate = async () => {
    setIsCalculating(true);
    const chargeableWeight = computeChargeableWeightGrams(dimensions, formData.weight);
    const paymentType = formData.mode === 'COD' ? 'COD' : formData.mode || 'Pre-paid';
    const cod = paymentType === 'COD' ? Number(formData.cod_amount || 0) : 0;

    const basePayload = {
      chargeableWeight,
      originPincode: String(formData.origin).trim(),
      destinationPincode: String(formData.destination).trim(),
      shipmentStatus: formData.shipmentStatus,
      paymentType,
      cod
    };

    try {
      // Call both modes in parallel
      const [resS, resE] = await Promise.allSettled([
        dispatch(calculateShipping({ ...basePayload, billingMode: 'S' })).unwrap(),
        dispatch(calculateShipping({ ...basePayload, billingMode: 'E' })).unwrap()
      ]);

      let allRates = [];
      if (resS.status === 'fulfilled') allRates = [...allRates, ...normalizeResponseToArray(resS.value, 'S')];
      if (resE.status === 'fulfilled') allRates = [...allRates, ...normalizeResponseToArray(resE.value, 'E')];

      setCourierData(allRates);
      setShowResults(allRates.length > 0);
      setExpandedCouriers({});
    } catch (err) {
      console.log(err);
      setShowResults(false);
    } finally {
      setIsCalculating(false);
    }
  };

  const toCurrency = (n) => (n == null ? '-' : `₹ ${Number(n).toFixed(2)}`);

  const gramsToKg = (value) => {
    if (value === null || value === undefined) return '-';
    const n = Number(value);
    return `${(n / 1000).toFixed(2)} kg`;
  };

  const toggleExpand = (key) => {
    setExpandedCouriers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #faf7ff 0%, #f6fbff 50%, #ffffff 100%)', minHeight: '100%', borderRadius: 2 }}>
      <Grid container spacing={2} p={2}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 3, border: `1px solid ${BRAND.borderSoft}`, backgroundColor: '#ffffff', boxShadow: '0 12px 30px rgba(0,0,0,0.03)' }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" fontWeight={700} sx={{ color: BRAND.primary }}>Shipping Rate Calculator</Typography>
              <Typography variant="caption" color="text.secondary">Compare Surface & Express rates simultaneously.</Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{typeof error === 'string' ? error : error?.message || 'Something went wrong'}</Alert>}

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Origin Pincode" required size="small" value={formData.origin} onChange={(e) => handleFieldChange('origin', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Destination Pincode" required size="small" value={formData.destination} onChange={(e) => handleFieldChange('destination', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Approx Weight (Kg)" required size="small" value={formData.weight} onChange={(e) => handleFieldChange('weight', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField select fullWidth label="Payment Mode" required size="small" value={formData.mode} onChange={(e) => handleFieldChange('mode', e.target.value)}>
                  <MenuItem value="Pre-paid">Prepaid</MenuItem>
                  <MenuItem value="COD">COD</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Product Price" required size="small" value={formData.price} onChange={(e) => handleFieldChange('price', e.target.value)} />
              </Grid>
              {formData.mode === 'COD' && (
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="COD Amount" size="small" value={formData.cod_amount} onChange={(e) => handleFieldChange('cod_amount', e.target.value)} />
                </Grid>
              )}
            </Grid>

            <Box mt={3} p={2} borderRadius={2} sx={{ bgcolor: BRAND.primarySoft }}>
              <Typography fontWeight="bold" sx={{ color: BRAND.primary, mb: 1 }}>Dimensions in cm</Typography>
              {dimensions.map((dim, index) => (
                <Grid container spacing={1} alignItems="center" mb={1} key={index}>
                  <Grid item xs={3}><TextField size="small" fullWidth type="number" label="Length" value={dim.length} onChange={(e) => handleChangeDim(index, 'length', e.target.value)} /></Grid>
                  <Grid item xs={3}><TextField size="small" fullWidth type="number" label="Height" value={dim.height} onChange={(e) => handleChangeDim(index, 'height', e.target.value)} /></Grid>
                  <Grid item xs={3}><TextField size="small" fullWidth type="number" label="Width" value={dim.width} onChange={(e) => handleChangeDim(index, 'width', e.target.value)} /></Grid>
                  {index > 0 && <Button color="error" onClick={() => removeDimensionRow(index)}>X</Button>}
                </Grid>
              ))}
              <Button variant="contained" onClick={addDimensionRow} sx={{ mt: 1, bgcolor: BRAND.primary }}>+ Add More</Button>
            </Box>

            <Divider sx={{ my: 2 }} />
            <Box mt={2} display="flex" gap={2}>
              <Button variant="contained" sx={{ flex: 1, bgcolor: BRAND.accent }} onClick={handleCalculate} disabled={isCalculating}>{isCalculating ? 'Calculating...' : 'Calculate'}</Button>
              <Button variant="outlined" sx={{ flex: 1 }} onClick={handleReset}>Reset</Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          {!showResults ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="100%">
              <img src="https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjc4LTE3Ny1wLWwxNjRxd2l4LnBuZw.png" alt="India" style={{ width: '70%', opacity: 0.8 }} />
            </Box>
          ) : (
            (() => {
              // Group by Name AND Mode so Surface/Air stay separate
              const grouped = courierData.reduce((acc, item, idx) => {
                const key = `${item.name}-${item.billingMode}`;
                if (!acc[key]) acc[key] = [];
                acc[key].push({ ...item, __originalIndex: idx });
                return acc;
              }, {});

              const uniqueKeys = Object.keys(grouped);

              return (
                <Box>
                  <Paper elevation={0} sx={{ mb: 2, p: 2, borderRadius: 3, bgcolor: '#ffffff', border: `1px solid ${BRAND.borderSoft}` }}>
                    <Typography variant="subtitle2">Showing <strong>{uniqueKeys.length}</strong> services</Typography>
                  </Paper>

                  {uniqueKeys.map((key) => {
                    const items = grouped[key];
                    const c = items[0];
                    const courierName = String(c.name ?? '').trim();
                    const logo = courierLogos[courierName] || courierLogos[courierName.replace(/\d+kg|Surface|Air/gi, '').trim()] || courierLogos['default'];

                    const freight = c.raw?.freight_charge ?? c.raw?.rate ?? c.raw?.charge_DL ?? c.gross_amount ?? 0;
                    const fuel = c.raw?.charge_FUEL ?? c.raw?.charge_PEAK ?? c.raw?.charge_FOD ?? 0;
                    const gst = (c.tax_data?.CGST ?? 0) + (c.tax_data?.SGST ?? 0);
                    const expanded = Boolean(expandedCouriers[key]);

                    return (
                      <Box key={key} mb={2}>
                        <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden', p: 1.5, backgroundColor: '#ffffff', boxShadow: '0 16px 40px rgba(0,0,0,0.05)' }}>
                          <Box display="flex" alignItems="center" gap={2} p={1}>
                            <Avatar src={logo} alt={courierName} sx={{ width: 56, height: 56, border: `2px solid ${BRAND.primarySoft}`, bgcolor: BRAND.primarySoft, color: BRAND.primary, fontWeight: 700 }}>
                              {!logo && courierName.slice(0, 2).toUpperCase()}
                            </Avatar>
                            <Box flex={1}>
                              <Box display="flex" alignItems="center" gap={1}>
                                <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{c.name}</Typography>
                                <Chip
                                  size="small"
                                  label={c.billingMode === 'E' ? 'Express' : 'Surface'}
                                  sx={{
                                    height: 20, fontSize: '0.65rem', fontWeight: 700,
                                    bgcolor: c.billingMode === 'E' ? '#fff0f0' : '#f0f8ff',
                                    color: c.billingMode === 'E' ? '#d32f2f' : '#1976d2',
                                    border: '1px solid currentColor'
                                  }}
                                />
                              </Box>
                              <Typography variant="body2" color="primary" sx={{ mt: 0.3, color: BRAND.primary }}>Charged Wt : {gramsToKg(c.charged_weight)}</Typography>
                            </Box>
                            <Box textAlign="right" minWidth={120}>
                              <Typography sx={{ fontWeight: 800, fontSize: 20, color: BRAND.accent }}>{toCurrency(c.total_amount)}</Typography>
                              <Typography variant="caption" color="text.secondary">Base: {toCurrency(freight)}</Typography>
                            </Box>
                          </Box>

                          <Box px={2} pt={1} pb={1}>
                            <Button fullWidth variant="contained" sx={{ bgcolor: BRAND.accent, borderRadius: 999 }} onClick={() => toggleExpand(key)} endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}>
                              {expanded ? 'Hide Charges Bifurcation' : 'Charges Bifurcation'}
                            </Button>
                          </Box>

                          <Collapse in={expanded} timeout="auto" unmountOnExit>
                            <Box px={2} pb={2} pt={1}>
                              <Box sx={{ borderRadius: 2, p: 2, background: 'linear-gradient(40deg, rgba(96,33,130,0.96) 0%, rgba(122, 60, 197, 0.73) 60%, rgba(165, 137, 34, 0.9) 100%)', color: '#fff' }}>
                                <Box display="flex" justifyContent="space-between" py={0.6}><Typography variant="body2">Zone :</Typography><Typography sx={{ fontWeight: 600 }}>{c.zone || '-'}</Typography></Box>
                                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', my: 1 }} />
                                <Box display="flex" justifyContent="space-between" py={0.6}><Typography variant="body2">Freight Amount:</Typography><Typography sx={{ fontWeight: 600 }}>{toCurrency(freight)}</Typography></Box>
                                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', my: 1 }} />
                                <Box display="flex" justifyContent="space-between" py={0.6}><Typography variant="body2">Fuel Surcharge:</Typography><Typography sx={{ fontWeight: 600 }}>{toCurrency(fuel)}</Typography></Box>
                                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', my: 1 }} />
                                <Box display="flex" justifyContent="space-between" py={0.6}><Typography variant="body2">GST:</Typography><Typography sx={{ fontWeight: 600 }}>{toCurrency(gst)}</Typography></Box>
                              </Box>
                            </Box>
                          </Collapse>
                        </Paper>
                      </Box>
                    );
                  })}
                </Box>
              );
            })()
          )}
        </Grid>
      </Grid>
    </Box>
  );
}