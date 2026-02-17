// import React, { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogContent,
//   Box,
//   Typography,
//   TextField,
//   Grid,
//   Divider,
//   RadioGroup,
//   Radio,
//   FormControlLabel,
//   Chip,
//   Button,
//   Paper,
//   IconButton,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";

// export default function EditPickupLocationDialog({ open, onClose, rowData, onSave }) {
//   // 🧠 All editable states
//   const [status, setStatus] = useState("inactive");
//   const [facilityName, setFacilityName] = useState("");
//   const [contactPerson, setContactPerson] = useState("");
//   const [contactNumber, setContactNumber] = useState("");
//   const [email, setEmail] = useState("");
//   const [address, setAddress] = useState("");
//   const [pincode, setPincode] = useState("");
//   const [city, setCity] = useState("");
//   const [state, setState] = useState("");
//   const [days, setDays] = useState(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);

//   const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//   // ✅ Pre-fill when rowData changes
//   useEffect(() => {
//     if (rowData) {
//       // status handling (0/1 or string)
//       let statusValue = "inactive";
//       if (typeof rowData.status === "number") {
//         statusValue = rowData.status === 1 ? "active" : "inactive";
//       } else if (typeof rowData.status === "string") {
//         statusValue = rowData.status.toLowerCase();
//       }

//       setStatus(statusValue);
//       setFacilityName(rowData?.business_name || "");
//       setContactPerson(rowData?.contact_person || "");
//       setContactNumber(rowData?.pickup_location_contact || "");
//       setEmail(rowData?.email || "");
//       setAddress(rowData?.address_1 || "");
//       setPincode(rowData?.pincode || "");
//       setCity(rowData?.city || "");
//       setState(rowData?.state || "");
//       setDays(rowData?.workingDays || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
//     }
//   }, [rowData]);

//   // ✅ Toggle working days
//   const toggleDay = (day) => {
//     setDays((prev) =>
//       prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
//     );
//   };

//   // ✅ Save data handler
//   const handleSave = () => {
//     const updatedData = {
//       ...rowData,
//       status: status === "active" ? 1 : 0,
//       location: facilityName,
//       contactPerson,
//       contactNumber,
//       email,
//       address,
//       pincode,
//       city,
//       state,
//       workingDays: days,
//     };

//     console.log("✅ Final Data to save:", updatedData);

//     // 🔥 Call parent callback or API here
//     if (onSave) onSave(updatedData);

//     onClose();
//   };

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogContent sx={{ p: 0 }}>
//         <Box sx={{ p: 3, bgcolor: "#f5f6fa" }}>
//           <Paper sx={{ width: "100%", maxWidth: 900, p: 3, borderRadius: 3 }}>
//             {/* Header */}
//             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
//               <Typography variant="h6" fontWeight="bold">
//                 Edit Pickup Location
//               </Typography>
//               <IconButton onClick={onClose}>
//                 <CloseIcon />
//               </IconButton>
//             </Box>

//             {/* Status */}
//             <Box sx={{ mb: 3 }}>
//               <Typography variant="subtitle2" fontWeight="bold">
//                 Domestic Pickup Location
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 This location will be used to pick up domestic shipments.
//               </Typography>
//               <RadioGroup
//                 row
//                 value={status}
//                 onChange={(e) => setStatus(e.target.value)}
//               >
//                 <FormControlLabel value="active" control={<Radio />} label="Active" />
//                 <FormControlLabel value="inactive" control={<Radio />} label="Inactive" />
//               </RadioGroup>
//             </Box>

//             <Divider sx={{ my: 2 }} />

//             {/* Address Details */}
//             <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
//               Address Details
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Facility Name"
//                   value={facilityName}
//                   onChange={(e) => setFacilityName(e.target.value)}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Contact Person Name (Optional)"
//                   value={contactPerson}
//                   onChange={(e) => setContactPerson(e.target.value)}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Pickup Location Contact"
//                   value={contactNumber}
//                   onChange={(e) => setContactNumber(e.target.value)}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Email (Optional)"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address Line"
//                   multiline
//                   value={address}
//                   onChange={(e) => setAddress(e.target.value)}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Pincode"
//                   value={pincode}
//                   onChange={(e) => setPincode(e.target.value)}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   value={city}
//                   onChange={(e) => setCity(e.target.value)}
//                 />
//               </Grid>

//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   value={state}
//                   onChange={(e) => setState(e.target.value)}
//                 />
//               </Grid>
//             </Grid>

//             {/* Working Days */}
//             <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 3, mb: 2 }}>
//               Working Days
//             </Typography>
//             <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
//               {allDays.map((day) => (
//                 <Chip
//                   key={day}
//                   label={day}
//                   onClick={() => toggleDay(day)}
//                   color={days.includes(day) ? "primary" : "default"}
//                   variant={days.includes(day) ? "filled" : "outlined"}
//                   sx={{ cursor: "pointer" }}
//                 />
//               ))}
//             </Box>

