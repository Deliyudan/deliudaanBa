import React, { useState } from "react";
import { Box, Typography, Button, Grid, Paper, Divider, } from "@mui/material";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import UnsuccessfulDeliveriesPage from "./UnsuccessfulDeliveries";
const ExceptionNDRB2B = () => {
  const navigate = useNavigate();

  // State to manage the active page ('dashboard' or 'table')
  const [page, setPage] = useState('dashboard');

  // Handler to navigate between pages
  const handleNavigate = (pageName) => {
    setPage(pageName);
  };
  return (
    <Box sx={{ p: 3, backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <Grid container spacing={3}>
        {/* Left Section */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <WarningAmberIcon color="warning" sx={{ mr: 1 }} />
              <Typography variant="h6" fontWeight={600}>
                Orders With Unsuccessful Deliveries & Pickups
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
                backgroundColor: "#fafafa",
                borderRadius: 2,
                mb: 3,
              }}
            >
              <Typography variant="body1" fontWeight={600}>
                All Unsuccessful Deliveries & Pickups
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography variant="h5" fontWeight={700}>
                  0
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<CloudDownloadIcon />}
                  sx={{ borderRadius: 2 }}
                />
                <Button
                  variant="contained"
                  startIcon={<VisibilityIcon />}
                  sx={{ borderRadius: 2, backgroundColor: "#1c1c28" }}
                  onClick={() => navigate("/shipment/unsuccessful-deliveries")}
                >
                  View Orders
                </Button>
              </Box>
            </Box>

            <Grid container spacing={2}>
              {/* Customer Address Issues */}
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 3, borderRadius: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700}>
                    2
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    Customer Address Issues
                  </Typography>
                  <Button variant="outlined" sx={{ borderRadius: 2 }}
                    // onClick={() => navigate("/shipment/consignee-details")}
                    onClick={() => navigate("/shipment/consignee-details", {
                      state: {
                        status: "Consignee Details Required",
                        learnMore: '- Consignee',
                        button1: '',
                        button2: '',
                        openHeaders: [
                          'AWB AND ORDER ID',
                          'TYPE',
                          'LAST UPDATE',
                          'STATUS',
                          'DEADLINE',
                          'PICKUP AND DELIVERY ADDRESS',
                          'DEADLINE',
                        ],
                        closedHeaders: [
                          'AWB AND ORDER ID',
                          'TYPE',
                          'LAST UPDATE',
                          'SOURCE',
                          'STATUS',
                          'PICKUP AND DELIVERY ADDRESS',
                          'VERIFICATION DETAILS'
                        ],
                        openData: [
                          {
                            awb: "39173710004292",
                            orderId: "YED2526-0146",
                            type: "forward",
                            lastUpdate: "6 Sept, 08:51 AM",
                            source: "System Predicted",
                            status: "In-transit",
                            address: "maha chanchal agency c/o the professional courier (Balotra - 344022) → SADDAM (JHARKHAND - 832403)",
                            deadline: "Overdue",
                          }
                        ],
                        closedData: []
                      },
                    })}
                  >
                    Take Action
                  </Button>
                </Paper>
              </Grid>

              {/* Payment Issues */}
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 3, borderRadius: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700}>
                    0
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    Payment Issues
                  </Typography>
                  <Button variant="outlined" sx={{ borderRadius: 2 }}
                    onClick={() => navigate("/shipment/payment-dispute", {
                      state: {
                        status: "Payment Dispute",
                        learnMore: '- Payment Dispute',
                        button1: '',
                        button2: '',
                        openHeaders: [
                          'AWB AND ORDER ID',
                          'TYPE',
                          'LAST UPDATE',
                          'STATUS',
                          'DEADLINE',
                        ],
                        closedHeaders: [
                          'AWB AND ORDER ID',
                          'TYPE',
                          'LAST UPDATE',
                          'STATUS',
                          'VERIFICATION DETAILS'
                        ]

                      },
                    })}
                  >
                    Take Action
                  </Button>
                </Paper>
              </Grid>

              {/* Other Actionable Orders */}
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 3, borderRadius: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700}>
                    0
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    Other Actionable Orders
                  </Typography>
                  <Button variant="outlined" sx={{ borderRadius: 2 }}
                    onClick={() => navigate("/shipment/other-order", {
                      state: {
                        status: "Other Orders",
                        learnMore: '',
                        button1: "Download",
                        button2: 'Create Bulk Actions',
                        openHeaders: [
                          'AWB AND ORDER ID',
                          'LAST UPDATE',
                          'NDR REASONS',
                          'DELIVERY ATTEMPTS',
                          'PAYMENT TYPE',
                          'DEADLINE',
                        ],
                        closedHeaders: [
                          'AWB AND ORDER ID',
                          'LAST UPDATE',
                          'NDR SEASONS',
                          'RESOLUTION DATE',
                          'DELIVERY ATTEMPTS',
                          'PAYMENT TYPE',
                          'NDR STATUS',
                        ]

                      },
                    })}
                  >
                    Take Action
                  </Button>
                </Paper>
              </Grid>

              {/* Non-Actionable Orders */}
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 3, borderRadius: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700}>
                    0
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    Non-Actionable Orders
                  </Typography>

                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Right Section */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <WarningAmberIcon color="warning" sx={{ mr: 1 }} />
              <Typography variant="h6" fontWeight={600}>
                Orders On Hold
              </Typography>
            </Box>

            {["E-way bills required", "Damages", "Seller & Warehouse Returns", "Additional Charges"].map(
              (label, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography variant="h5" fontWeight={700}>
                      0
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ color: "#555", flex: 1, ml: 2 }}
                    >
                      {label}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#1976d2", cursor: "pointer" }}
                    >
                      Take Action →
                    </Typography>
                  </Box>
                  {index !== 3 && <Divider sx={{ mt: 2 }} />}
                </Box>
              )
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ExceptionNDRB2B;
