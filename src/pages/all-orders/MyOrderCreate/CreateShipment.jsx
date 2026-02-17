import React, { useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Checkbox,
    FormControlLabel,
    Card,
    CardContent,
    IconButton,
} from "@mui/material";

export default function CreateForwardShipment() {
    const [itemCount, setItemCount] = useState(0);

    return (
        <Box sx={{ p: 3, fontFamily: "Arial" }}>
            <Typography variant="h6" gutterBottom>
                Create Forward Shipment
            </Typography>

            <Grid container spacing={3}>
                {/* Left Side */}
                <Grid item xs={12} md={8}>
                    {/* Order Details */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Order Details
                            </Typography>
                            <TextField
                                label="Order ID / Reference Number"
                                fullWidth
                                size="small"
                            />
                        </CardContent>
                    </Card>

                    {/* Shipment Details */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Shipment Details
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={8}>
                                    <TextField
                                        label="Shipment Description"
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4} sx={{ display: "flex", alignItems: "center" }}>
                                    <Typography sx={{ mr: 2 }}>Item Count</Typography>
                                    <Button variant="outlined" onClick={() => setItemCount(itemCount - 1)}>-</Button>
                                    <Typography sx={{ mx: 2 }}>{itemCount}</Typography>
                                    <Button variant="outlined" onClick={() => setItemCount(itemCount + 1)}>+</Button>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth size="small">
                                        <InputLabel>Product Category</InputLabel>
                                        <Select label="Product Category">
                                            <MenuItem value="">Select Product Category</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField label="HSN Code (Optional)" fullWidth size="small" />
                                </Grid>

                                <Grid item xs={4}>
                                    <TextField label="Shipment Value" fullWidth size="small" />
                                </Grid>
                                <Grid item xs={4}>
                                    <TextField label="Tax Value" fullWidth size="small" />
                                </Grid>
                                <Grid item xs={4}>
                                    <TextField label="Total Value" fullWidth size="small" />
                                </Grid>
                            </Grid>

                            <FormControlLabel
                                control={<Checkbox />}
                                label="My package contains fragile items"
                                sx={{ mt: 2 }}
                            />
                        </CardContent>
                    </Card>

                    {/* Payment Details */}
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Payment Details
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <TextField label="Invoice Number (Optional)" fullWidth size="small" />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        label="Invoice Date (Optional)"
                                        type="date"
                                        fullWidth
                                        size="small"
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth size="small">
                                        <InputLabel>Payment Mode</InputLabel>
                                        <Select value="PREPAID">
                                            <MenuItem value="PREPAID">PREPAID</MenuItem>
                                            <MenuItem value="COD">COD</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Right Side */}
                <Grid item xs={12} md={4}>
                    {/* Delivery Details */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Delivery Details
                            </Typography>
                            <FormControl fullWidth size="small">
                                <InputLabel>Select Facility</InputLabel>
                                <Select>
                                    <MenuItem value="">Select Facility</MenuItem>
                                </Select>
                            </FormControl>
                            <Box sx={{ mt: 2 }}>
                                <Button variant="text">+ Add Seller Details</Button>
                            </Box>
                            <Box>
                                <Button variant="text">+ Add Customer Details</Button>
                            </Box>
                        </CardContent>
                    </Card>

                    {/* Box Details */}
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Box Details
                            </Typography>

                            <Typography variant="body2">How many boxes will you ship?</Typography>
                            <Box sx={{ display: "flex", gap: 1, my: 1 }}>
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <Button key={n} variant={n === 1 ? "contained" : "outlined"}>
                                        {n}
                                    </Button>
                                ))}
                            </Box>

                            <FormControl fullWidth size="small" sx={{ mt: 2 }}>
                                <InputLabel>Package Type</InputLabel>
                                <Select>
                                    <MenuItem value="">Select Package Type</MenuItem>
                                </Select>
                            </FormControl>

                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Size
                            </Typography>
                            <Box sx={{ display: "flex", gap: 1, my: 1 }}>
                                <TextField label="L" size="small" />
                                <TextField label="B" size="small" />
                                <TextField label="H" size="small" />
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                                Length + Breadth + Height should be at least 15 cm
                            </Typography>

                            {/* <TextField
                                label="Packaged Weight (gm)"
                                fullWidth
                                size="small"
                                sx={{ mt: 2 }}
                            /> */}
                            <Typography variant="caption" color="text.secondary">
                                Packaged weight should be at least 50 grams
                            </Typography>

                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Total Chargeable Weight: -- gm
                            </Typography>

                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Choose shipping mode
                            </Typography>
                            <Box sx={{ display: "flex", gap: 2, my: 1 }}>
                                <Button variant="contained" fullWidth>Surface ₹---</Button>
                                <Button variant="outlined" fullWidth>Express ₹---</Button>
                            </Box>

                            <FormControl fullWidth size="small" sx={{ mt: 2 }}>
                                <InputLabel>Shipping Cost Breakup</InputLabel>
                                <Select>
                                    <MenuItem value="">Shipping cost will be based on total weight and mode</MenuItem>
                                </Select>
                            </FormControl>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Footer */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
                <Button variant="outlined">Cancel</Button>
                <Button variant="contained" color="primary">
                    Create Forward Shipment
                </Button>
            </Box>
        </Box>
    );
}
