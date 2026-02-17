import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  MenuItem,
  Alert,
  Chip
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useDispatch, useSelector } from 'react-redux';
import { calculateShipping, resetRateCalculatorState } from '../../../api/rateCalculator/rateCalculatorSlice';

const VOL_DIVISOR = 5000; // cm volumetric divisor (kg)

const computeChargeableWeightGrams = (dimensions, actualWeightKg) => {
  const volKg = dimensions.reduce((sum, d) => {
    const qty = Number(d.qty) || 0;
    const l = Number(d.length) || 0;
    const w = Number(d.width) || 0;
    const h = Number(d.height) || 0;
    const itemVolKg = (l * w * h) / VOL_DIVISOR; // per piece
    return sum + itemVolKg * qty;
  }, 0);

  const actualKg = Number(actualWeightKg) || 0;
  const chargeableKg = Math.max(actualKg, volKg);
  return Math.ceil(chargeableKg * 1000); // grams
};

export default function ShippingCalculator() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.rateCalculator);

  const defaultForm = {
    origin: '',
    destination: '',
    mode: 'Pre-paid',
    invoice_value: '',
    cod_amount: '',
    profit: '',
    weight: '',
    insurance: 'no'
  };

  const defaultDims = [{ qty: 1, length: 10, height: 10, width: 10 }];

  const [formData, setFormData] = useState(defaultForm);
  const [dimensions, setDimensions] = useState(defaultDims);
  const [showResults, setShowResults] = useState(false);
  const [courierData, setCourierData] = useState([]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleChange = (index, field, value) => {
    const newDims = [...dimensions];
    newDims[index][field] = value;
    setDimensions(newDims);
  };

  const addMore = () => {
    setDimensions((prev) => [...prev, { qty: 1, length: 0, height: 0, width: 0 }]);
  };

  const removeDim = (index) => {
    setDimensions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    setFormData(defaultForm);
    setDimensions(defaultDims);
    setShowResults(false);
    setCourierData([]);
    dispatch(resetOrderState());
  };

  const handleCalculate = async () => {
    // Build API payload per new spec
    const chargeableWeight = computeChargeableWeightGrams(dimensions, formData.weight);

    const paymentType = formData.mode === 'COD' ? 'COD' : formData.mode || 'Pre-paid';
    const cod = paymentType === 'COD' ? Number(formData.cod_amount || 0) : 0;

    const apiPayload = {
      billingMode: 'E', // surface/standard; change if your backend expects something else
      chargeableWeight, // grams
      originPincode: String(formData.origin).trim(),
      destinationPincode: String(formData.destination).trim(),
      shipmentStatus: 'Delivered', // per doc example; adjust if your backend uses other statuses
      paymentType, // "Prepaid" | "COD" | "ToPay" | "FranchiseToPay"
      cod // number
    };

    try {
      const response = await dispatch(calculateShipping(apiPayload)).unwrap();

      if (response?.success && Array.isArray(response.data)) {
        setCourierData(response.data);
        setShowResults(true);
      } else {
        setCourierData([]);
        setShowResults(false);
      }
    } catch (err) {
      console.error('API call failed:', err);
      setCourierData([]);
      setShowResults(false);
    }
  };

  const toCurrency = (n) => (n == null ? '-' : `₹ ${Number(n).toFixed(2)}`);
  const gramsToKg = (g) => (g == null ? '-' : `${(Number(g) / 1000).toFixed(2)} kg`);

  return (
    <Grid container spacing={2} p={2}>
      {/* Left Section */}
      <Grid item xs={12} md={6}>
        <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            Shipping Rate Calculator
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {typeof error === 'string' ? error : error?.message || 'Something went wrong'}
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Origin Pincode"
                required
                size="small"
                value={formData.origin}
                onChange={(e) => handleFieldChange('origin', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Destination Pincode"
                required
                size="small"
                value={formData.destination}
                onChange={(e) => handleFieldChange('destination', e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Payment Mode"
                required
                size="small"
                value={formData.mode}
                onChange={(e) => handleFieldChange('mode', e.target.value)}
              >
                <MenuItem value="Pre-paid">Prepaid</MenuItem>
                <MenuItem value="COD">COD</MenuItem>
                <MenuItem value="ToPay">To Pay</MenuItem>
                <MenuItem value="FranchiseToPay">Franchise To Pay</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Approx Weight (Kg)"
                required
                size="small"
                value={formData.weight}
                onChange={(e) => handleFieldChange('weight', e.target.value)}
                helperText="Actual shipment weight"
              />
            </Grid>

            {formData.mode === 'COD' && (
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="COD Amount"
                  size="small"
                  value={formData.cod_amount}
                  onChange={(e) => handleFieldChange('cod_amount', e.target.value)}
                />
              </Grid>
            )}
          </Grid>

          {/* Dimensions */}
          <Box mt={3} p={2} borderRadius={2} sx={{ bgcolor: '#f6f0ff' }}>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Typography fontWeight="bold">Dimensions in cm</Typography>
              <Chip size="small" label="Volumetric divisor 5000" variant="outlined" />
            </Box>

            {dimensions.map((dim, index) => (
              <Grid sx={{ display: 'flex' }} key={index}>
                <Grid container spacing={1} alignItems="center" mb={1}>
                  <Grid item xs={3}>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      label="Qty"
                      value={dim.qty}
                      onChange={(e) => handleChange(index, 'qty', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      label="Length"
                      value={dim.length}
                      onChange={(e) => handleChange(index, 'length', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      label="Height"
                      value={dim.height}
                      onChange={(e) => handleChange(index, 'height', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      label="Width"
                      value={dim.width}
                      onChange={(e) => handleChange(index, 'width', e.target.value)}
                    />
                  </Grid>
                </Grid>

                {index > 0 && (
                  <Button color="error" onClick={() => removeDim(index)}>
                    X
                  </Button>
                )}
              </Grid>
            ))}

            <Button variant="contained" color="error" onClick={addMore}>
              + Add More
            </Button>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Insurance (kept for UI, not sent to API) */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>Insurance?</Typography>
              <RadioGroup row value={formData.insurance} onChange={(e) => handleFieldChange('insurance', e.target.value)}>
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>
          </Grid>

          <Box mt={2} display="flex" gap={2}>
            <Button variant="contained" sx={{ flex: 1, bgcolor: 'green' }} onClick={handleCalculate} disabled={loading}>
              {loading ? 'Calculating...' : 'Calculate'}
            </Button>
            <Button variant="outlined" sx={{ flex: 1 }} onClick={handleReset}>
              Reset
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* Right Section */}
      <Grid item xs={12} md={6}>
        {!showResults ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            <img
              src="https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjc4LTE3Ny1wLWwxNjRxd2l4LnBuZw.png"
              alt="India"
              style={{ width: '70%', opacity: 0.8 }}
            />
          </Box>
        ) : (
          courierData.map((c, idx) => (
            <Accordion key={idx} sx={{ mb: 1, borderRadius: 2 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box width="100%">
                  <Box display="flex" justifyContent="space-between" width="100%" alignItems="center" p={1}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography fontWeight="bold">Zone {c.zone ?? '-'}</Typography>
                      <LocalShippingIcon />
                    </Box>

                    <Box textAlign="right">
                      <Typography fontWeight="bold">{toCurrency(c.total_amount)}</Typography>
                      <Typography variant="caption">Gross: {toCurrency(c.gross_amount)}</Typography>
                    </Box>
                  </Box>

                  <Box mt={1} display="flex" justifyContent="space-between">
                    <Typography>
                      Status: <strong>{c.status ?? '-'}</strong>
                    </Typography>
                    <Typography>Charged Weight: {gramsToKg(c.charged_weight)}</Typography>
                  </Box>

                  <Button variant="contained" color="success" sx={{ bgcolor: '#109D29', mt: 1 }} fullWidth>
                    Charges Bifurcation
                  </Button>
                </Box>
              </AccordionSummary>

              <AccordionDetails>
                <Box mt={1}>
                  <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    Zone: <LocationOnIcon fontSize="small" /> {c.zone ?? '-'}
                  </Typography>

                  <Divider sx={{ my: 1 }} />

                  <Typography>Delivery (DL): {toCurrency(c.charge_DL)}</Typography>
                  <Typography>COD Charge: {toCurrency(c.charge_COD)}</Typography>
                  <Typography>Peak: {toCurrency(c.charge_PEAK)}</Typography>
                  <Typography>DPH: {toCurrency(c.charge_DPH)}</Typography>

                  <Divider sx={{ my: 1 }} />

                  <Typography fontWeight="bold" mb={0.5}>
                    Taxes
                  </Typography>
                  <Typography>CGST: {toCurrency(c?.tax_data?.CGST)}</Typography>
                  <Typography>SGST: {toCurrency(c?.tax_data?.SGST)}</Typography>
                  <Typography>IGST: {toCurrency(c?.tax_data?.IGST)}</Typography>
                  <Typography>Service Tax: {toCurrency(c?.tax_data?.service_tax)}</Typography>
                  <Typography>Swachh Bharat: {toCurrency(c?.tax_data?.swacch_bharat_tax)}</Typography>
                  <Typography>Krishi Kalyan: {toCurrency(c?.tax_data?.krishi_kalyan_cess)}</Typography>
                </Box>
              </AccordionDetails>
            </Accordion>
          ))
        )}
      </Grid>
    </Grid>
  );
}
