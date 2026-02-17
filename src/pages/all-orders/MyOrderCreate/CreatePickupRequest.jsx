import React, { useState } from "react";
import {
    Box,
    Typography,
    Card,
    CardContent,
    TextField,
    MenuItem,
    InputAdornment,
    IconButton,
    Divider,
    Dialog,
    DialogContent,
    DialogTitle,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddPickupAddressDialog from "./AddPickupAddress";
import PickupDetails from "./PickupDetails";

const PickupRequestDialog = ({ open, onClose }) => {
    const [search, setSearch] = useState("");
    const [openDropdown, setOpenDropdown] = useState(false);
    const [addPickupAddressOpen, setAddPickupAddressDialogOpen] = useState(false);

    // NEW: state to manage selected location
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [pickupDetailsOpen, setPickupDetailsOpen] = useState(false);

    const pickupLocations = [
        {
            name: "SATYA Prakash Gurjar",
            address:
                "403,a wing shiv darshan society sariput nagar near seepz village j.v. link road Andheri East Mumbai, Mumbai - 400093",
        },
        {
            name: "KRISH@#",
            address: "27, Kazipura Street, Bhopal - 462001",
        },
        {
            name: "Warka dadai pali",
            address:
                "Warka school Rajpurohit ka was warka dadai pali pali daiai aakriya, Khinwara - 306601",
        },
    ];

    const filteredLocations = pickupLocations.filter(
        (loc) =>
            loc.name.toLowerCase().includes(search.toLowerCase()) ||
            loc.address.toLowerCase().includes(search.toLowerCase())
    );

    // Handle location click
    const handleLocationClick = (loc) => {
        setSelectedLocation(loc);
        setPickupDetailsOpen(true);
        setOpenDropdown(false); // close dropdown
    };

    return (
        <>
            {/* Main Dialog */}
            <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
                {/* Title */}
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        p: 2,
                        pb: 1,
                    }}
                >
                    <IconButton onClick={onClose}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold" sx={{ ml: 1 }}>
                        Create Pickup Request
                    </Typography>
                </DialogTitle>

                {/* Content */}
                <DialogContent dividers sx={{ p: 3 }}>
                    {/* Pickup Details Card */}
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Pickup Details
                            </Typography>

                            {/* Dropdown (Fake styled select) */}
                            <Box
                                sx={{
                                    mt: 1,
                                    border: "1px solid #cfd4dc",
                                    borderRadius: 1,
                                    px: 2,
                                    py: 1.5,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                }}
                                onClick={() => setOpenDropdown((prev) => !prev)}
                            >
                                <Typography color="text.secondary">
                                    Select Pickup Location
                                </Typography>
                                <ExpandMoreIcon />
                            </Box>

                            {/* Dropdown List */}
                            {openDropdown && (
                                <Box
                                    sx={{
                                        border: "1px solid #cfd4dc",
                                        borderTop: "none",
                                        borderRadius: "0 0 8px 8px",
                                        mt: -0.5,
                                    }}
                                >
                                    {/* Search Box */}
                                    <TextField
                                        fullWidth
                                        variant="outlined"
                                        placeholder="Search Pickup Locations"
                                        size="small"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchIcon fontSize="small" />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={{
                                            borderBottom: "1px solid #e0e0e0",
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: 0,
                                            },
                                        }}
                                    />

                                    {/* List of Locations */}
                                    <Box sx={{ maxHeight: 200, overflowY: "auto" }}>
                                        {filteredLocations.map((loc, i) => (
                                            <MenuItem
                                                key={i}
                                                sx={{ display: "block", py: 1.5 }}
                                                onClick={() => handleLocationClick(loc)}
                                            >
                                                <Typography fontWeight="bold">{loc.name}</Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {loc.address}
                                                </Typography>
                                            </MenuItem>
                                        ))}
                                    </Box>

                                    <Divider />
                                    {/* Add Pickup Location */}
                                    <Box
                                        sx={{
                                            p: 1.5,
                                            color: "primary.main",
                                            display: "flex",
                                            alignItems: "center",
                                            cursor: "pointer",
                                        }}
                                        onClick={() => setAddPickupAddressDialogOpen(true)}
                                    >
                                        <Typography fontWeight="bold">
                                            + Add Pickup Address
                                        </Typography>
                                    </Box>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </DialogContent>
            </Dialog>

            {/* Pickup Details Dialog */}
            <PickupDetails
                open={pickupDetailsOpen}
                onClose={() => setPickupDetailsOpen(false)}
                location={selectedLocation} // pass selected location
            />

            {/* Add Pickup Location Dialog */}
            <AddPickupAddressDialog
                open={addPickupAddressOpen}
                onClose={() => setAddPickupAddressDialogOpen(false)}
            />
        </>
    );
};

export default PickupRequestDialog;
