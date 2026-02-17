import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Card,
    CardContent,
    Grid,
    IconButton,
    InputAdornment,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";

export default function AddProductsToShip() {
    const [quantity, setQuantity] = useState(1);

    return (
        <Box sx={{ p: 2, border: "1px solid #ddd", borderRadius: 2 }}>
            {/* Title */}
            <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
                Add products to be shipped
            </Typography>

            {/* Search Bar */}
            <TextField
                fullWidth
                placeholder="Search by product name / SKU code"
                variant="outlined"
                size="small"
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
                sx={{ mb: 1 }}
            />

            {/* Info Text */}
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Add the products you want to ship. This cannot be modified once the
                order is created.
            </Typography>

            {/* Product Card */}
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                    <Grid container alignItems="center" spacing={2}>
                        {/* Product Icon */}
                        <Grid item>
                            <Box
                                sx={{
                                    width: 40,
                                    height: 40,
                                    bgcolor: "#f5f5f5",
                                    borderRadius: 1,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 24,
                                }}
                            >
                                📦
                            </Box>
                        </Grid>

                        {/* Product Details */}
                        <Grid item xs>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                product2
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                SKU: sssss
                            </Typography>
                        </Grid>

                        {/* Price */}
                        <Grid item>
                            <Typography variant="body1">₹12.00</Typography>
                        </Grid>

                        {/* Quantity */}
                        <Grid item>
                            <TextField
                                type="number"
                                size="small"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                inputProps={{ min: 1, style: { textAlign: "center" } }}
                                sx={{ width: 60 }}
                            />
                        </Grid>

                        {/* Total */}
                        <Grid item>
                            <Typography variant="body1">
                                ₹{(12 * quantity).toFixed(2)}
                            </Typography>
                        </Grid>

                        {/* Delete Button */}
                        <Grid item>
                            <IconButton color="error">
                                <DeleteIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
}
