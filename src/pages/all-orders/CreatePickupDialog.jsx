import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Dialog, Box, Typography, Stack, Button,
  IconButton, Divider, Chip, MenuItem, Select, Checkbox, FormControlLabel,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { format } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { markPickup, resetMarkPickup } from "../../api/myOrder/markPickupSlice";
import { fetchPickupLocations, clearPickupState } from "../../api/myOrder/pickupLocationSlice";

const pickupSlots = [
  { label: "Morning", time: "08:00:00" },
  { label: "Mid Day", time: "11:00:00" },
  { label: "Evening", time: "15:00:00" }
];

const CreatePickupDialog = ({ open, onClose, selectedShipments = [] }) => {
  const dispatch = useDispatch();

  // Get the pickup locations state - match your actual Redux structure
  const pickupLocationsState = useSelector((state) => state.pickupLocationsMyorder);

  // Destructure based on your actual Redux state structure
  const locations = pickupLocationsState?.locations || [];
  const loading = pickupLocationsState?.loading || false;
  const error = pickupLocationsState?.error || null;
  const fetchStatus = pickupLocationsState?.fetchStatus || null;


  const pickupStatus = useSelector((state) => state.markPickup?.status);
  const pickupResponse = useSelector((state) => state.markPickup?.response);

  const orderIds = useMemo(() => {
    if (!Array.isArray(selectedShipments)) return [];
    return selectedShipments.map(id => id);
  }, [selectedShipments]);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slot, setSlot] = useState(pickupSlots[1]);
  const [saveDefault, setSaveDefault] = useState(false);
  const toastShownRef = useRef(false);

  /* ---------- Load Pickup Locations ---------- */
  useEffect(() => {
    if (open && orderIds.length > 0) {
      console.log(" Dispatching fetchPickupLocations with orderIds:", orderIds);
      dispatch(fetchPickupLocations(orderIds));
    }
  }, [open, orderIds, dispatch]);

  /* ---------- Reset state when dialog closes ---------- */
  useEffect(() => {
    if (!open) {
      dispatch(clearPickupState());
      toastShownRef.current = false;
    }
  }, [open, dispatch]);

  /* ---------- Handle Pickup Success ---------- */
  useEffect(() => {
    if (pickupStatus !== "succeeded") return;
    if (toastShownRef.current) return;

    toastShownRef.current = true;
    toast.success(pickupResponse?.message || "Pickup scheduled successfully");

    dispatch(resetMarkPickup());
    onClose();

    return () => {
      toastShownRef.current = false;
    };
  }, [pickupStatus, pickupResponse, dispatch, onClose]);

  const handleCreatePickup = () => {
    if (!orderIds.length) {
      toast.error("No shipments selected");
      return;
    }

    if (!locations || locations.length === 0) {
      toast.error("No pickup locations available");
      return;
    }

    dispatch(markPickup({
      orderIds,
      pickupDate: format(selectedDate, "yyyy-MM-dd"),
      pickupTime: slot.time,
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} PaperProps={{ sx: { width: 620, borderRadius: "12px" } }}>
      <Box sx={{ px: 3, py: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography fontSize={20} fontWeight={600}>Add to Pickup</Typography>
          <IconButton size="small" onClick={onClose}><CloseIcon /></IconButton>
        </Stack>

        <Typography fontSize={14} color="text.secondary" mt={0.5}>
          Pickup will be attempted during the selected Pickup Slot
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography fontSize={14} fontWeight={600} mb={1}>
          Selected pickup location
        </Typography>

        {/* Location display with loading and error states */}
        {loading && (
          <Stack direction="row" alignItems="center" spacing={1}>
            <CircularProgress size={20} />
            <Typography>Loading pickup locations...</Typography>
          </Stack>
        )}

        {error && (
          <Typography color="error">
            Error: {error}
          </Typography>
        )}


        {fetchStatus === "succeeded" && (
          <>
            {locations && locations.length > 0 ? (
              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                sx={{
                  maxHeight: 120,
                  overflowY: "auto",
                }}
              >
                {locations.map((loc, index) => (
                  <Chip
                    key={index}
                    label={loc}
                    icon={<LocalShippingOutlinedIcon />}
                    sx={{
                      borderRadius: "12px",
                      backgroundColor: "#F5F5F5",
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Stack>
            ) : (
              <Typography color="text.secondary" fontStyle="italic">
                No pickup locations found
              </Typography>
            )}
          </>
        )}

        {!loading && !error && fetchStatus !== 'succeeded' && (
          <Typography color="text.secondary">
            Select shipments to view pickup locations
          </Typography>
        )}


        <Typography fontWeight={600} mb={1} mt={3}>Pickup Date</Typography>
        <Stack direction="row" spacing={2}>
          {[0, 1, 2].map((d) => {
            const date = new Date();
            date.setDate(date.getDate() + d);
            const isSelected = format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");

            return (
              <Chip
                key={d}
                onClick={() => setSelectedDate(date)}
                label={
                  <Stack alignItems="center">
                    <Typography fontWeight={600}>{format(date, "dd")}</Typography>
                    <Typography variant="caption">{format(date, "MMM")}</Typography>
                  </Stack>
                }
                sx={{
                  height: 64,
                  width: 64,
                  borderRadius: "10px",
                  border: "1px solid",
                  borderColor: isSelected ? "#1976D2" : "#E0E0E0",
                  bgcolor: isSelected ? "#E3F2FD" : "#fff",
                  cursor: "pointer"
                }}
              />
            );
          })}
        </Stack>

        <Box mt={3}>
          <Typography fontWeight={600} mb={1}>Default Pickup Slot</Typography>
          <Select
            fullWidth
            size="small"
            value={slot.label}
            onChange={(e) => setSlot(pickupSlots.find((s) => s.label === e.target.value))}
          >
            {pickupSlots.map((s) => (
              <MenuItem key={s.label} value={s.label}>
                {s.label} {s.time}
              </MenuItem>
            ))}
          </Select>

          <FormControlLabel
            sx={{ mt: 1 }}
            control={
              <Checkbox
                checked={saveDefault}
                onChange={(e) => setSaveDefault(e.target.checked)}
              />
            }
            label="Save this as the default pickup slot for this location"
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" alignItems="center" spacing={1}>
            <InfoOutlinedIcon fontSize="small" color="action" />
            <Typography fontSize={13} color="text.secondary">
              Keep the shipment ready with the label pasted.
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              onClick={onClose}
            >
              Add Later
            </Button>
            <Button
              size="small"
              variant="contained"
              onClick={handleCreatePickup}
              disabled={pickupStatus === "loading" || loading || !locations.length}
              sx={{
                backgroundColor: "#111",
                "&:hover": { backgroundColor: "#333" },
                "&:disabled": { backgroundColor: "#ccc" }
              }}
            >
              {pickupStatus === "loading"
                ? "Creating..."
                : `Add to Pickup (${orderIds.length})`
              }
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Dialog>
  );
};

export default CreatePickupDialog;