//             {/* Actions */}
//             <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
//               <Button variant="outlined" onClick={onClose}>
//                 Cancel
//               </Button>
//               <Button variant="contained" onClick={handleSave}>
//                 Save Changes
//               </Button>
//             </Box>
//           </Paper>
//         </Box>
//       </DialogContent>
//     </Dialog>
//   );
// }

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  TextField,
  Grid,
  Divider,
  RadioGroup,
  Radio,
  FormControlLabel,
  Chip,
  Button,
  Paper,
  IconButton,
  Snackbar,
  Alert
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { updatePickupLocation } from '../../../store/settings/pickupLocation/pickupLocationUpdateSlice';

// The main edit pickup location modal
export default function EditPickupLocationDialog({ open, onClose, rowData }) {
  // Editable states
  const [status, setStatus] = useState('inactive');
  const [facilityName, setFacilityName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [days, setDays] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const dispatch = useDispatch();
  // Use the update slice!
  const pickupUpdateState = useSelector((state) => state.pickupLocationUpdate) || {};
  const { loading } = pickupUpdateState;
  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    if (rowData) {
      let statusValue = 'inactive';
      if (typeof rowData.status === 'number') statusValue = rowData.status === 1 ? 'active' : 'inactive';
      else if (typeof rowData.status === 'string') statusValue = rowData.status.toLowerCase();

      setStatus(statusValue);
      setFacilityName(rowData?.business_name || '');
      setContactPerson(rowData?.contact_person || '');
      setContactNumber(rowData?.pickup_location_contact || '');
      setEmail(rowData?.email || '');
      setAddress(rowData?.address || rowData?.address_1 || '');
      setPincode(rowData?.pincode || '');
      setCity(rowData?.city || '');
      setState(rowData?.state || '');
      setDays(rowData?.working_days || []);
    }
  }, [rowData, open]);

  // Toggle working days
  const toggleDay = (day) => {
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  // Edit/PUT API call
  const handleSave = async () => {
    if (!rowData || !rowData._id) return;
    const payload = {
      business_name: facilityName,
      contact_person: contactPerson,
      pickup_location_contact: contactNumber,
      email,
      address,
      city,
      state,
      pincode: String(pincode),
      slot: rowData.slot || 'Morning',
      working_days: days.map((d) => d.substring(0, 3).toUpperCase()),
      sameAsPickup: true,
      return_address: address,
      return_pin: String(pincode),
      return_city: city,
      return_state: state,
      return_country: 'India'
    };

    try {
      await dispatch(updatePickupLocation({ id: rowData._id, payload })).unwrap();
      setSnackbar({ open: true, message: 'Pickup location updated!', severity: 'success' });
      onClose();
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || 'Could not update location.',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ bgcolor: '#f5f6fa' }}>
          <Paper sx={{ width: '100%', p: 3, borderRadius: 3 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Edit Pickup Location
              </Typography>
              <IconButton onClick={onClose}>
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Status */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Domestic Pickup Location
              </Typography>
              <RadioGroup row value={status} onChange={(e) => setStatus(e.target.value)}>
                <FormControlLabel value="active" control={<Radio />} label="Active" />
                <FormControlLabel value="inactive" control={<Radio />} label="Inactive" />
              </RadioGroup>
            </Box>
            <Divider sx={{ my: 2 }} />

            {/* Address Details */}
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Address Details
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Facility Name" value={facilityName} onChange={(e) => setFacilityName(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contact Person (Optional)"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Pickup Location Contact"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Email (Optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Address Line" multiline value={address} onChange={(e) => setAddress(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="City" value={city} onChange={(e) => setCity(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="State" value={state} onChange={(e) => setState(e.target.value)} />
              </Grid>
            </Grid>

            {/* Working Days */}
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 3, mb: 2 }}>
              Working Days
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              {allDays.map((day) => (
                <Chip
                  key={day}
                  label={day}
                  onClick={() => toggleDay(day)}
                  color={days.includes(day) ? 'primary' : 'default'}
                  variant={days.includes(day) ? 'filled' : 'outline'}
                  sx={{ cursor: 'pointer',
        bgcolor: days.includes(day) ? 'primary.main' : 'grey.100', // highlighted or muted
        color: days.includes(day) ? 'primary.contrastText' : 'text.primary',
        border: days.includes(day) ? 1 : '1px solid #bbb',
        borderColor: days.includes(day) ? 'primary.main' : 'grey.300',
        fontWeight: days.includes(day) ? 700 : 400,
        transition: "background 0.2s" }}
                />
              ))}
            </Box>

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button variant="outlined" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </Box>
          </Paper>
        </Box>
      </DialogContent>
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <Alert severity={snackbar.severity} onClose={handleCloseSnackbar} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Dialog>
  );
}
