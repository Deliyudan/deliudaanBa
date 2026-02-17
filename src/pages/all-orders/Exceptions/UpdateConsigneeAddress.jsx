import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    TextField,
    Typography,
    Grid,
    Button,
    Checkbox,
    FormControlLabel,
} from "@mui/material";

const UpdateConsigneeAddress = ({ open, handleClose }) => {
    const [addressError, setAddressError] = useState(true);

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            {/* Title */}
            <DialogTitle sx={{ fontWeight: "600", fontSize: "20px" }}>
                Update Consignee Address
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Update missing address details
                </Typography>
            </DialogTitle>

            <DialogContent dividers>
                <Grid container spacing={2}>
                    {/* First & Last Name */}
                    <Grid item xs={6}>
                        <TextField fullWidth label="First Name" defaultValue="vaghela" />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="Last Name" defaultValue="bhagirath" />
                    </Grid>

                    {/* Email */}
                    <Grid item xs={12}>
                        <TextField fullWidth label="Email" placeholder="Enter email ID" />
                    </Grid>

                    {/* Phone Number */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Phone Number"
                            defaultValue="+91 XXXXX0930"
                        />
                    </Grid>

                    {/* Shipping Address 1 */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Shipping Address Line 1"
                            defaultValue="vaghela bhagirath singh bahadur singh dhanala vachllo bhag st bus stand dholera"
                            error={addressError}
                            helperText={
                                addressError
                                    ? "Bad Address: Higher chance of shipment to get returned"
                                    : ""
                            }
                        />
                    </Grid>

                    {/* Shipping Address 2 */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Shipping Address Line 2 (Optional)"
                            placeholder="Address Line 2"
                            helperText="This will be used in the invoices that you will print"
                        />
                    </Grid>

                    {/* Country, Pincode, State, City */}
                    <Grid item xs={6}>
                        <TextField fullWidth label="Country" value="India" disabled />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="Pincode" value="382465" disabled />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="State" value="Gujarat" disabled />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="City" value="Gujarat" disabled />
                    </Grid>

                    {/* Billing Address Checkbox */}
                    <Grid item xs={12}>
                        <FormControlLabel
                            control={<Checkbox defaultChecked />}
                            label="Billing address same as the shipping address"
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            {/* Footer Buttons */}
            <DialogActions sx={{ display: "flex", justifyContent: "space-between" }}>
                <Button
                    variant="outlined"
                    sx={{ textTransform: "none" }}
                >
                    Reattempt with Same Details
                </Button>
                <Box>
                    <Button onClick={handleClose} sx={{ textTransform: "none", mr: 1 }}>
                        Cancel
                    </Button>
                    <Button variant="contained" sx={{ textTransform: "none" }}>
                        Save Changes
                    </Button>
                </Box>
            </DialogActions>
        </Dialog>
    );
};

export default UpdateConsigneeAddress;
