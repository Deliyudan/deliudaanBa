import React, { useState } from "react";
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

export default function WalletRecharge() {
    const [tab, setTab] = useState("online");
    const [amount, setAmount] = useState(500);

    const quickSelectAmounts = [500, 1000, 2000, 5000];



    // State to manage which tab is active (Manual or Online)
    const [activeTab, setActiveTab] = useState('manual');
    // State for the form inputs
    const [rechargeAmount, setRechargeAmount] = useState('');
    const [transactionId, setTransactionId] = useState('');

    // Handle tab clicks
    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    // Handle form input changes
    const handleRechargeChange = (event) => {
        setRechargeAmount(event.target.value);
    };

    const handleTransactionChange = (event) => {
        setTransactionId(event.target.value);
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log('Submitted:', { rechargeAmount, transactionId });
        // You would typically add API calls or other logic here
    };


    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                mt: 4,
                px: 2,
            }}
        >
            <Paper sx={{ p: 3, width: "100%", maxWidth: 600 }}>
                {/* Title */}
                <Typography
                    variant="h5"
                    sx={{ textAlign: "center", fontWeight: "bold", mb: 1 }}
                >
                    Recharge Wallet
                </Typography>
                <Typography
                    variant="body2"
                    sx={{ textAlign: "center", color: "text.secondary", mb: 3 }}
                >
                    Choose a method and recharge your wallet
                </Typography>

                {/* Tabs */}
                <Tabs
                    value={tab}
                    onChange={(e, newValue) => setTab(newValue)}
                    variant="fullWidth"
                    sx={{
                        mb: 3,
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

                {/* Content */}
                {tab === "online" && (
                    <Box>
                        <Typography fontWeight="bold" mb={1}>
                            Online Wallet Recharge
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Recharge Amount
                        </Typography>
                        <TextField
                            fullWidth
                            size="small"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            InputProps={{
                                startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>,
                            }}
                            sx={{ mb: 2 }}
                        />

                        {/* Quick Select */}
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
                                            backgroundColor:
                                                amount === amt ? "#0B132B" : "transparent",
                                            color: amount === amt ? "#fff" : "inherit",
                                            textTransform: "none",
                                            borderRadius: "6px",
                                            fontWeight: "bold",
                                            "&:hover": {
                                                backgroundColor:
                                                    amount === amt ? "#0B132B" : "rgba(0,0,0,0.04)",
                                            },
                                        }}
                                    >
                                        ₹{amt}
                                    </Button>
                                </Grid>
                            ))}
                        </Grid>

                        {/* Amount Display */}
                        <TextField
                            fullWidth
                            size="small"
                            value={`₹${amount}`}
                            InputProps={{
                                readOnly: true,
                            }}
                            label="Amount to be credited"
                            sx={{ mb: 3 }}
                        />

                        {/* Pay Button */}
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
                                "&:hover": {
                                    backgroundColor: "#1C2541",
                                },
                            }}
                        >
                            Pay ₹{amount}
                        </Button>
                    </Box>
                )}
                {/* Manual Recharge form section */}
                {tab === 'manual' && (
                    <Paper
                        elevation={3}
                        sx={{
                            p: 4,
                            maxWidth: '600px',
                            width: '100%',
                            borderRadius: 2,
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                        }}
                    >
                        <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
                            Manual Wallet Rechargex
                        </Typography>
                        <Box component="form" onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                {/* Recharge Amount Input */}
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth>
                                        <InputLabel id="recharge-amount-label">Recharge Amount</InputLabel>
                                        <Select
                                            labelId="recharge-amount-label"
                                            id="recharge-amount-select"
                                            value={rechargeAmount}
                                            label="Recharge Amount"
                                            onChange={handleRechargeChange}
                                            sx={{ borderRadius: 2 }}
                                        >
                                            <MenuItem value={100}>₹100</MenuItem>
                                            <MenuItem value={500}>₹500</MenuItem>
                                            <MenuItem value={1000}>₹1,000</MenuItem>
                                            <MenuItem value={2500}>₹2,500</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                {/* Transaction ID Input */}
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Transaction ID"
                                        variant="outlined"
                                        value={transactionId}
                                        onChange={handleTransactionChange}
                                        sx={{ borderRadius: 2 }}
                                        placeholder="Enter transaction ID"
                                    />
                                </Grid>
                            </Grid>

                            {/* QR Code Section */}
                            <Box sx={{ mt: 4, textAlign: 'left' }}>
                                <Typography variant="body1" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Scan QR to Pay
                                </Typography>
                                <Box
                                    sx={{
                                        border: '1px dashed #bdbdbd',
                                        borderRadius: 2,
                                        p: 2,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        minHeight: '200px',
                                        backgroundColor: '#fafafa'
                                    }}
                                >
                                    {/* Placeholder for the QR code image */}
                                    <img
                                        src="https://placehold.co/200x200/png?text=QR+Code"
                                        alt="QR Code"
                                        style={{ width: '200px', height: '200px', borderRadius: '8px' }}
                                    />
                                </Box>
                            </Box>

                            {/* Submit Button */}
                            <Stack direction="row" justifyContent="flex-end" sx={{ mt: 4 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    sx={{
                                        backgroundColor: '#1a237e',
                                        '&:hover': {
                                            backgroundColor: '#0d1b4c'
                                        },
                                        borderRadius: 2,
                                        fontWeight: 'bold',
                                        py: 1.5,
                                        px: 3
                                    }}
                                >
                                    Submit Recharge
                                </Button>
                            </Stack>
                        </Box>
                    </Paper>
                )}

            </Paper>
        </Box>
    );
}
