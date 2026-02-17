import React, { useState } from 'react';
import {
    Typography,
    TextField,
    Button,
    Grid,
    Paper,
    Box,
    IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const EditShippingAddressForm = ({ onClose }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        phone: '',
        address1: '',
        address2: '',
        city: 'Ahmedabad',
        state: 'Gujarat',
        zipCode: '380001',
        country: 'India'
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }));
    };

    const validate = () => {
        let tempErrors = {};
        tempErrors.firstName = formData.firstName ? "" : "This field is required.";
        tempErrors.phone = formData.phone ? "" : "This field is required.";
        tempErrors.address1 = formData.address1 ? "" : "This field is required.";
        setErrors(tempErrors);
        return Object.values(tempErrors).every(x => x === "");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form submitted successfully:', formData);
            alert('Address saved!');
            if (onClose) {
                onClose();
            }
        } else {
            console.log('Form validation failed.');
        }
    };

    return (
        <Box sx={{ p: 4, pt: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Box>
                    <Typography component="h1" variant="h4" gutterBottom>
                        Edit Shipping Address
                    </Typography>
                    <Typography>Edit shipping address for the shipment</Typography>
                </Box>

                <IconButton size="small" onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </Box>

            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Grid container spacing={3}>
                    {/* First and Last Name */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            id="firstName"
                            name="firstName"
                            label="First name"
                            fullWidth
                            autoComplete="given-name"
                            variant="outlined"
                            value={formData.firstName}
                            onChange={handleChange}
                            error={!!errors.firstName}
                            helperText={errors.firstName}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            id="phone"
                            name="phone number"
                            label="Phone number"
                            fullWidth
                            autoComplete="family-name"
                            variant="outlined"
                            value={formData.phone}
                            onChange={handleChange}
                            error={!!errors.phone}
                            helperText={errors.phone}
                        />
                    </Grid>

                    {/* Address Lines */}
                    <Grid item xs={12}>
                        <TextField
                            required
                            id="address1"
                            name="address1"
                            label="Address line 1"
                            fullWidth
                            autoComplete="shipping address-line1"
                            variant="outlined"
                            value={formData.address1}
                            onChange={handleChange}
                            error={!!errors.address1}
                            helperText={errors.address1}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            id="address2"
                            name="address2"
                            label="Address line 2"
                            fullWidth
                            autoComplete="shipping address-line2"
                            variant="outlined"
                            value={formData.address2}
                            onChange={handleChange}
                        />
                    </Grid>

                    {/* City, State, Zip, Country - These are now disabled */}
                    <Grid item xs={12} sm={6}>
                        <TextField
                            disabled
                            id="city"
                            name="city"
                            label="City"
                            fullWidth
                            variant="outlined"
                            value={formData.city}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            disabled
                            id="state"
                            name="state"
                            label="State/Province/Region"
                            fullWidth
                            variant="outlined"
                            value={formData.state}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            disabled
                            id="zipCode"
                            name="zipCode"
                            label="Zip / Postal code"
                            fullWidth
                            variant="outlined"
                            value={formData.zipCode}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            disabled
                            id="country"
                            name="country"
                            label="Country"
                            fullWidth
                            variant="outlined"
                            value={formData.country}
                        />
                    </Grid>

                    {/* Buttons */}
                    <Grid item xs={12}>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                            <Button variant="outlined" color="primary" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="contained" color="primary">
                                Save Address
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
};

export default EditShippingAddressForm;