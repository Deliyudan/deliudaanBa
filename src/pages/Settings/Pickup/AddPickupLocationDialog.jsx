// import React, { useState, useEffect } from "react";
// import {
//     Box,Typography, TextField, Button, Grid, Checkbox, FormControlLabel,Card, CardContent,
//     Divider,SvgIcon, FormControl, Select, MenuItem, Stack, Dialog, DialogContent, DialogTitle,
//     IconButton, Snackbar, Alert,} from "@mui/material";
// import { useDispatch, useSelector } from "react-redux";
// import CloseIcon from "@mui/icons-material/Close";
// import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
// import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
// import Brightness5OutlinedIcon from "@mui/icons-material/Brightness5Outlined";
// import Brightness7OutlinedIcon from "@mui/icons-material/Brightness7Outlined";
// import Brightness3OutlinedIcon from "@mui/icons-material/Brightness3Outlined";
// import NightsStayOutlinedIcon from "@mui/icons-material/NightsStayOutlined";

// import { addPickupLocation } from "../../../store/settings/pickupLocation/pickupLocationAddSlice";

// const AddPickupLocationDialog = ({ open, onClose }) => {
//     const dispatch = useDispatch();
//     const { loading, error, data } = useSelector((state) => state.pickup);

//     const [formData, setFormData] = useState({
//         business_name: "Cloudy Logistics 10",
//         contact_person: "Kaluram",
//         pickup_location_contact: "7440504882",
//         email: "pickup@example.com",
//         address_1: "127 Street",
//         address_2: "127 Street",
//         city: "KHANDWA",
//         state: "Madhya Pradesh",
//         pincode: 450337,
//         default_pickup_slot: {
//             icon: "🚚",
//             stage: "Mid Day",
//             time_from: "12:00",
//             time_to: "15:00",
//         },
//         working_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
//         return_details: true,
//         return_address: {
//             address_line: "129 Return St",
//             city: "KHANDWA",
//             pincode: 450337,
//         },
//     });

//     const [slot, setSlot] = useState("Mid Day");
//     const [sameAsPickup, setSameAsPickup] = useState(true);
//     const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

//     const pickupSlots = [
//         { stage: "Early Morning", time_from: "00:00", time_to: "06:00", icon: Brightness5OutlinedIcon },
//         { stage: "Morning", time_from: "06:00", time_to: "10:00", icon: WbSunnyOutlinedIcon },
//         { stage: "Mid Day", time_from: "10:00", time_to: "14:00", icon: Brightness7OutlinedIcon },
//         { stage: "Evening", time_from: "14:00", time_to: "18:00", icon: NightsStayOutlinedIcon },
//         { stage: "Late Evening", time_from: "18:00", time_to: "21:00", icon: Brightness3OutlinedIcon },
//     ];

//     const handleDayToggle = (day) => {
//         setFormData((prev) => ({
//             ...prev,
//             working_days: prev.working_days.includes(day)
//                 ? prev.working_days.filter((d) => d !== day)
//                 : [...prev.working_days, day],
//         }));
//     };

//     const handleChange = (field, value) => {
//         setFormData((prev) => ({ ...prev, [field]: value }));
//     };

//     const handleReturnAddressChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             return_address: {
//                 ...prev.return_address,
//                 [field]: value,
//             },
//         }));
//     };

//     const handleAddPickup = async () => {
//         const selectedSlot = pickupSlots.find((s) => s.stage === slot);

//         const payload = {
//             ...formData,
//             default_pickup_slot: selectedSlot ? { ...selectedSlot, icon: "🚚" } : formData.default_pickup_slot,
//             return_address: sameAsPickup
//                 ? {
//                     address_line: formData.address_1,
//                     city: formData.city,
//                     pincode: formData.pincode,
//                 }
//                 : formData.return_address,
//         };

//         try {
//             await dispatch(addPickupLocation(payload)).unwrap(); // unwrap to catch errors
//             setSnackbar({ open: true, message: "Pickup location added successfully!", severity: "success" });
//             onClose();
//         } catch (err) {
//             setSnackbar({ open: true, message: err.message || "Failed to add pickup location", severity: "error" });
//         }
//     };

//     const handleCloseSnackbar = () => {
//         setSnackbar({ ...snackbar, open: false });
//     };

//     return (
//         <>
//             <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//                 <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     Add Pickup Location
//                     <IconButton onClick={onClose}>
//                         <CloseIcon />
//                     </IconButton>
//                 </DialogTitle>

