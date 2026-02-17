import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
  Chip,
  Autocomplete,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";

// Mock shipment data
const initialShipments = [
  {
    id: "SG2736-0027",
    awb: "39173710003345",
    delivered: "21 Aug, 2025",
    cost: "₹ 56.31",
    value: "₹ 1,490.00",
    manifested: "1000 gm",
    charged: "1490 gm",
    manifestedSize: "21 x 5 x 21 cm",
    chargedSize: "24.5 x 23.5 x 7.9 cm",
    claim: null, // Will hold claim data
  },
  {
    id: "YE2772-0066",
    awb: "39173710001912",
    delivered: "27 Jul, 2025",
    cost: "---",
    value: "₹ 1,000.00",
    manifested: "---",
    charged: "1000 gm",
    manifestedSize: "15 x 5 x 15 cm",
    chargedSize: "15 x 5 x 15 cm",
    claim: null,
  },
];

export default function CreateClaimFlow() {
  const [openMain, setOpenMain] = useState(true);
  const [openWeightModal, setOpenWeightModal] = useState(false);
  const [selectedAWBs, setSelectedAWBs] = useState([initialShipments[0].awb]);
  const [shipments, setShipments] = useState(initialShipments);

  // For Claim Modal
  const [activeShipment, setActiveShipment] = useState(null);
  const [claimWeight, setClaimWeight] = useState("");
  const [length, setLength] = useState("");
  const [breadth, setBreadth] = useState("");
  const [height, setHeight] = useState("");
  const [error, setError] = useState(false);

  // Open Add/Edit Weight Modal
  const handleOpenClaimModal = (shipment) => {
    setActiveShipment(shipment);
    setClaimWeight(shipment.claim?.weight || "");
    setLength(shipment.claim?.length || "");
    setBreadth(shipment.claim?.breadth || "");
    setHeight(shipment.claim?.height || "");
    setError(false);
    setOpenWeightModal(true);
  };

  // Save Claim
  const handleSaveClaim = () => {
    if (!claimWeight) {
      setError(true);
      return;
    }

    const updatedShipments = shipments.map((s) =>
      s.awb === activeShipment.awb
        ? {
            ...s,
            claim: {
              weight: claimWeight,
              length,
              breadth,
              height,
            },
          }
        : s
    );

    setShipments(updatedShipments);
    setOpenWeightModal(false);
  };

  return (
    <>
      {/* Main Create Claim Modal */}
      <Dialog open={openMain} onClose={() => setOpenMain(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
          Create Claim
          <IconButton onClick={() => setOpenMain(false)} sx={{ position: "absolute", right: 16, top: 16 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Grid container spacing={3}>
            {/* Left Section */}
            <Grid item xs={8}>
              {/* Claim Details */}
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 3 }}>
                <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                  Claim Details
                </Typography>

                {/* Multi Select with Chips */}
                <Autocomplete
                  multiple
                  options={shipments.map((s) => s.awb)}
                  value={selectedAWBs}
                  onChange={(e, newValue) => setSelectedAWBs(newValue)}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip variant="outlined" label={option} {...getTagProps({ index })} />
                    ))
                  }
                  renderInput={(params) => <TextField {...params} variant="outlined" label="AWB Number" />}
                />
              </Paper>

              {/* List of Shipments */}
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                  List of Shipments
                </Typography>

                {shipments
                  .filter((s) => selectedAWBs.includes(s.awb))
                  .map((shipment, idx) => (
                    <Paper
                      key={idx}
                      variant="outlined"
                      sx={{ p: 2, borderRadius: 2, mb: 2, backgroundColor: "#fafafa" }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                          <Typography fontWeight="600">{shipment.id}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            AWB# {shipment.awb}
                          </Typography>
                        </Box>
                        <Chip label="Weight" variant="outlined" sx={{ fontWeight: "600" }} />
                      </Stack>

                      <Box mt={2}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          Delivered on <b>{shipment.delivered}</b>
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          Shipping Cost {shipment.cost}
                        </Typography>
                        <Typography variant="body2" fontWeight="600">
                          Shipment Value {shipment.value}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 2 }} />

                      {/* Weight Section */}
                      <Typography fontWeight="600" sx={{ mb: 1 }}>
                        Weight
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box>
                          <Typography variant="body2" color="text.secondary" fontWeight="600">
                            Manifested
                          </Typography>
                          <Typography fontWeight="600">{shipment.manifested}</Typography>
                          <Typography variant="caption">{shipment.manifestedSize}</Typography>
                        </Box>

                        <Typography fontWeight="600">→</Typography>

                        <Box>
                          <Typography variant="body2" color="text.secondary" fontWeight="600">
                            Charged
                          </Typography>
                          <Typography fontWeight="600">{shipment.charged}</Typography>
                          <Typography variant="caption">{shipment.chargedSize}</Typography>
                        </Box>

                        <Typography fontWeight="600">→</Typography>

                        <Box>
                          <Typography variant="body2" color="text.secondary" fontWeight="600">
                            Your Claim
                          </Typography>
                          {shipment.claim ? (
                            <Typography fontWeight="600" sx={{ display: "flex", alignItems: "center" }}>
                              {shipment.claim.weight} gm{" "}
                              <EditIcon
                                fontSize="small"
                                sx={{ ml: 1, cursor: "pointer" }}
                                onClick={() => handleOpenClaimModal(shipment)}
                              />
                              <Typography variant="caption" sx={{ ml: 2 }}>
                                {shipment.claim.length} x {shipment.claim.breadth} x {shipment.claim.height} cm
                              </Typography>
                            </Typography>
                          ) : (
                            <Typography
                              sx={{ color: "primary.main", cursor: "pointer" }}
                              fontWeight="600"
                              onClick={() => handleOpenClaimModal(shipment)}
                            >
                              + Add Weight
                            </Typography>
                          )}
                        </Box>
                      </Stack>

                      {/* Error if no weight */}
                      {!shipment.claim && (
                        <Typography color="error" sx={{ mt: 1 }}>
                          Please enter weight
                        </Typography>
                      )}
                    </Paper>
                  ))}
              </Paper>
            </Grid>

            {/* Right Section - Summary */}
            <Grid item xs={4}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                  Summary
                </Typography>

                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2">Weight Mismatch</Typography>
                    <Typography fontWeight="600">1</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2">Zone Mismatch</Typography>
                    <Typography fontWeight="600">0</Typography>
                  </Stack>
                  <Divider />
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}>
                    <Typography fontWeight="600">Total No. of Claims</Typography>
                    <Typography fontWeight="600">1</Typography>
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          {/* Footer Buttons */}
          <Box display="flex" justifyContent="flex-end" mt={3}>
            <Button onClick={() => setOpenMain(false)} variant="outlined" sx={{ mr: 2 }}>
              Cancel
            </Button>
            <Button variant="contained" color="primary">
              Create Claim
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

      {/* Add Weight Modal */}
      <Dialog open={openWeightModal} onClose={() => setOpenWeightModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
          Enter your claim weight
          <IconButton onClick={() => setOpenWeightModal(false)} sx={{ position: "absolute", right: 16, top: 16 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" fontWeight="600" sx={{ mb: 1 }}>
            Package Weight
          </Typography>
          <TextField
            fullWidth
            placeholder="Enter Weight"
            value={claimWeight}
            onChange={(e) => setClaimWeight(e.target.value)}
            InputProps={{ endAdornment: <span>gm</span> }}
          />

          <Grid container spacing={2} mt={2}>
            <Grid item xs={4}>
              <TextField fullWidth placeholder="L" label="Length" value={length} onChange={(e) => setLength(e.target.value)} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth placeholder="B" label="Breadth" value={breadth} onChange={(e) => setBreadth(e.target.value)} />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                placeholder="H"
                label="Height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                InputProps={{ endAdornment: <span>cm</span> }}
              />
            </Grid>
          </Grid>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
            Volumetric weight will be calculated based on these weights
          </Typography>

          {error && (
            <Typography color="error" sx={{ mt: 1 }}>
              Please enter weight
            </Typography>
          )}

          <Paper
            variant="outlined"
            sx={{
              p: 2,
              mt: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body2">
              <b>Chargeable</b> is the higher of the packaged vs volumetric weight
            </Typography>
            <Button variant="contained" color="primary" onClick={handleSaveClaim}>
              Raise Claim
            </Button>
          </Paper>
        </DialogContent>
      </Dialog>
    </>
  );
}
