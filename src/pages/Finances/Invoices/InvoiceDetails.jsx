import React from "react";
import {
    Box,
    Typography,
    Card,
    Divider,
    Paper,
    Button,
    Grid,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import DownloadIcon from "@mui/icons-material/Download";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import ReceiptIcon from '@mui/icons-material/Receipt';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';

import { useNavigate } from "react-router-dom";
export default function InvoiceDetails() {
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <Box 
        p={{ xs: 2, sm: 3 }} 
        sx={{ 
            background: "#f9f9f9", 
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center' 
        }}
    >
    <Box>Details</Box>
        {/* Main Content Container */}
        <Box sx={{ maxWidth: 'lg', width: '100%' }}>

            {/* Header */}
            <Box display="flex" alignItems="center" onClick={() => navigate(-1)} mb={3} gap={1} sx={{ cursor: "pointer" }}>
                <ArrowBackIosIcon fontSize="small" />
                <Typography variant="h6">Invoice Details</Typography>
            </Box>

            {/* Grid layout for main content */}
            <Grid container spacing={3}>
                {/* Main Card (Left) */}
                <Grid item xs={12} md={8}>
                    <Card sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}>
                        <Box display="flex" alignItems="center" gap={2} mb={2} flexWrap="wrap">
                            <Paper
                                sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    minWidth: 60,
                                    minHeight: 60,
                                }}
                            >
                                <TextSnippetIcon fontSize="large" />
                            </Paper>
                            <Typography variant="h5" fontWeight={600}>
                                EPG25183750
                            </Typography>
                        </Box>

                        <Box display="flex" flexDirection="row" gap={2} alignItems="center" flexWrap="wrap">
                            {/* Paid Badge */}
                            <Box
                                sx={{
                                    p: "2px 8px",
                                    borderRadius: 2,
                                    backgroundColor: "#d4f4dd",
                                    color: "#2b7a2b",
                                    fontWeight: 500,
                                    fontSize: "0.875rem",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                Paid
                            </Box>

                            {/* Invoice Date */}
                            <Box
                                sx={{
                                    bgcolor: "#F0F0F0",
                                    p: "4px 8px",
                                    borderRadius: 2,
                                    whiteSpace: "nowrap",
                                    display: "flex",
                                    gap: 1
                                }}
                            >
                                <PendingActionsIcon fontSize="small" />
                                <Typography variant="body2" color="text.secondary">
                                    Invoice Date: 31 Jul, 2025
                                </Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />
                        
                        {/* Top row: Invoice Details + Download Button */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                                mb: 3,
                            }}
                        >
                            <Box display="flex" alignItems="center" gap={1} sx={{ cursor: "pointer" }}>
                                <ReceiptIcon />
                                <Typography variant="h6">Invoice Details</Typography>
                            </Box>

                            <Box>
                                <Button variant="text" sx={{ textTransform: "none", fontWeight: 600 }}>
                                    Download Invoice
                                </Button>
                            </Box>
                        </Box>

                        {/* Centered Invoice Amount + Billing Info */}
                        <Paper
                            sx={{
                                borderRadius: 2,
                                bgcolor: "#F9F9FB",
                                p: { xs: 2, sm: 3 },
                                boxShadow: 1,
                                mt: 3,
                            }}
                        >
                            {/* Invoice Amount */}
                            <Box
                                display="flex"
                                flexDirection="column"
                                alignItems="center"
                                mb={3}
                            >
                                <CheckCircleOutlineIcon sx={{ color: "green", fontSize: 50, mb: 1 }} />
                                <Typography variant="body2">Invoice Amount</Typography>
                                <Typography variant="h4" fontWeight={600}>
                                    ₹ 2,837.17
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            {/* Billing Info */}
                            <Box>
                                <Typography variant="body2" fontWeight={600} mb={0.5}>
                                    GST Number
                                </Typography>
                                <Typography variant="body2" mb={2}>
                                    27DZRPM8098F1ZG
                                </Typography>

                                <Typography variant="body2" fontWeight={600} mb={0.5}>
                                    Billing Address
                                </Typography>
                                <Typography variant="body2">
                                    GROUND FLOOR, 92, SAFEPUR NA Beed 431122 Maharashtra
                                </Typography>
                            </Box>
                        </Paper>
                    </Card>
                </Grid>

                {/* Bill Info (Right) */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}>
                        <Typography variant="body1" fontWeight={600} mb={2}>
                            Bill Info
                        </Typography>

                        <Box display="flex" justifyContent="space-between" mb={1}>
                            <Typography>Freight</Typography>
                            <Typography>₹ 2,837.17</Typography>
                        </Box>
                        <Box display="flex" justifyContent="space-between" mb={1}>
                            <Typography>CGST(9%)</Typography>
                            <Typography>+ ₹ 0.00</Typography>
                        </Box>
                        <Box display="flex" justifyContent="space-between" mb={1}>
                            <Typography>SGST(9%)</Typography>
                            <Typography>+ ₹ 0.00</Typography>
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Typography fontWeight={600}>Amount Paid</Typography>
                            <Typography fontWeight={600}>₹ 2,837.17</Typography>
                        </Box>
                    </Card>
                </Grid>
            </Grid>

            {/* Download Transaction */}
            <Paper
                sx={{
                    mt: 3,
                    p: 2,
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderRadius: 2,
                    maxWidth: { xs: "100%", md: "65%" },
                    bgcolor: "#ECF0FF",
                    gap: 1,
                    mx: "auto"
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    View invoice charges by transaction
                </Typography>
                <Button
                    variant="outlined"
                    sx={{ cursor: "pointer", bgcolor: "#F9F9FB", mt: { xs: 1, sm: 0 } }}
                    size="small"
                    endIcon={<DownloadIcon />}
                >
                    Download Transaction list
                </Button>
            </Paper>
        </Box>
    </Box>

    );
}