//                 <DialogContent dividers>
//                     {/* Address Details */}
//                     <Card variant="outlined" sx={{ mt: 2 }}>
//                         <CardContent>
//                             <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//                                 Address Details
//                             </Typography>
//                             <Grid container spacing={2}>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField
//                                         fullWidth
//                                         label="Business Name"
//                                         value={formData.business_name}
//                                         helperText="Cannot be edited after saving"
//                                         disabled
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField
//                                         fullWidth
//                                         label="Contact Person"
//                                         value={formData.contact_person}
//                                         onChange={(e) => handleChange("contact_person", e.target.value)}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField
//                                         fullWidth
//                                         label="Pickup Location Contact"
//                                         value={formData.pickup_location_contact}
//                                         onChange={(e) => handleChange("pickup_location_contact", e.target.value)}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField
//                                         fullWidth
//                                         label="Email"
//                                         value={formData.email}
//                                         onChange={(e) => handleChange("email", e.target.value)}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12}>
//                                     <TextField
//                                         fullWidth
//                                         label="Address Line"
//                                         value={formData.address_1}
//                                         onChange={(e) => handleChange("address_1", e.target.value)}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField fullWidth label="City" value={formData.city} disabled />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField fullWidth label="State" value={formData.state} disabled />
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                     <TextField
//                                         fullWidth
//                                         label="Pincode"
//                                         value={formData.pincode}
//                                         onChange={(e) => handleChange("pincode", e.target.value)}
//                                     />
//                                 </Grid>
//                             </Grid>

//                             {/* Default Pickup Slot */}
//                             <Box sx={{ backgroundColor: "grey.100", p: 2, borderRadius: 1, mt: 4 }}>
//                                 <Stack direction="row" alignItems="center" spacing={1}>
//                                     <SvgIcon component={AccessTimeOutlinedIcon} sx={{ fontSize: 20 }} />
//                                     <Typography variant="body2" sx={{ fontWeight: "bold" }}>
//                                         Default Pickup Slot
//                                     </Typography>
//                                 </Stack>

//                                 <FormControl fullWidth size="small" sx={{ mt: 1 }}>
//                                     <Select
//                                         value={slot}
//                                         onChange={(e) => setSlot(e.target.value)}
//                                         renderValue={(selected) => {
//                                             const selectedSlot = pickupSlots.find((s) => s.stage === selected);
//                                             if (!selectedSlot) return "";
//                                             return (
//                                                 <Stack direction="row" alignItems="center" spacing={1}>
//                                                     <SvgIcon component={selectedSlot.icon} sx={{ fontSize: 20 }} />
//                                                     <Typography variant="body2">
//                                                         {selectedSlot.stage} &nbsp;
//                                                         <Typography component="span" variant="caption" color="text.secondary">
//                                                             {selectedSlot.time_from} - {selectedSlot.time_to}
//                                                         </Typography>
//                                                     </Typography>
//                                                 </Stack>
//                                             );
//                                         }}
//                                     >
//                                         {pickupSlots.map((s) => (
//                                             <MenuItem key={s.stage} value={s.stage}>
//                                                 <Stack direction="row" alignItems="center" spacing={1}>
//                                                     <SvgIcon component={s.icon} sx={{ fontSize: 20 }} />
//                                                     <Typography variant="body2">{s.stage}</Typography>
//                                                     <Typography variant="caption" color="text.secondary">
//                                                         {s.time_from} - {s.time_to}
//                                                     </Typography>
//                                                 </Stack>
//                                             </MenuItem>
//                                         ))}
//                                     </Select>
//                                 </FormControl>
//                             </Box>
//                         </CardContent>
//                     </Card>

//                     {/* Working Days */}
//                     <Card variant="outlined" sx={{ mt: 2 }}>
//                         <CardContent>
//                             <Typography variant="subtitle1" fontWeight="bold">
//                                 Working Days
//                             </Typography>
//                             <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
//                                 {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
//                                     <Button
//                                         key={day}
//                                         variant={formData.working_days.includes(day) ? "outlined" : "text"}
//                                         sx={{ borderRadius: "20px", textTransform: "none" }}
//                                         onClick={() => handleDayToggle(day)}
//                                     >
//                                         {day}
//                                     </Button>
//                                 ))}
//                             </Box>
//                         </CardContent>
//                     </Card>

//                     {/* Return Details */}
//                     <Card variant="outlined" sx={{ mt: 2 }}>
//                         <CardContent>
//                             <Typography variant="subtitle1" fontWeight="bold">
//                                 Return Details
//                             </Typography>
//                             <FormControlLabel
//                                 control={<Checkbox checked={sameAsPickup} onChange={(e) => setSameAsPickup(e.target.checked)} />}
//                                 label="Return address is the same as pickup address"
//                             />

