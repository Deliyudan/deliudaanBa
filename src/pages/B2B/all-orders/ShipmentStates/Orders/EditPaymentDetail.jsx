import React, { useState } from 'react';
import {
    Paper, Typography, TextField, Box, IconButton, Divider, Button, List, ListItem, ListItemIcon, ListItemText, Radio
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// This component shows the editable payment options
const EditPaymentDetailsView = ({ onSave, onCancel, paymentMode }) => {
    const [selectedMode, setSelectedMode] = useState("Pre-Paid");
    const [collectableAmount, setCollectableAmount] = useState("");

    const handleSave = () => {
        onSave(selectedMode);
    };

    return (
        <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocalMallIcon sx={{ color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight={600}>
                        Payment Details
                    </Typography>
                </Box>
                <IconButton size="small" onClick={onCancel}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body1" fontWeight={600} mb={1}>
                Payment Mode
            </Typography>
            <List>
                <ListItem
                    button
                    onClick={() => setSelectedMode('Pre-Paid')}
                    sx={{
                        border: 1,
                        borderColor: selectedMode === 'Pre-Paid' ? 'primary.main' : 'grey.300',
                        borderRadius: 2,
                        mb: 1,
                    }}
                >
                    <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Pre-Paid" />
                    <Radio checked={selectedMode === 'Pre-Paid'} />
                </ListItem>

                <ListItem
                    button
                    onClick={() => setSelectedMode("Cash On Delivery")}
                    sx={{
                        border: 1,
                        borderColor:
                            selectedMode === "Cash On Delivery" ? "primary.main" : "grey.300",
                        borderRadius: 2,
                        alignItems: "flex-start", // align properly if textfield shows
                        p: 2,
                    }}
                >


                    {/* Text + Radio row */}
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", flexGrow: 1 }}>
                        <ListItemIcon>
                            <PaymentsOutlinedIcon
                                color={selectedMode === "Cash On Delivery" ? "primary" : "action"}
                            />
                        </ListItemIcon>
                        <ListItemText
                            sx={{ whiteSpace: "nowrap", mr: 2 }}
                            primary="Cash On Delivery"
                        />
                        <Radio checked={selectedMode === "Cash On Delivery"} />
                    </Box>

                    {/* Show textfield only if COD is selected */}
                    {selectedMode === "Cash On Delivery" && (
                        <TextField
                            label="Collectable Amount"
                            placeholder="Enter Amount"
                            value={collectableAmount}
                            onChange={(e) => setCollectableAmount(e.target.value)}
                            fullWidth
                            size="small"
                            sx={{ mt: 1 }}
                        />
                    )}
                </ListItem>

            </List>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button variant="outlined" onClick={onCancel}>
                    Cancel
                </Button>
                <Button variant="contained" onClick={handleSave}>
                    Save
                </Button>
            </Box>
        </Paper>
    );
};

export default EditPaymentDetailsView;