import React, { useState } from "react";
import {
  Box, Grid, TextField, Typography, Select, MenuItem,
  Button, Checkbox, InputLabel, FormControl, FormControlLabel, Switch, Divider,
  RadioGroup,
  Radio,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { display } from "@mui/system";
export default function CreateOrderFormB2B() {
  const [pickupPincode, setPickupPincode] = useState("");
  const [deliverPincode, setDeliverPincode] = useState("");
  const [weight, setWeight] = useState(1);
  const [qty, setQty] = useState(1);
  const [length, setLength] = useState(10);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(10);
  const [paymentMode, setPaymentMode] = useState("Prepaid");
  const [invoiceValue, setInvoiceValue] = useState(100);
  // const [insurance, setInsurance] = useState(false);
  const [appointmentDelivery, setAppointmentDelivery] = useState(false);
  const [insurance, setInsurance] = useState("No"); // default = No
  const [appointment, setAppointment] = useState(false);

  const [unit, setUnit] = useState("CM");

  const [packages, setPackages] = useState([
    { weight: "", qty: "", length: "", width: "", height: "" },
  ]);

  const handleChange = (index, field, value) => {
    const newPackages = [...packages];
    newPackages[index][field] = value;
    setPackages(newPackages);
  };

  const handleAddMore = () => {
    setPackages([
      ...packages,
      { weight: "", qty: "", length: "", width: "", height: "" },
    ]);
  };

  // remove function
  const handleRemove = (index) => {
    setPackages((prev) => prev.filter((_, i) => i !== index));
  };


  // Example state (if you're not already storing it in packages[])
  const [formData, setFormData] = useState({
    noOfBox: "",
    totalWeight: "",
  });

  // Reusable handler
  const handleChangeFields = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  return (
    <Box sx={{ p: 3, backgroundColor: '#fff', borderRadius: 2, mx: 'auto', border: '1px solid #ccc' }}>
      {/* Pickup & Destination Details */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        Pickup & Destination Details
      </Typography>
      

      {/* <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <TextField
              label="Pickup Area Pincode"
              variant="outlined"
              fullWidth
              value={pickupPincode}
              onChange={(e) => setPickupPincode(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Deliver Area Pincode"
              variant="outlined"
              fullWidth
              value={deliverPincode}
              onChange={(e) => setDeliverPincode(e.target.value)}
            />
          </Grid>
        </Grid> */}

      <Divider sx={{ my: 2 }} />

      {/* Weight & Dimensions */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        Weight & Dimensions (In cm)
      </Typography>

      <Box>
        {/* No of Box & Total Weight */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs="auto">
            <TextField
              label="No of Box"
              type="number"
            // defaultValue={0}   // ✅ allows editing
            />
          </Grid>

          <Grid item xs="auto">
            <TextField
              label="Total weight"
              type="number"
              // defaultValue={0}   // ✅ allows editing
              sx={{ width: 'auto', minWidth: 120 }}
            />
          </Grid>

          <Grid item xs="auto">
            <FormControl sx={{ minWidth: 100 }}>
              <InputLabel>Unit</InputLabel>
              <Select value={unit} label="Unit" onChange={(e) => setUnit(e.target.value)} size="small">
                <MenuItem value="CM">CM</MenuItem>
                <MenuItem value="Inch">Inch</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      <Box
        sx={{
          p: 2,
          borderRadius: 2,
          // background: "linear-gradient(90deg, #5e4fc6, #7d5dfd)",
          mb: 2
        }}
      >
        {packages.map((pkg, index) => (
          <Grid container spacing={2} key={index} sx={{ mb: 1 }}>
            <Grid item xs={2}>
              <TextField
                label="Qty"
                type="number"
                fullWidth
                value={pkg.qty}
                onChange={(e) => handleChange(index, 'qty', e.target.value)}
                InputProps={{ style: { color: 'black' } }} // text color white
                InputLabelProps={{
                  sx: {
                    color: 'black', // default label color (before typing)
                    '&.Mui-focused': { color: 'black' }, // when focused
                    '&.MuiFormLabel-filled': { color: 'black' } // when value is entered
                  }
                }}
              />
            </Grid>
            <Grid item xs={2}>
              <TextField
                label="Length"
                type="number"
                fullWidth
                value={pkg.length}
                onChange={(e) => handleChange(index, 'length', e.target.value)}
                InputProps={{ style: { color: 'black' } }} // text color white
                InputLabelProps={{
                  sx: {
                    color: 'black', // default label color (before typing)
                    '&.Mui-focused': { color: 'black' }, // when focused
                    '&.MuiFormLabel-filled': { color: 'black' } // when value is entered
                  }
                }}
              />
            </Grid>
            <Grid item xs={2}>
              <TextField
                label="Width"
                type="number"
                fullWidth
                value={pkg.width}
                onChange={(e) => handleChange(index, 'width', e.target.value)}
                InputProps={{ style: { color: 'black' } }} // text color white
                InputLabelProps={{
                  sx: {
                    color: 'black', // default label color (before typing)
                    '&.Mui-focused': { color: 'black' }, // when focused
                    '&.MuiFormLabel-filled': { color: 'black' } // when value is entered
                  }
                }}
              />
            </Grid>
            <Grid item xs={2}>
              <TextField
                label="Height"
                type="number"
                fullWidth
                value={pkg.height}
                onChange={(e) => handleChange(index, 'height', e.target.value)}
                InputProps={{ style: { color: 'black' } }} // text color white
                InputLabelProps={{
                  sx: {
                    color: 'black', // default label color (before typing)
                    '&.Mui-focused': { color: 'black' }, // when focused
                    '&.MuiFormLabel-filled': { color: 'black' } // when value is entered
                  }
                }}
              />
            </Grid>

            {/* Add More OR Remove */}
            <Grid item xs={2} sx={{ display: 'flex', alignItems: 'center' }}>
              {index === packages.length - 1 ? (
                <Button variant="contained" sx={{ backgroundColor: '#1fa650' }} onClick={handleAddMore}>
                  + Add More
                </Button>
              ) : (
                <IconButton color="black" sx={{ bgcolor: 'white' }} onClick={() => handleRemove(index)}>
                  <CloseIcon />
                </IconButton>
              )}
            </Grid>
          </Grid>
        ))}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Mode & Invoice Details */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        Mode & Invoice Details
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Select fullWidth value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
            <MenuItem value="Prepaid">Prepaid</MenuItem>
            <MenuItem value="COD">COD</MenuItem>
          </Select>
        </Grid>

        \

        {/* Show COD field only */}
        {paymentMode === 'COD' && (
          <Grid item xs={6}>
            <TextField label="COD Amount" type="number" fullWidth value={invoiceValue} onChange={(e) => setCodValue(e.target.value)} />
          </Grid>
        )}
      </Grid>

      <Box
        sx={{
          mt: 2,
          p: 2,
          borderRadius: 2,
          backgroundColor: '#f5ebf915'
        }}
      >
        <Grid container alignItems="flex-start" spacing={4} direction="row">
          {/* Insurance */}
          <Grid item xs={6}>
            <Typography sx={{ fontWeight: 600, mb: 1 }}>Insurance?</Typography>
            <RadioGroup name="insurance" value={insurance} onChange={(e) => setInsurance(e.target.value)}>
              <FormControlLabel value="yes" control={<Radio />} label="Yes Get Delhivery's Insurance (Carrier's Risk)" />
              <FormControlLabel value="no" control={<Radio />} label="No Ship with Owners Risk" />
            </RadioGroup>
            <Typography sx={{ fontSize: 10, mt: 1 }}>
              Getting insurance may include additional costs, please read the pricing file for insurance pricing details
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={appointment}
                  onChange={(e) => setAppointment(e.target.checked)}
                  inputProps={{ 'aria-label': 'Appointment Based Delivery' }}
                />
              }
              label="Appointment Based Delivery"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Buttons */}
      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button variant="contained" sx={{ backgroundColor: '#1fa650' }}>
          Search Courier Partner
        </Button>
        <Button variant="outlined" color="error">
          Reset
        </Button>
        

      </Box>
    </Box>
  );
}
