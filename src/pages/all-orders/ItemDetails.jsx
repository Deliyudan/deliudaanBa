import React, { useState } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    Button, Grid, MenuItem, FormControl, InputLabel, Select, Typography,
} from "@mui/material";

const ItemDetailsModal = ({ open, handleClose }) => {
    const [formData, setFormData] = useState({
        itemName: "",
        skuCode: "",
        category: "",
        price: "",
        taxes: "",
        discount: "",
        discountType: "Percent",
        productImage: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = () => {
        console.log("Item Added:", formData);
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            {/* Header */}
            <DialogTitle>Item Details</DialogTitle>
            <DialogContent>
                <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
                    Add item category and other details
                </Typography>

                <Grid container spacing={2}>
                    {/* Item Name */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Item Name"
                            name="itemName"
                            placeholder="Enter item name"
                            value={formData.itemName}
                            onChange={handleChange}
                        />
                    </Grid>

                    {/* SKU Code */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="SKU Code"
                            name="skuCode"
                            placeholder="Enter SKU code"
                            value={formData.skuCode}
                            onChange={handleChange}
                        />
                    </Grid>

                    {/* Category */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Category"
                            name="category"
                            placeholder="For example, Electronics"
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </Grid>

                    {/* Price */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Price"
                            name="price"
                            placeholder="₹ Enter price"
                            value={formData.price}
                            onChange={handleChange}
                        />
                    </Grid>

                    {/* Taxes */}
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel>Taxes</InputLabel>
                            <Select
                                label="Taxes"
                                name="taxes"
                                value={formData.taxes}
                                onChange={handleChange}
                            >
                                <MenuItem value="GST">GST</MenuItem>
                                <MenuItem value="VAT">VAT</MenuItem>
                                <MenuItem value="None">None</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Discount + Type */}
                    <Grid item xs={8}>
                        <TextField
                            fullWidth
                            label="Discount (Optional)"
                            name="discount"
                            placeholder="Enter discount"
                            value={formData.discount}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <Select
                                name="discountType"
                                value={formData.discountType}
                                onChange={handleChange}
                            >
                                <MenuItem value="Percent">Percent</MenuItem>
                                <MenuItem value="Amount">Amount</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Product Image */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Product Image (Optional)"
                            name="productImage"
                            placeholder="Enter Image URL"
                            value={formData.productImage}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            {/* Footer Buttons */}
            <DialogActions>
                <Button onClick={handleClose} variant="outlined">
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    sx={{ bgcolor: "black", "&:hover": { bgcolor: "#333" } }}
                >
                    Add Item
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ItemDetailsModal;


// <ItemDetailsModal open={open} handleClose={() => setOpen(false)} />
