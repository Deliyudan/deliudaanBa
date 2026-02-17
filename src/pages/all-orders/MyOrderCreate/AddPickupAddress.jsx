// AddPickupAddressDialog.jsx
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Box,
  MenuItem,
  Chip,
} from "@mui/material";

const AddPickupAddressDialog = ({ open, onClose}) => {
  const [formData, setFormData] = useState({
    facilityName: "",
    contactPerson: "",
    contactNumber: "",
    email: "",
    addressLine: "",
    pincode: "",
    city: "",
    pickupSlot: "",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    returnSame: false,
    returnAddress: "",
    returnPincode: "",
    returnCity: "",
  });

  const allDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleDay = (day) => {
    setFormData((prev) => {
      const exists = prev.workingDays.includes(day);
      return {
        ...prev,
        workingDays: exists
          ? prev.workingDays.filter((d) => d !== day)
          : [...prev.workingDays, day],
      };
    });
  };

//   const handleSubmit = () => {
//     if (onSave) onSave(formData);
//     onClose();
//   };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle fontWeight="bold">Add Pickup Address</DialogTitle>
      <DialogContent dividers sx={{ p: 3 }}>
        {/* Address Details */}
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Address Details
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Facility Name"
              fullWidth
              value={formData.facilityName}
              onChange={(e) => handleChange("facilityName", e.target.value)}
              helperText="Please note that facility name cannot be edited after saving"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Contact Person Name (Optional)"
              fullWidth
              value={formData.contactPerson}
              onChange={(e) => handleChange("contactPerson", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Pickup Location Contact"
              fullWidth
              type="tel"
              value={formData.contactNumber}
              onChange={(e) => handleChange("contactNumber", e.target.value)}
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1 }}>+91</Typography>,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Email (Optional)"
              fullWidth
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Address Line"
              fullWidth
              value={formData.addressLine}
              onChange={(e) => handleChange("addressLine", e.target.value)}
              helperText="This will be used in the invoices that you will print"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Pincode"
              fullWidth
              value={formData.pincode}
              onChange={(e) => handleChange("pincode", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="City"
              fullWidth
              value={formData.city}
              onChange={(e) => handleChange("city", e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Default Pickup Slot"
              fullWidth
              select
              value={formData.pickupSlot}
              onChange={(e) => handleChange("pickupSlot", e.target.value)}
              helperText="Pickup requests for this location will be scheduled for this slot by default unless you choose to override it."
            >
              <MenuItem value="Morning">Morning (9 AM - 12 PM)</MenuItem>
              <MenuItem value="Afternoon">Afternoon (12 PM - 4 PM)</MenuItem>
              <MenuItem value="Evening">Evening (4 PM - 8 PM)</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        {/* Working Days */}
        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Working Days
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
            {allDays.map((day) => (
              <Chip
                key={day}
                label={day}
                clickable
                color={
                  formData.workingDays.includes(day) ? "primary" : "default"
                }
                onClick={() => toggleDay(day)}
              />
            ))}
          </Box>
        </Box>

        {/* Return Details */}
        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Return Details
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.returnSame}
                onChange={(e) =>
                  handleChange("returnSame", e.target.checked)
                }
              />
            }
            label="Return address is the same as pickup address"
          />
          {!formData.returnSame && (
            <Grid container spacing={2} mt={1}>
              <Grid item xs={12}>
                <TextField
                  label="Return Address Line"
                  fullWidth
                  value={formData.returnAddress}
                  onChange={(e) =>
                    handleChange("returnAddress", e.target.value)
                  }
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Pincode"
                  fullWidth
                  value={formData.returnPincode}
                  onChange={(e) =>
                    handleChange("returnPincode", e.target.value)
                  }
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="City"
                  fullWidth
                  value={formData.returnCity}
                  onChange={(e) =>
                    handleChange("returnCity", e.target.value)
                  }
                />
              </Grid>
            </Grid>
          )}
        </Box>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2 }}>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
        //   onClick={handleSubmit}
        >
          Add Pickup Address
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddPickupAddressDialog;
