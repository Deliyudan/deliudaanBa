import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Button,
} from "@mui/material";

export default function CreatePickupWarehouse() {
  const [state, setState] = useState("");
  const [slot, setSlot] = useState("");

  const pickupSlots = [
    { label: "Early Morning", time: "00:00:00 - 06:00:00" },
    { label: "Morning", time: "06:00:00 - 10:00:00" },
    { label: "Mid Day", time: "10:00:00 - 14:00:00" },
    { label: "Afternoon", time: "14:00:00 - 18:00:00" },
    { label: "Evening", time: "18:00:00 - 22:00:00" },
    { label: "Late Night", time: "22:00:00 - 00:00:00" },
  ];

  return (
    <Box sx={{ p: 3, width: "100%", maxWidth: "900px", mx: "auto" }}>
      {/* Title */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Create Pickup Warehouse
      </Typography>

      {/* Section Title */}
      <Typography
        variant="subtitle1"
        sx={{ mb: 2, fontWeight: 500, display: "flex", alignItems: "center" }}
      >
        📍 Pickup Address Details
      </Typography>

      <Grid container spacing={2}>
        {/* Warehouse Name */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Warehouse Name *"
            placeholder="Maximum 50 characters only"
            helperText="Warehouse name cannot be edited after saving"
            size="small"
          />
        </Grid>

        {/* Address Lines */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Address Line 1 *"
            placeholder="Maximum 50 characters only"
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Address Line 2"
            placeholder="Maximum 50 characters only"
            size="small"
          />
        </Grid>

        {/* Pincode & City */}
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Pincode *" placeholder="Enter pincode" size="small" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="City *" placeholder="Enter city" size="small" />
        </Grid>

        {/* State & Country */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth size="small">
            <InputLabel>State *</InputLabel>
            <Select value={state} onChange={(e) => setState(e.target.value)}>
              <MenuItem value="">Select State</MenuItem>
              <MenuItem value="Delhi">Delhi</MenuItem>
              <MenuItem value="Maharashtra">Maharashtra</MenuItem>
              <MenuItem value="Karnataka">Karnataka</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Country *" value="India" disabled size="small" />
        </Grid>

        {/* Contact Details */}
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Contact Person Name *"
            placeholder="Enter contact person name"
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Contact Person Number *"
            placeholder="Enter mobile number"
            size="small"
            InputProps={{
              startAdornment: <Typography sx={{ mr: 1 }}>+91</Typography>,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Contact Person Email"
            placeholder="Enter email ID"
            size="small"
          />
        </Grid>

        {/* Pickup Slot */}
        <Grid item xs={12}>
          <FormControl fullWidth size="small">
            <InputLabel>Default Pickup Slot</InputLabel>
            <Select value={slot} onChange={(e) => setSlot(e.target.value)}>
              <MenuItem value="">Select Slot</MenuItem>
              {pickupSlots.map((s, i) => (
                <MenuItem key={i} value={s.label}>
                  {s.label} &nbsp; {s.time}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* Submit Button */}
      <Box sx={{ mt: 3, textAlign: "right" }}>
        <Button variant="contained" color="primary">
          Save Warehouse
        </Button>
      </Box>
    </Box>
  );
}