//                             {!sameAsPickup && (
//                                 <Grid container spacing={2} sx={{ mt: 1 }}>
//                                     <Grid item xs={12}>
//                                         <TextField
//                                             fullWidth
//                                             label="Address Line"
//                                             value={formData.return_address.address_line}
//                                             onChange={(e) => handleReturnAddressChange("address_line", e.target.value)}
//                                         />
//                                     </Grid>
//                                     <Grid item xs={12} sm={6}>
//                                         <TextField
//                                             fullWidth
//                                             label="Pincode"
//                                             value={formData.return_address.pincode}
//                                             onChange={(e) => handleReturnAddressChange("pincode", e.target.value)}
//                                         />
//                                     </Grid>
//                                     <Grid item xs={12} sm={6}>
//                                         <TextField
//                                             fullWidth
//                                             label="City"
//                                             value={formData.return_address.city}
//                                             onChange={(e) => handleReturnAddressChange("city", e.target.value)}
//                                         />
//                                     </Grid>
//                                 </Grid>
//                             )}
//                         </CardContent>
//                     </Card>

//                     {/* Buttons */}
//                     <Divider sx={{ mt: 3 }} />
//                     <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end", gap: 2 }}>
//                         <Button variant="outlined" onClick={onClose}>
//                             Cancel
//                         </Button>
//                         <Button variant="contained" onClick={handleAddPickup} disabled={loading}>
//                             {loading ? "Adding..." : "Add Pickup Address"}
//                         </Button>
//                     </Box>
//                     {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
//                 </DialogContent>
//             </Dialog>

//             {/* Snackbar */}
//             <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
//                 <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
//                     {snackbar.message}
//                 </Alert>
//             </Snackbar>
//         </>
//     );
// };

// export default AddPickupLocationDialog;

import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Checkbox,
  FormControlLabel,
  Card,
  CardContent,
  Divider,
  SvgIcon,
  FormControl,
  Select,
  MenuItem,
  Stack,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Snackbar,
  Alert
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import Brightness5OutlinedIcon from '@mui/icons-material/Brightness5Outlined';
import Brightness7OutlinedIcon from '@mui/icons-material/Brightness7Outlined';
import Brightness3OutlinedIcon from '@mui/icons-material/Brightness3Outlined';
import NightsStayOutlinedIcon from '@mui/icons-material/NightsStayOutlined';

import { addPickupLocation } from '../../../store/settings/pickupLocation/pickupLocationAddSlice';

const pickupSlots = [
  { stage: 'Early Morning', time_from: '00:00', time_to: '06:00', icon: Brightness5OutlinedIcon },
  { stage: 'Morning', time_from: '06:00', time_to: '10:00', icon: WbSunnyOutlinedIcon },
  { stage: 'Mid Day', time_from: '10:00', time_to: '14:00', icon: Brightness7OutlinedIcon },
  { stage: 'Evening', time_from: '14:00', time_to: '18:00', icon: NightsStayOutlinedIcon },
  { stage: 'Late Evening', time_from: '18:00', time_to: '21:00', icon: Brightness3OutlinedIcon }
];

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const initialFormData = {
  business_name: '',
  contact_person: '',
  pickup_location_contact: '',
  email: '',
  address_1: '',
  address_2: '',
  city: '',
  state: '',
  pincode: '',
  working_days: [],
  return_details: true,
  return_address: {
    address_line: '',
    city: '',
    pincode: ''
  }
};

