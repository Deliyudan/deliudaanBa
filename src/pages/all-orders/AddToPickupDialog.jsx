
import React, { useEffect, useState } from "react";
import {
  Dialog,
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CreatePickupDialog from "./CreatePickupDialog";

const AddToPickupDialog = ({ open, onClose, selectedShipments = [] }) => {
  const [loading, setLoading] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [openCreatePickup, setOpenCreatePickup] = useState(false);
  const [pickupDates, setPickupDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  //  Function to format date like "28 Dec 2025"
  const formatDate = (date) => {
    const months = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    let day = date.getDate();
    let month = months[date.getMonth()];
    let year = date.getFullYear();

    return `${day} ${month} ${year}`;
  };

  useEffect(() => {
    if (open) {
      setApiLoading(true);

      // Simulating API
      setTimeout(() => {
        const today = new Date();
        const todayFormatted = formatDate(today);

       

        setPickupDates([todayFormatted]); //  only today's date
        setApiLoading(false);
      }, 800);
    }
  }, [open]);

  const handleAddPickup = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 1200);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        PaperProps={{ sx: { width: 620, borderRadius: "12px" } }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 3,
            py: 2,
            borderBottom: "1px solid #eee",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography fontSize={20} fontWeight={600}>
              Add to Pickup
            </Typography>
            <Typography fontSize={14} color="text.secondary">
              Select any existing pickup request or create new request
            </Typography>
          </Box>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Body */}
        <Box sx={{ minHeight: 220, px: 3, py: 2 }}>
          {apiLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress />
            </Box>
          ) : pickupDates.length ? (
            <Box>
              <Typography fontWeight={500} mb={1}>
                Existing pickups for this location
              </Typography>

              <List>
                {pickupDates.map((date) => (
                  <ListItem key={date} disablePadding>
                    <ListItemButton
                      selected={selectedDate === date}
                      onClick={() => setSelectedDate(date)}
                    >
                      <ListItemText primary={date} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Button
                variant="outlined"
                disabled={!selectedShipments.length}
                onClick={() => setOpenCreatePickup(true)}
                sx={{ textTransform: "none", borderRadius: "8px", px: 3 }}
              >
                + Create New Pickup
              </Button>
            </Box>
          ) : (
            <Box sx={{ textAlign: "center", mt: 5 }}>
              <LocalShippingOutlinedIcon
                sx={{ fontSize: 60, color: "#9E9E9E", mb: 2 }}
              />
              <Typography color="text.secondary" mb={2}>
                There are no pickups open for this location
              </Typography>

              <Button
                variant="outlined"
                disabled={!selectedShipments.length}
                onClick={() => setOpenCreatePickup(true)}
                sx={{ textTransform: "none", borderRadius: "8px", px: 3 }}
              >
                + Create New Pickup
              </Button>
            </Box>
          )}
        </Box>

        {/* Footer */}
        <Box
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid #eee",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <InfoOutlinedIcon fontSize="small" />
            <Typography fontSize={13} color="text.secondary">
              Keep the shipment ready with the label pasted.
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="outlined" onClick={onClose}>
              Add Later
            </Button>

            <Button
              variant="contained"
              disabled={loading || (!selectedShipments.length && !selectedDate)}
              onClick={handleAddPickup}
              sx={{
                backgroundColor: "#111",
                "&:hover": { backgroundColor: "#333" },
              }}
            >
              {loading ? "Adding..." : "Add to Pickup"}
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Create Pickup Dialog */}
      <CreatePickupDialog
        open={openCreatePickup}
        onClose={() => setOpenCreatePickup(false)}
        selectedShipments={selectedShipments}
      />
    </>
  );
};

export default AddToPickupDialog;

