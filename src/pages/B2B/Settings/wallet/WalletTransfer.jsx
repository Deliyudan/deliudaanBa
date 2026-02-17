// src/pages/Settings/wallet/WalletTransfer.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Paper,
  Tab,
  Tabs,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export default function WalletTransfer() {
  // Tabs
  const [tab, setTab] = useState("online");

  // Online transfer state
  const [amount, setAmount] = useState(500);
  const quickSelectAmounts = [500, 1000, 2000, 5000];

  // Manual transfer states
  const [rechargeAmount, setRechargeAmount] = useState("");
  const [transactionId, setTransactionId] = useState("");

  // Local flags
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      alert("Transfer submitted successfully!"); // mock toast
      setRechargeAmount("");
      setTransactionId("");
      setSuccess(false);
    }
  }, [success]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!rechargeAmount || !transactionId) {
      setError("Please fill in all fields!");
      return;
    }

    // simulate async
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 800);
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 1, px: 0 }}>
      <Paper sx={{ p: 2, width: "100%", maxWidth: 600, boxShadow: "none" }}>
        <Typography variant="h6" sx={{ textAlign: "center", fontWeight: "bold", mb: 1 }}>
          Wallet Transfer
        </Typography>
        <Typography variant="body2" sx={{ textAlign: "center", color: "text.secondary", mb: 2 }}>
          Choose a method and transfer funds
        </Typography>

        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          variant="fullWidth"
          sx={{
            mb: 2,
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "1px solid #ccc",
              mx: 0.5,
              minHeight: "40px",
            },
            "& .Mui-selected": {
              backgroundColor: "#0B132B",
              color: "#fff !important",
            },
          }}
        >
          <Tab label="Manual" value="manual" />
          <Tab label="Online" value="online" />
        </Tabs>

        {/* Online */}
        {tab === "online" && (
          <Box>
            <Typography fontWeight="bold" mb={1}>
              Online Transfer
            </Typography>

            <TextField
              fullWidth
              size="small"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              InputProps={{ startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography> }}
              sx={{ mb: 2 }}
            />

            <Typography variant="body2" sx={{ mb: 1 }}>
              Quick Select
            </Typography>
            <Grid container spacing={1} sx={{ mb: 2 }}>
              {quickSelectAmounts.map((amt) => (
                <Grid item xs={6} sm={3} key={amt}>
                  <Button
                    fullWidth
                    variant={amount === amt ? "contained" : "outlined"}
                    onClick={() => setAmount(amt)}
                    sx={{
                      backgroundColor: amount === amt ? "#0B132B" : "transparent",
                      color: amount === amt ? "#fff" : "inherit",
                      textTransform: "none",
                      borderRadius: "6px",
                      fontWeight: "bold",
                      "&:hover": {
                        backgroundColor: amount === amt ? "#0B132B" : "rgba(0,0,0,0.04)",
                      },
                    }}
                  >
                    ₹{amt}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <Button
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: "#0B132B",
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: "6px",
                py: 1,
                fontSize: "1rem",
                "&:hover": { backgroundColor: "#1C2541" },
              }}
              onClick={() => alert(`Online transfer (mock) for ₹${amount}`)}
            >
              Transfer ₹{amount}
            </Button>
          </Box>
        )}

        {/* Manual */}
        {tab === "manual" && (
          <Paper elevation={0} sx={{ p: 2, borderRadius: 2, boxShadow: "none", border: "1px solid #eee" }}>
            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2, fontWeight: "bold" }}>
              Manual Transfer
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel id="recharge-amount-label">Amount</InputLabel>
                    <Select
                      labelId="recharge-amount-label"
                      id="recharge-amount-select"
                      value={rechargeAmount}
                      label="Amount"
                      onChange={(e) => setRechargeAmount(e.target.value)}
                      sx={{ borderRadius: 2 }}
                    >
                      <MenuItem value={100}>₹100</MenuItem>
                      <MenuItem value={500}>₹500</MenuItem>
                      <MenuItem value={1000}>₹1,000</MenuItem>
                      <MenuItem value={2500}>₹2,500</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Reference ID"
                    variant="outlined"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    sx={{ borderRadius: 2 }}
                    placeholder="Enter reference ID"
                  />
                </Grid>
              </Grid>

              {/* QR Code Section (restored) */}
              <Box sx={{ mt: 3, textAlign: "left" }}>
                <Typography variant="body1" sx={{ mb: 2, fontWeight: "bold" }}>
                  Scan QR to Pay
                </Typography>
                <Box
                  sx={{
                    border: "1px dashed #bdbdbd",
                    borderRadius: 2,
                    p: 2,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "200px",
                    backgroundColor: "#fafafa",
                  }}
                >
                  <img
                    src="https://placehold.co/200x200/png?text=QR+Code"
                    alt="QR Code"
                    style={{ width: "200px", height: "200px", borderRadius: "8px" }}
                  />
                </Box>
              </Box>

              <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    backgroundColor: "#1a237e",
                    "&:hover": { backgroundColor: "#0d1b4c" },
                    borderRadius: 2,
                    fontWeight: "bold",
                    py: 1.25,
                    px: 3,
                  }}
                >
                  {loading ? "Submitting..." : "Submit Transfer"}
                </Button>
              </Stack>
            </Box>

            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
          </Paper>
        )}
      </Paper>
    </Box>
  );
}