const AddPickupLocationDialog = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const pickupState = useSelector((state) => state.pickupLocation) || {};
  const { loading, error } = pickupState;

  const [formData, setFormData] = useState(initialFormData);
  const [slot, setSlot] = useState('Mid Day');
  const [sameAsPickup, setSameAsPickup] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleDayToggle = (day) => {
    setFormData((prev) => ({
      ...prev,
      working_days: prev.working_days.includes(day) ? prev.working_days.filter((d) => d !== day) : [...prev.working_days, day]
    }));
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleReturnAddressChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      return_address: {
        ...prev.return_address,
        [field]: value
      }
    }));
  };

  const handleAddPickup = async () => {
    const payload = {
      business_name: formData.business_name,
      contact_person: formData.contact_person,
      pickup_location_contact: formData.pickup_location_contact,
      email: formData.email,
      address: `${formData.address_1}${formData.address_2 ? ', ' + formData.address_2 : ''}`,
      city: formData.city,
      state: formData.state,
      pincode: String(formData.pincode),
      slot,
      working_days: formData.working_days.map((day) => day.substring(0, 3).toUpperCase()),
      sameAsPickup,
      return_address: sameAsPickup ? formData.address_1 : formData.return_address.address_line,
      return_pin: sameAsPickup ? formData.pincode : formData.return_address.pincode,
      return_city: sameAsPickup ? formData.city : formData.return_address.city,
      return_state: formData.state,
      return_country: 'India'
    };

    try {
      await dispatch(addPickupLocation(payload)).unwrap();
      setSnackbar({ open: true, message: 'Pickup location added successfully!', severity: 'success' });
      setFormData(initialFormData);
      onClose();
    } catch (err) {
      setSnackbar({ open: true, message: err.message || 'Failed to add pickup location', severity: 'error' });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Add Pickup Location
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {/* Address Details */}
          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Address Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Business Name"
                    value={formData.business_name}
                    onChange={(e) => handleChange('business_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Contact Person"
                    value={formData.contact_person}
                    onChange={(e) => handleChange('contact_person', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Pickup Location Contact"
                    value={formData.pickup_location_contact}
                    onChange={(e) => handleChange('pickup_location_contact', e.target.value)}
                    inputProps={{
                      inputMode: 'numeric',
                      maxLength: 10
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address Line"
                    value={formData.address_1}
                    onChange={(e) => handleChange('address_1', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address Line 2"
                    value={formData.address_2}
                    onChange={(e) => handleChange('address_2', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="City" value={formData.city} onChange={(e) => handleChange('city', e.target.value)} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="State" value={formData.state} onChange={(e) => handleChange('state', e.target.value)} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Pincode" value={formData.pincode} onChange={(e) => handleChange('pincode', e.target.value)} />
                </Grid>
              </Grid>

              {/* Default Pickup Slot */}
              <Box sx={{ backgroundColor: 'grey.100', p: 2, borderRadius: 1, mt: 4 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <SvgIcon component={AccessTimeOutlinedIcon} sx={{ fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Default Pickup Slot
                  </Typography>
                </Stack>
                <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                  <Select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    renderValue={(selected) => {
                      const selectedSlot = pickupSlots.find((s) => s.stage === selected);
                      if (!selectedSlot) return '';
                      return (
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <SvgIcon component={selectedSlot.icon} sx={{ fontSize: 20 }} />
                          <Typography variant="body2">
                            {selectedSlot.stage}&nbsp;
                            <Typography component="span" variant="caption" color="text.secondary">
                              {selectedSlot.time_from} - {selectedSlot.time_to}
                            </Typography>
                          </Typography>
                        </Stack>
                      );
                    }}
                  >
                    {pickupSlots.map((s) => (
                      <MenuItem key={s.stage} value={s.stage}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <SvgIcon component={s.icon} sx={{ fontSize: 20 }} />
                          <Typography variant="body2">{s.stage}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {s.time_from} - {s.time_to}
                          </Typography>
                        </Stack>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>

          {/* Working Days */}
          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                Working Days
              </Typography>
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {WEEKDAYS.map((day) => (
                  <Button
                    key={day}
                    variant={formData.working_days.includes(day) ? 'outlined' : 'text'}
                    sx={{ borderRadius: '20px', textTransform: 'none' }}
                    onClick={() => handleDayToggle(day)}
                  >
                    {day}
                  </Button>
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                Return Details
              </Typography>
              <FormControlLabel
                control={<Checkbox checked={sameAsPickup} onChange={(e) => setSameAsPickup(e.target.checked)} />}
                label="Return address is the same as pickup address"
              />

              {!sameAsPickup && (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Address Line"
                      value={formData.return_address.address_line}
                      onChange={(e) => handleReturnAddressChange('address_line', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Pincode"
                      value={formData.return_address.pincode}
                      onChange={(e) => handleReturnAddressChange('pincode', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="City"
                      value={formData.return_address.city}
                      onChange={(e) => handleReturnAddressChange('city', e.target.value)}
                    />
                  </Grid>
                </Grid>
              )}
            </CardContent>
          </Card>

          {/* Buttons */}
          <Divider sx={{ mt: 3 }} />
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleAddPickup} disabled={loading}>
              {loading ? 'Adding...' : 'Add Pickup Address'}
            </Button>
          </Box>
          {error && (
            <Typography color="error" sx={{ mt: 1 }}>
              {error.message || String(error)}
            </Typography>
          )}
        </DialogContent>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddPickupLocationDialog;
