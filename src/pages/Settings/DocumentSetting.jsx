import React, { useState } from 'react';
import {
    TextField, Button, Paper, Typography, Chip, Box, IconButton, Grid,
    Link, Popover, Card, CardContent, useMediaQuery, useTheme, Dialog,
    DialogContent,
} from '@mui/material';
import MenuIcon from "@mui/icons-material/Menu";
import { HelpCircle, Zap, CreditCard, Grid as GridIcon, Trash2, Search, } from 'lucide-react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import { useNavigate } from "react-router-dom";

// const navigate = useNavigate();


// ✅ MUI Icons
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import CalculateIcon from '@mui/icons-material/Calculate';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocationOnIcon from '@mui/icons-material/LocationOn';
// import { Formik, Form } from "formik";
import * as Yup from "yup";
import WalletRecharge from '../WalletNo/RechargeWallets';
import SpeechBubblePopupFreeCreditScore from "../WalletNo/FreeCredit"
import SpeechBubblePopupNeedHelp from "../WalletNo/NeedHelp"
import { Refresh, RefreshRounded, RefreshSharp } from '@mui/icons-material';
// import RechargeWallet from './RechargeWallet';

function CompanyDetails() {
    const navigate = useNavigate(); // ✅ FIX: put inside component

    const [anchorEl, setAnchorEl] = useState(null);
    const [rechargeWalletOpen, setrechargeWalletOpen] = useState(false);
    const handleMouseEnter = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMouseLeave = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    const [formData, setFormData] = useState({
        companyName: 'Yedeshwari Logistic Private Limited',
        companyEmail: 'deliyudaan@gmail.com',
        brandName: 'DeliyudaaN',
        website: 'https://yedeshwari.in/',
    });

    const [activeTab, setActiveTab] = useState('Company Details');

    const navItems = [
        { label: "Company Details", path: "/setting/company-details" },
        { label: "Domestic KYC", path: "/setting/kyc" },
        { label: "Pick Up Address", path: "/setting/pickup-address" },
        { label: "Labels", path: "/setting/labels" },
        { label: "Billing, Invoice, & GSTIN", path: "/setting/billing" },
        { label: "Password & Login Security", path: "/setting/security" }
    ];


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setErrors({
            ...errors,
            [e.target.name]: "" // clear error when typing
        });
    };

    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

    return (
        <ThemeProvider theme={theme}>
            <Box sx={{ bgcolor: 'grey.100', p: 2 }}>

                {/* Main Content It will be in another compant */}

                <Box sx={{ display: 'flex', gap: 2, flexDirection: { sm: 'row', md: "row" } }}>

                    {/* Left Sidebar */}
                    <Paper sx={{ width: 240, height: 300, p: 2, flexShrink: 0 }}>
                        <Typography variant="caption" sx={{ color: 'grey.500' }}>
                            Settings
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                            {navItems.map((item) => (
                                <Box
                                    key={item.label} // assuming each nav item has a label
                                    onClick={() => {
                                        setActiveTab(item.label);
                                        navigate(item.path);
                                    }}

                                    sx={{
                                        p: '8px', // padding 5px all sides
                                        fontSize: '15px', // font size 12px
                                        borderRadius: 1,
                                        cursor: 'pointer',
                                        transition: '0.2s',
                                        bgcolor: activeTab === item.label ? '#F0EEFD' : 'transparent', // Active background
                                        color: activeTab === item.label ? '#745BE7' : '#374151', // Active text color / default grey
                                        fontWeight: activeTab === item.label ? 500 : 400,
                                        '&:hover': {
                                            bgcolor: activeTab === item.label ? '#E8E6FB' : '#F5F5F5', // hover for active/inactive
                                        },
                                    }}
                                >
                                    {item.label}
                                </Box>
                            ))}
                        </Box>
                    </Paper>

                    {/* Company Details Form */}
                    <Paper sx={{ flexGrow: 1, p: 3, border: '1px solid', borderColor: 'grey.400', borderRadius: 2, boxShadow: 1 }}>
                        <Typography variant="caption" sx={{ color: 'grey.500', mb: 2, display: 'block' }}>
                            Settings &gt; Company Setup &gt; Company Details
                        </Typography>

                        <Typography variant="h5" sx={{ color: 'grey.800' }}>
                            Company Details
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'grey.500', mb: 3 }}>
                            View, edit and update the company related details
                        </Typography>

                        <Paper
                            sx={{
                                p: 2,
                                mb: 4,
                                bgcolor: 'grey.50',
                                border: '1px solid',
                                borderColor: 'grey.200',
                                boxShadow: 'none',
                            }}
                        >
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={2.4}>
                                    <Typography variant="body2" color="grey.500" fontWeight={400} sx={{ fontSize: "12px" }} >Company ID</Typography>
                                    <Typography variant="body1" fontWeight="medium">6193704</Typography>
                                </Grid>
                                <Grid item xs={12} sm={6} md={2.4}>
                                    <Typography variant="body2" color="grey.500" fontWeight={400} sx={{ fontSize: "12px" }}>Plan</Typography>
                                    <Typography variant="body1" fontWeight="medium">Enterprise Plan ++</Typography>
                                    <Typography variant="body2" sx={{ color: 'blue.500', cursor: 'pointer' }}>Change plan</Typography>
                                </Grid>
                                <Grid item xs={12} sm={6} md={2.4}>
                                    <Typography variant="body2" color="grey.500" fontWeight={400} sx={{ fontSize: "12px" }}>Plan Subscription Status</Typography>
                                    <Chip label="ACTIVE" size="small" sx={{ bgcolor: '#e9f5e9', color: '#38a169', fontWeight: 'bold' }} />
                                </Grid>
                                <Grid item xs={12} sm={6} md={2.4}>
                                    <Typography variant="body2" color="grey.500" fontWeight={400} sx={{ fontSize: "12px" }}>Plan Subscription Duration</Typography>
                                    <Typography variant="body1" fontWeight="medium">Quarterly</Typography>
                                </Grid>
                                <Grid item xs={12} sm={6} md={2.4}>
                                    <Typography variant="body2" color="grey.500" fontWeight={400} sx={{ fontSize: "12px" }}>Renewal Date</Typography>
                                    <Typography variant="body1" fontWeight="medium">
                                        25 Jul 2025 <Box component="span" sx={{ color: 'red.500' }}> (-18 days overdue)</Box>
                                    </Typography>
                                </Grid>
                            </Grid>
                        </Paper>


                        <Grid container spacing={3}>
                            {/* Left section - 75% */}
                            <Grid item xs={12} sm={9}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" color="black" fontWeight={500}>
                                            Registered Company Name
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            name="companyName"
                                            placeholder="Enter company name"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            size="small"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" color="black" fontWeight={500}>
                                            Company Email ID
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            name="companyEmail"
                                            placeholder="Enter company email"
                                            value={formData.companyEmail}
                                            onChange={handleChange}
                                            size="small"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" color="black" fontWeight={500}>
                                            Brand Name{" "}
                                            <HelpCircle size={12} style={{ marginLeft: 4, color: "#9ca3af" }} />
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            name="brandName"
                                            placeholder="Enter company brand name"
                                            value={formData.brandName}
                                            onChange={handleChange}
                                            size="small"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" color="black" fontWeight={500}>
                                            Website{" "}
                                            <HelpCircle size={12} style={{ marginLeft: 4, color: "#9ca3af" }} />
                                        </Typography>
                                        <TextField
                                            fullWidth
                                            name="website"
                                            placeholder="Enter company website"
                                            value={formData.website}
                                            onChange={handleChange}
                                            size="small"
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            {/* Right section - 25% */}
                            <Grid item xs={12} sm={3}>
                                <Typography variant="body2" color="black" fontWeight={500}>
                                    Company Logo (Optional)
                                </Typography>
                                <Box
                                    sx={{
                                        position: "relative",
                                        width: "100%",
                                        height: 64,
                                        border: "1px solid",
                                        borderColor: "grey.300",
                                        borderRadius: 1,
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        bgcolor: "grey.50",
                                    }}
                                    onClick={() => document.getElementById("company-logo-input").click()}
                                >
                                    {formData.logo ? (
                                        <img
                                            src={formData.logo}
                                            alt="Logo Preview"
                                            style={{
                                                maxWidth: "100%",
                                                maxHeight: "100%",
                                                objectFit: "contain",
                                            }}
                                        />
                                    ) : (
                                        <Typography variant="caption" color="grey.500">
                                            Click to upload logo
                                        </Typography>
                                    )}

                                    <input
                                        id="company-logo-input"
                                        type="file"
                                        accept="image/*"
                                        style={{ display: "none" }}
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const imageUrl = URL.createObjectURL(file);
                                                setFormData({ ...formData, logo: imageUrl });
                                            }
                                        }}
                                    />

                                    {formData.logo && (
                                        <IconButton
                                            size="small"
                                            sx={{
                                                position: "absolute",
                                                top: 4,
                                                right: 4,
                                                bgcolor: "white",
                                                border: "1px solid",
                                                borderColor: "grey.300",
                                                "&:hover": { bgcolor: "grey.100" },
                                            }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setFormData({ ...formData, logo: null });
                                            }}
                                        >
                                            <Trash2 size={12} style={{ color: "#6b7280" }} />
                                        </IconButton>
                                    )}
                                </Box>
                            </Grid>
                        </Grid>



                        <Box sx={{ mt: 4 }}>
                            <Button variant="contained" color="primary" sx={{ px: 4, py: 1.5 }}>
                                Save
                            </Button>
                        </Box>


                        <Box
                            sx={{
                                position: 'fixed',
                                bottom: 16,
                                right: 16,
                                bgcolor: 'purple.500',
                                borderRadius: '50%',
                                p: 1.5,
                                boxShadow: 3,
                                cursor: 'pointer',
                                '&:hover': { bgcolor: 'purple.600' },
                            }}
                        >
                            <Search size={24} style={{ color: 'white' }} />
                        </Box>
                    </Paper>
                </Box>
            </Box>
        </ThemeProvider>
    );
}

export default CompanyDetails;

