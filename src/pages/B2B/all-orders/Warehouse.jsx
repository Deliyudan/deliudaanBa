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
  Checkbox,
  FormControlLabel,
  ToggleButton,
  ToggleButtonGroup,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

export default function CreatePickupWarehouse() {
  const [slot, setSlot] = useState("");
  const [workingDays, setWorkingDays] = useState([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]);
  const [sameAsPickup, setSameAsPickup] = useState(false);

  const pickupSlots = [
    { label: "Early Morning", time: "00:00:00 - 06:00:00" },
    { label: "Morning", time: "06:00:00 - 10:00:00" },
    { label: "Mid Day", time: "10:00:00 - 14:00:00" },
    { label: "Afternoon", time: "14:00:00 - 18:00:00" },
    { label: "Evening", time: "18:00:00 - 22:00:00" },
    { label: "Late Night", time: "22:00:00 - 00:00:00" },
  ];

  const handleDaysChange = (event, newDays) => {
    if (newDays.length) setWorkingDays(newDays);
  };

  return (
    <Dialog open fullWidth maxWidth="md">
      <DialogTitle sx={{ fontWeight: 600 }}>
        Create Pickup Warehouse
      </DialogTitle>

      <DialogContent dividers sx={{ p: 3 }}>
        {/* Default Pickup Slot */}
        <FormControl fullWidth size="small" sx={{ mb: 2 }}>
          <InputLabel>Default Pickup Slot</InputLabel>
          <Select value={slot} onChange={(e) => setSlot(e.target.value)}>
            <MenuItem value="">Select Slot</MenuItem>
            {pickupSlots.map((s, i) => (
              <MenuItem key={i} value={s.label}>
                {s.label} ({s.time})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 3 }}>
          Pickup requests for this location will be scheduled for this slot by
          default unless overridden.
        </Typography>

        {/* Working Days */}
        <Typography
          variant="subtitle1"
          sx={{ mt: 2, mb: 1, fontWeight: 500 }}
        >
          Working Days
        </Typography>
        <ToggleButtonGroup
          value={workingDays}
          onChange={handleDaysChange}
          aria-label="working days"
          size="small"
        >
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].map((day) => (
            <ToggleButton key={day} value={day}>
              {day}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Return Details */}
        <Typography
          variant="subtitle1"
          sx={{ mt: 3, mb: 1, fontWeight: 500 }}
        >
          Return Details
        </Typography>

        <FormControlLabel
          control={
            <Checkbox
              checked={sameAsPickup}
              onChange={(e) => setSameAsPickup(e.target.checked)}
            />
          }
          label="Return address is the same as pickup address"
        />

        {!sameAsPickup && (
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ mb: 2, fontWeight: 500 }}
            >
              Return Address Details
            </Typography>
            <Grid container spacing={2}>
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
                <TextField
                  fullWidth
                  label="Pincode *"
                  placeholder="Enter pincode"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City *"
                  placeholder="Enter city"
                  size="small"
                />
              </Grid>

              {/* State & Country */}
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>State *</InputLabel>
                  <Select>
                    <MenuItem value="">Select State</MenuItem>
                    <MenuItem value="Delhi">Delhi</MenuItem>
                    <MenuItem value="Maharashtra">Maharashtra</MenuItem>
                    <MenuItem value="Karnataka">Karnataka</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Country *"
                  value="India"
                  disabled
                  size="small"
                />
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
            </Grid>
          </Box>
        )}
      </DialogContent>

      {/* Footer Buttons */}
      <DialogActions>
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained" color="secondary">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
