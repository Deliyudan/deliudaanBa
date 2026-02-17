import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Grid,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    Typography,
} from "@mui/material";

const ItemDetailsModal = ({ open, handleClose, handleAddItem }) => {
    const [formData, setFormData] = useState({
        itemName: "",
        price: "",
        taxes: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = () => {
        // Validate inputs
        if (!formData.itemName || !formData.price) {
            alert("Please enter item name and price");
            return;
        }

        const newItem = {
            name: formData.itemName,
            price: Number(formData.price),
            taxes: formData.taxes,
        };

        // Call parent handler
        handleAddItem(newItem);

        // Reset form
        setFormData({ itemName: "", price: "", taxes: "" });

        // Close modal
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Item Details</DialogTitle>
            <DialogContent>
                <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
                    Add item category and other details
                </Typography>

                <Grid container spacing={2}>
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

                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel>Taxes</InputLabel>
                            <Select
                                label="Taxes"
                                name="taxes"
                                value={formData.taxes}
                                onChange={handleChange}
                            >
                                <MenuItem value="CGST">CGST</MenuItem>
                                <MenuItem value="SGST">SGST</MenuItem>
                                <MenuItem value="GST">GST</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Precentage"
                            name="precentage"
                            placeholder="Enter prcentege"
                            value={formData.precentage}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} variant="outlined">
                    Cancel
                </Button>
                <Button onClick={handleSubmit} variant="contained">
                    Add Item
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ItemDetailsModal;
