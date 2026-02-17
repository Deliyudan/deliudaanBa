import React from "react";
import {
    Box, Typography, Paper, Button, Divider, CardContent, Grid, IconButton, Link, Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';
import { useParams,useNavigate } from "react-router-dom";
// Small styled card box
const CardBox = ({ children }) => (
    <Paper
        variant="outlined"
        sx={{ borderRadius: 2, p: 2, mb: 2, backgroundColor: "white" }}
    >
        {children}
    </Paper>
);

const UserBillingDetailsB2B = () => {
    const { transactionId, awb } = useParams(); 
    const navigate = useNavigate();
    return (
        <Box sx={{ p: 3, bgcolor: "grey.50", minHeight: "100vh" }}>
            {/* Header Section */}
            <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={1} alignItems="center">
                    <IconButton onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="subtitle1">Transaction Details</Typography>
                </Stack>
                <Button
                    startIcon={<HelpOutlineIcon />}
                    size="small"
                    variant="outlined"
                >
                    Need Help?
                </Button>
            </Stack>

            {/* Transaction ID */}
            <Box sx={{ mt: 2 }}>
                <Typography variant="h6" fontWeight="bold">
                    MTX17557993187626840
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" mt={1}>
                    <Typography
                        variant="caption"
                        color="error"
                        sx={{
                            px: 1,
                            py: 0.3,
                            borderRadius: 1,
                            bgcolor: "error.50",
                            fontWeight: 500,
                        }}
                    >
                        Spend
                    </Typography>
                    <Typography sx={{ p: 0.5, borderRadius: 2, color: "text.secondary", bgcolor: "#F0F0F0" }} variant="body2" >
                        Transaction Date: 21 Aug, 2025 - 11:31 pm
                    </Typography>
                </Stack>
            </Box>

            <Grid container spacing={2} mt={2}>
                {/* Spend Details */}
                <Grid item xs={12} md={8}>
                    <CardBox>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Spend Details
                        </Typography>
                        <Paper
                            sx={{
                                bgcolor: "grey.50",
                                borderRadius: 2,
                                p: 3,
                                textAlign: "center",
                                mb: 2,
                            }}
                            variant="outlined"
                        >
                            <Typography variant="body1" color="error" fontWeight="bold">
                                Spend Amount
                            </Typography>
                            <Typography variant="h5" fontWeight="bold">
                                - ₹ 35.94
                            </Typography>
                        </Paper>
                        <Grid container spacing={2}>
                            <Grid item xs={6} md={3}>
                                <Typography variant="body2" color="text.secondary">
                                    Order ID
                                </Typography>
                                <Link href="#" underline="hover" sx={{ fontWeight: 500 }}>
                                    SG2736-0035 <OpenInNewIcon />
                                </Link>
                            </Grid>
                            <Grid item xs={6} md={3}>
                                <Typography variant="body2" color="text.secondary">
                                    AWB Number
                                </Typography>
                                <Typography variant="body2" sx={{ cursor: "pointer" }}>39173710003485</Typography>
                            </Grid>
                            <Grid item xs={6} md={3}>
                                <Typography variant="body2" color="text.secondary">
                                    Weight & Zone
                                </Typography>
                                <Typography variant="body2">100gms - Zone B</Typography>
                            </Grid>
                        </Grid>
                    </CardBox>

                    {/* Delivery Details */}
                    <CardBox>
                        {/* <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Delivery Details
                        </Typography>
                        <Stack spacing={1} mt={1}>
                            <Typography variant="body2" color="text.secondary">
                                Pickup Address
                            </Typography>
                            <Typography variant="body2">---</Typography>
                            <Divider flexItem sx={{ my: 1 }} />
                            <Typography variant="body2" color="text.secondary">
                                Delivery Address
                            </Typography>
                            <Typography variant="body2" fontWeight={500}>
                                Rahul Rawte (Maharashtra - 431102)
                            </Typography>
                            <Button size="small" sx={{ alignSelf: "flex-start", mt: 1 }}>
                                View Details
                            </Button>
                        </Stack> */}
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

                                        {/* Delivery Address */}
                                        <Box sx={{ mt: 2 }}>
                                            <Typography variant="body2">---</Typography>
                                            <Divider flexItem sx={{ my: 1 }} />
                                            <Typography variant="body2" color="text.secondary">
                                                Delivery Address
                                            </Typography>
                                            <Typography variant="body2" fontWeight={500}>
                                                Rahul Rawte (Maharashtra - 431102)
                                            </Typography>
                                            <Button size="small" sx={{ alignSelf: "flex-start", mt: 1 }}>
                                                View Details
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </CardContent>

                    </CardBox>
                </Grid>

                {/* Order Transactions */}
                <Grid item xs={12} md={4}>
                    <CardBox>
                        <Box sx={{ display: "flex", gap: 2 }}>
                            <QueryBuilderIcon />
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                Order Transactions
                            </Typography>
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography>Order ID</Typography>
                            <Link href="#" underline="hover" sx={{ fontWeight: 500 }}>
                                SG2736-0035<OpenInNewIcon />
                            </Link>
                        </Box>


                        <Stack spacing={3} mt={2}>
                            {/* First Transaction */}
                            <Box>
                                <Typography variant="body2" fontWeight="bold">
                                    MTX17557993187626840
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="error"
                                    sx={{ fontSize: "0.8rem" }}
                                >
                                    - ₹ 35.94 (Spend)
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    21 Aug, 2025
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Zone B | 100gms
                                </Typography>
                            </Box>

                            {/* Second Transaction */}
                            <Box>
                                <Typography variant="body2" fontWeight="bold">
                                    MTX17557993187408130
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="success.main"
                                    sx={{ fontSize: "0.8rem" }}
                                >
                                    ₹ 57.52 (Refund)
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    21 Aug, 2025
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Zone B | 100gms
                                </Typography>
                            </Box>

                            {/* Third Transaction */}
                            <Box>
                                <Typography variant="body2" fontWeight="bold">
                                    MTX17555969630654370
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="error"
                                    sx={{ fontSize: "0.8rem" }}
                                >
                                    - ₹ 57.52 (Spend)
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    19 Aug, 2025
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Zone B | 1000gms
                                </Typography>
                            </Box>
                        </Stack>
                    </CardBox>
                </Grid>
            </Grid>
        </Box>
    );
};

export default UserBillingDetailsB2B;
