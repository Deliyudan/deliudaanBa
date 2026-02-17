import React, { useState } from "react";
import {
    Box, Typography, Button, Card, CardContent, Divider,
    Grid, Paper, Chip, Stack, IconButton, Link, TextField,
    Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import ListIcon from "@mui/icons-material/List";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EditIcon from "@mui/icons-material/Edit";
import InventoryIcon from "@mui/icons-material/Inventory";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import TransitHistory from "./MoreInfo"
import EditShippingAddressForm from "./EditShipingAddress"
import EditPaymentDetailsForm from "./EditPaymentDetail"
import PackageDetailsDialog from "./Weight"

import { useNavigate, useLocation } from "react-router-dom";
const OrderDetailsB2B = () => {
    const navigate = useNavigate();
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedStep, setSelectedStep] = useState(null);

    // Edit shiping address
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [selectedEditStep, setSelectedEditStep] = useState(null);

    // Edit Payment details
    // State for the payment section
    const [isEditingPayment, setIsEditingPayment] = useState(false);
    const [paymentMode, setPaymentMode] = useState('Pre-Paid');

    // Handlers for the payment section
    const handleOpenEditPayment = () => {
        setIsEditingPayment(true);
    };

    const handleSavePayment = (newMode) => {
        setPaymentMode(newMode);
        setIsEditingPayment(false);
        // You would typically send this data to your backend
        console.log('Payment mode saved:', newMode);
    };

    const handleCancelEditPayment = () => {
        setIsEditingPayment(false);
    };

    // Edit weight 
    const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
    const [selectedEditWeightStep, setSelectedEditWeightStep] = useState(null);

    // const navigate = useNavigate();
    const location = useLocation();
    const { status, awb } = location.state || {};
    console.log("shipment ", status)
    if (!status) {
        return (
            <Box p={3}>
                <Typography>No shipment details found.</Typography>
            </Box>
        );
    }

    // inside OrderDetails component

    const renderActionButtons = () => {
        switch (status) {
            case "New Save Order":
                return (
                    <Box display="flex" gap={1} >
                        <Button variant="outlined" size="small" color="error" sx={{ whiteSpace: "nowrap", }} startIcon={<CancelIcon />}>
                            Cancel Shipment
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );

            case "Ready To Ship":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="contained" color="primary" sx={{ whiteSpace: "nowrap", }} startIcon={<LocalShippingIcon />}>
                            Add to Pickup
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} color="error" startIcon={<CancelIcon />}>
                            Cancel Shipment
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );

            case "Ready for Pickup":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" color="warning" startIcon={<CancelIcon />}>
                            Cancel Pickup
                        </Button>
                        <Button variant="outlined" color="error" startIcon={<CancelIcon />}>
                            Cancel Shipment
                        </Button>
                        <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );

            case "In-transit":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" color="error" sx={{ whiteSpace: "nowrap", }} startIcon={<CancelIcon />}>
                            Cancel Shipment
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );

            case "RTO - In Transit":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );
            case "Output Delivery":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );
            case "Delivered":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" size="small" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Print POD
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Initiate Return
                        </Button>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help?
                        </Button>
                    </Box>
                );
            case "All Shipments":
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );

            default:
                return (
                    <Box display="flex" gap={1}>
                        <Button variant="outlined" sx={{ whiteSpace: "nowrap", }} startIcon={<HelpOutlineIcon />}>
                            Need Help
                        </Button>
                    </Box>
                );
        }
    };

    const MoreInfoDialog = ({ open, onClose, data }) => {
        return (
            <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
                {/* Directly render the TransitHistory UI inside the dialog */}
                <TransitHistory onClose={onClose} />
            </Dialog>
        );
    };
    const EditShipingAddressDialog = ({ open, onClose, data }) => {
        return (
            <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
                {/* Directly render the TransitHistory UI inside the dialog */}
                <EditShippingAddressForm onClose={onClose} />
            </Dialog>
        );
    }


    // seller details
    const [isEditingSeller, setIsEditingSeller] = useState(false);

    // seller state
    const [seller, setSeller] = useState({
        name: "John Doe",
        address: "123 Street, City",
        number: "9876543210",
    });

    const [tempSeller, setTempSeller] = useState(seller);

    const handleOpenEditSeller = () => {
        setTempSeller(seller); // copy current seller data
        setIsEditingSeller(true);
    };

    const handleCancelEditSeller = () => {
        setIsEditingSeller(false);
    };

    const handleSaveSeller = () => {
        setSeller(tempSeller);
        setIsEditingSeller(false);
    };

    return (
        <Box p={3} sx={{ background: "#fff", minHeight: "100vh", maxWidth: "130vh" }}>
            {/* Back Link */}
            <Typography variant="body1"
                onClick={() => navigate(-1)} // 👈 Goes back to previous page
                sx={{ mb: 2, cursor: "pointer" }}
            >
                ← Order Details
            </Typography>

            {/* Main Card */}
            <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
                <CardContent>
                    {/* Header Section */}
                    <Grid
                        container
                        spacing={2}
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        {/* Left Top Section (AWB + ID) */}
                        <Grid item xs={12} md={8}>
                            <Box>
                                <Typography variant="h6" fontWeight={600}>
                                    AWB# 39173710003533
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    SG2736-0039
                                </Typography>
                            </Box>
                        </Grid>

                        {/* Right Top Section (Action Buttons) */}
                        <Grid
                            item
                            xs={12}
                            md={4}
                            sx={{
                                display: "flex",
                                justifyContent: { xs: "flex-start", md: "flex-end" },
                                gap: 1,
                            }}
                        >
                            {renderActionButtons()}
                        </Grid>

                        {/* Chips Section (Full Width on Mobile, 8/12 on Desktop) */}
                        <Grid item xs={12} md={20}>
                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 2,
                                }}
                            >
                                {/* Delivery Status */}
                                <Chip
                                    label={status}
                                    sx={{
                                        backgroundColor: "#f0f4ff",
                                        color: "#3b82f6",
                                        fontWeight: 600,
                                    }}
                                />

                                {/* Manifested On */}
                                <Chip
                                    icon={<CalendarTodayIcon sx={{ fontSize: 16 }} />}
                                    label="Manifested On: 22 Aug 2025"
                                    sx={{
                                        backgroundColor: "#f3f4f6",
                                        color: "#374151",
                                        fontWeight: 500,
                                        "& .MuiChip-icon": { color: "#374151" },
                                    }}
                                />

                                {/* Surface */}
                                <Chip
                                    icon={<DirectionsCarIcon sx={{ fontSize: 16 }} />}
                                    label="Surface"
                                    sx={{
                                        backgroundColor: "#f3f4f6",
                                        color: "#374151",
                                        fontWeight: 500,
                                        "& .MuiChip-icon": { color: "#374151" },
                                    }}
                                />

                                {/* Support Tickets */}
                                <Chip
                                    icon={<ConfirmationNumberOutlinedIcon sx={{ fontSize: 16 }} />}
                                    label="0 Support Tickets"
                                    variant="outlined"
                                    sx={{
                                        borderColor: "#3b82f6",
                                        color: "#3b82f6",
                                        fontWeight: 600,
                                        "& .MuiChip-icon": { color: "#3b82f6" },
                                    }}
                                />

                                {/* Bad Address */}
                                <Chip
                                    icon={<LocationOnIcon sx={{ fontSize: 16 }} />}
                                    label="Bad Address"
                                    sx={{
                                        backgroundColor: "#fee2e2",
                                        color: "#dc2626",
                                        fontWeight: 600,
                                        "& .MuiChip-icon": { color: "#dc2626" },
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>


                    <Divider sx={{ my: 2 }} />

                    <Grid container spacing={2}>
                        {/* Left Column */}
                        <Grid item xs={12} md={8} >
                            <Stack spacing={2}>
                                {/* Delivery Details */}
                                <Card
                                    sx={{
                                        borderRadius: 2,
                                        border: "1px solid #e0e0e0",
                                        boxShadow: "none",
                                        p: 2,
                                        position: "relative",
                                    }}
                                >
                                    <CardContent sx={{ p: 0 }}>
                                        {/* Header */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                                            <Box
                                                sx={{
                                                    background: "#f6f8fc",
                                                    borderRadius: "12px",
                                                    p: 1,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    mr: 1.5,
                                                }}
                                            >
                                                <LocationOnIcon sx={{ color: "#4a5568" }} />
                                            </Box>
                                            <Typography variant="h6" sx={{ fontWeight: 600, color: "#2d3748" }}>
                                                Delivery Details
                                            </Typography>
                                        </Box>

                                        {/* Pickup Address */}
                                        <Box sx={{ mb: 2 }}>
                                            <Box sx={{ display: "flex" }}>
                                                {/* Timeline Line */}
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        mr: 2,
                                                    }}
                                                >
                                                    {/* Orange Circle */}
                                                    <Box
                                                        sx={{
                                                            width: 12,
                                                            height: 12,
                                                            borderRadius: "50%",
                                                            border: "2px solid orange",
                                                            mb: 0.5,
                                                        }}
                                                    />
                                                    {/* Dashed Line */}
                                                    <Box
                                                        sx={{
                                                            flex: 1,
                                                            borderLeft: "2px dashed #a0aec0",
                                                            minHeight: "40px",
                                                            mb: 0.5,
                                                        }}
                                                    />
                                                    {/* Green Square */}
                                                    <Box
                                                        sx={{
                                                            width: 12,
                                                            height: 12,
                                                            border: "2px solid green",
                                                            borderRadius: "2px",
                                                        }}
                                                    />
                                                </Box>

                                                {/* Address Content */}
                                                <Box>
                                                    <Typography
                                                        variant="subtitle1"
                                                        sx={{ fontWeight: 600, mb: 0.5, color: "#2d3748" }}
                                                    >
                                                        Pickup Address
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ color: "#4a5568" }}>
                                                        maha chanchal agency c/o the professional courier
                                                        <br />
                                                        Balotra, Rajasthan, IN, 344022
                                                    </Typography>

                                                    {/* Seller Details */}
                                                    <Box sx={{ mt: 1.5, display: "flex", alignItems: "center" }}>
                                                        <InsertDriveFileOutlinedIcon
                                                            sx={{ fontSize: 18, mr: 1, color: "#4a5568" }}
                                                        />
                                                        <Typography variant="body2" sx={{ color: "#4a5568" }}>
                                                            GST : null
                                                        </Typography>
                                                    </Box>

                                                    {/* Delivery Address */}
                                                    <Box sx={{ mt: 2 }}>
                                                        <Typography
                                                            variant="subtitle1"
                                                            sx={{ fontWeight: 600, mb: 0.5, color: "#2d3748" }}
                                                        >
                                                            Delivery Address
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ color: "#4a5568" }}>
                                                            vaghela bhagirath (Dhanala - 382465)
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                color: "red",
                                                                fontWeight: 500,
                                                                display: "flex",
                                                                alignItems: "center",
                                                                mt: 0.5,
                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    fontSize: "14px",
                                                                    marginRight: "4px",
                                                                }}
                                                            >
                                                                ⚠
                                                            </span>
                                                            Bad Address
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Box>
                                    </CardContent>

                                    {/* Edit Icon */}
                                    <IconButton
                                        sx={{ position: "absolute", bottom: 8, right: 8, color: "#2d3748" }}
                                        onClick={() => {
                                            setSelectedEditStep("Delivery Address"); // or pass needed data
                                            setOpenEditDialog(true);
                                        }}
                                    >
                                        <EditIcon />
                                    </IconButton>

                                    <EditShipingAddressDialog
                                        open={openEditDialog}
                                        onClose={() => setOpenEditDialog(false)}
                                        data={selectedEditStep}
                                    />
                                </Card>



                                {/* Payment Details */}
                                {isEditingPayment ? (
                                    // Show the editable form when `isEditingPayment` is true
                                    <EditPaymentDetailsForm
                                        initialPaymentMode={paymentMode}
                                        onSave={handleSavePayment}
                                        onCancel={handleCancelEditPayment}
                                    />
                                ) : (
                                    // Show the summary view when `isEditingPayment` is false
                                    <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                            }}
                                        >
                                            <Box sx={{ display: "flex", gap: 2 }}>
                                                <LocalMallIcon sx={{ color: '#4a5568' }} />
                                                <Typography variant="subtitle1" fontWeight={600}>
                                                    Payment Details
                                                </Typography>
                                            </Box>
                                            <IconButton sx={{ color: "#2d3748" }} size="small" onClick={handleOpenEditPayment}>
                                                <EditIcon />
                                            </IconButton>
                                        </Box>
                                        <Divider sx={{ my: 1 }} />
                                        <Typography>
                                            Payment Mode: <strong>{paymentMode}</strong>
                                        </Typography>
                                        <Typography mt={1} fontWeight={600}>
                                            Grand Total: ₹750.00 (1 Item)
                                        </Typography>
                                    </Paper>
                                )}
                                {/* Seller Details */}
                                {isEditingSeller ? (
                                    // Editable Seller Form
                                    <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
                                        <Typography variant="subtitle1" fontWeight={600} mb={2}>
                                            Edit Seller Details
                                        </Typography>
                                        <Grid container spacing={3}>
                                            <Grid item xs={12} sm={4}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Name*
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    value={tempSeller.name}
                                                    onChange={(e) =>
                                                        setTempSeller({ ...tempSeller, name: e.target.value })
                                                    }
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={4}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Address*
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    value={tempSeller.address}
                                                    onChange={(e) =>
                                                        setTempSeller({ ...tempSeller, address: e.target.value })
                                                    }
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={4}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Number*
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    value={tempSeller.number}
                                                    onChange={(e) =>
                                                        setTempSeller({ ...tempSeller, number: e.target.value })
                                                    }
                                                />
                                            </Grid>
                                        </Grid>

                                        <Box mt={2} display="flex" gap={2}>
                                            <Button variant="contained" onClick={handleSaveSeller}>
                                                Save
                                            </Button>
                                            <Button variant="outlined" onClick={handleCancelEditSeller}>
                                                Cancel
                                            </Button>
                                        </Box>
                                    </Paper>
                                ) : (
                                    // Summary View
                                    <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                            }}
                                        >
                                            <Box sx={{ display: "flex", gap: 2 }}>
                                                <PersonIcon sx={{ color: "#4a5568" }} />
                                                <Typography variant="subtitle1" fontWeight={600}>
                                                    Seller Details
                                                </Typography>
                                            </Box>
                                            <IconButton
                                                sx={{ color: "#2d3748" }}
                                                size="small"
                                                onClick={handleOpenEditSeller}
                                            >
                                                <EditIcon />
                                            </IconButton>
                                        </Box>
                                        <Divider sx={{ my: 1 }} />
                                        <Typography>Name: {seller.name}</Typography>
                                        <Typography>Address: {seller.address}</Typography>
                                        <Typography>Number: {seller.number}</Typography>
                                    </Paper>
                                )}
                            </Stack>

                        </Grid>

                        {/* Right Column - Tracker */}
                        <Grid item xs={12} md={4}>
                            <Card
                                sx={{
                                    p: 2,
                                    borderRadius: "12px",
                                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                }}
                            >
                                {/* Header */}
                                <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                                    <IconButton size="small">
                                        <ListIcon />
                                    </IconButton>
                                    <Typography variant="h6" fontWeight={600}>
                                        Shipment Tracker
                                    </Typography>
                                </Stack>

                                {/* AWB Info */}
                                <Stack spacing={1} mb={2}>
                                    <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">
                                            AWB No
                                        </Typography>
                                        <Typography variant="body2" fontWeight={500}>
                                            39173710003511
                                        </Typography>
                                    </Stack>

                                    <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">
                                            Package Details
                                        </Typography>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <InventoryIcon fontSize="small" />
                                            <Typography variant="body2">20 x 20 x 12 cm</Typography>
                                        </Stack>
                                    </Stack>

                                    {/* <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">
                                            Weight
                                        </Typography>
                                        <Typography variant="body2">1000 gm</Typography>

                                        <IconButton
                                            sx={{ position: "absolute", bottom: 8, right: 8, color: "#2d3748" }}
                                            onClick={() => {
                                                setSelectedEditStep("Delivery Address"); // or pass needed data
                                                setOpenEditDialog(true);
                                            }}
                                        >
                                            <EditIcon />
                                        </IconButton>

                                        <PackageDetailsDialog
                                            open={openEditDialog}
                                            onClose={() => setOpenEditDialog(false)}
                                            data={selectedEditStep}
                                        />

                                    </Stack> */}

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        sx={{ position: "relative" }}
                                    >
                                        <Typography variant="body2" color="text.secondary">
                                            Weight
                                        </Typography>
                                        <Typography variant="body2">1000 gm</Typography>

                                        {/* Edit Icon */}
                                        <IconButton
                                            onClick={() => {
                                                setSelectedEditWeightStep("Package Details");
                                                setOpenEditWeightDialog(true);
                                            }}
                                            sx={{ ml: 1, color: "#2d3748" }}
                                        >
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                    </Stack>

                                    {/* Dialog */}
                                    <PackageDetailsDialog
                                        open={openEditWeightDialog}
                                        onClose={() => setOpenEditWeightDialog(false)}
                                        data={selectedEditWeightStep}
                                    />

                                </Stack>

                                <Divider sx={{ mb: 2 }} />

                                {/* Timeline */}
                                <Box sx={{ ml: 4 }}>
                                    {[
                                        {
                                            label: "Ready To Ship",
                                            time: "22 Aug 2025, 04:45 pm",
                                            icon: <LocalMallIcon sx={{ fontSize: 16 }} />,
                                            active: true,
                                        },
                                        {
                                            label: "Scheduled for Pickup",
                                            icon: <InventoryIcon sx={{ fontSize: 16 }} />,
                                            active: true,
                                        },
                                        {
                                            label: "In-transit",
                                            time: "23 Aug 2025, 04:06 pm",
                                            sub: "Added to Bag at Jodhpur_BasniPhase2_...",
                                            icon: <LocalShippingIcon sx={{ fontSize: 16 }} />,
                                            active: false,
                                            actions: [
                                                { label: "More info", href: "#" },
                                                { label: "View POD", href: "#" },
                                            ],
                                        },
                                        {
                                            label: "Out for delivery",
                                            icon: <DirectionsBikeIcon sx={{ fontSize: 16 }} />,
                                            active: false,
                                        },
                                        {
                                            label: "Delivered",
                                            sub: "Estimated date: 28 Aug 2025",
                                            icon: <CheckCircleIcon sx={{ fontSize: 16 }} />,
                                            active: false,
                                        },
                                    ].map((step, i, arr) => (
                                        <Stack
                                            key={i}
                                            spacing={0.5}
                                            mb={i === arr.length - 1 ? 0 : 3}
                                            sx={{ position: "relative" }}
                                        >
                                            {/* Timeline Dot */}
                                            <Box
                                                sx={{
                                                    position: "absolute",
                                                    left: "-33px",
                                                    top: "4px",
                                                    bgcolor: step.active ? "#4f7cff" : "white",
                                                    border: step.active ? "none" : "2px solid #4f7cff",
                                                    borderRadius: "50%",
                                                    width: 24,
                                                    height: 24,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: step.active ? "white" : "#4f7cff",
                                                    zIndex: 1,
                                                }}
                                            >
                                                {step.icon}
                                            </Box>

                                            {/* Connector line */}
                                            {i !== arr.length - 1 && (
                                                <Box
                                                    sx={{
                                                        position: "absolute",
                                                        left: "-22px",
                                                        top: "24px",
                                                        width: "2px",
                                                        height: "calc(100% + 12px)",
                                                        bgcolor: step.active ? "#4f7cff" : "#d3d3d3",
                                                    }}
                                                />
                                            )}

                                            {/* Step Text */}
                                            <Typography fontWeight={step.active ? 600 : 500}>{step.label}</Typography>
                                            {step.time && (
                                                <Typography variant="caption" color="text.secondary">
                                                    {step.time}
                                                </Typography>
                                            )}
                                            {step.sub && (
                                                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: "italic" }}>
                                                    {step.sub}
                                                </Typography>
                                            )}

                                            {/* Dynamic Actions */}
                                            {step.actions && (
                                                <Stack direction="row" spacing={2} mt={0.5}>
                                                    {step.actions.map((action, idx) => (
                                                        <Link
                                                            key={idx}
                                                            href={action.href}
                                                            underline="hover"
                                                            sx={{ fontSize: 12, color: "#4f7cff", fontWeight: 500 }}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                if (action.label === "More info") {
                                                                    setSelectedStep(step); // 👈 pass clicked step data
                                                                    setOpenDialog(true);
                                                                }
                                                            }}
                                                        >
                                                            {action.label}
                                                        </Link>
                                                    ))}
                                                </Stack>
                                            )}
                                        </Stack>
                                    ))}

                                    {/* Dialog Component */}
                                    <MoreInfoDialog
                                        open={openDialog}
                                        onClose={() => setOpenDialog(false)}
                                        data={selectedStep}
                                    />
                                </Box>
                            </Card>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default OrderDetailsB2B;
