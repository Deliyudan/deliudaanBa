import React, { useState } from 'react';
import {
  TextField, Button, Paper, Typography, Chip, Box, IconButton, Grid,
  Link, Popover, Card, CardContent, useMediaQuery, useTheme, Dialog,
  DialogContent,
} from '@mui/material';
import MenuIcon from "@mui/icons-material/Menu";
import { HelpCircle, Zap, CreditCard, Grid as GridIcon, Trash2, Search, } from 'lucide-react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
// ✅ MUI Icons
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import CalculateIcon from '@mui/icons-material/Calculate';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Formik, Form } from "formik";
import * as Yup from "yup";
import RechargeWallet from './RechargeWallet';

const CompanySchema = Yup.object().shape({
  companyName: Yup.string()
    .required("Company name is required"),
  companyEmail: Yup.string()
    .email("Enter a valid email")
    .required("Company email is required"),
  brandName: Yup.string(),
  website: Yup.string().url("Enter a valid URL").nullable(),
});


const theme = createTheme({
  palette: {
    primary: {
      main: '#6b21a8',
    },
    secondary: {
      main: '#4b5563',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    body1: {
      fontSize: '0.875rem',
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '0.5rem',
            backgroundColor: '#f9fafb',
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#6b21a8',
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '0.5rem',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '0.75rem',
        },
      },
    },
  },
});

function KycDocument() {
  const [hover, setHover] = React.useState(false);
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

  const navItems = [{
    label: "Company Details",
    path: "/"
  },
  {
    label: "Domestic KYC",
    path: "/"
  }
    ,
  {
    label: "Pick Up Address",
    path: "/"
  }
    ,
  {
    label: "Labels",
    path: "/"
  }
    ,
  {
    label: "Billing, Invoice, & GSTIN",
    path: "/"
  }
    ,
  {
    label: "Password & Login Security",
    path: "/"
  }
  ]

  const handleChange = (e) => {
    // const { name, value } = e.target;
    // setFormData((prevData) => ({
    //   ...prevData,
    //   [name]: value,
    // }));

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrors({
      ...errors,
      [e.target.name]: "" // clear error when typing
    });
  };

  const ActionCard = ({ icon, label, onClick }) => (
    <Card
      sx={{
        textAlign: 'center',
        cursor: 'pointer',
        p: 1,
        '&:hover': { backgroundColor: '#f5f5f5' }
      }}
      onClick={onClick}
    >
      <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {icon}
        <Typography variant="body2" sx={{ mt: 1 }}>
          {label}
        </Typography>
      </CardContent>
    </Card>
  );

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // preview
      setFormData({ ...formData, logo: imageUrl });
    }
  };
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', p: 2 }}>

        <Paper
          sx={{
            p: 2,
            borderRadius: 2,
            boxShadow: 1,
            mb: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left Section: Logo + Menu */}
          <Box sx={{
            display: { xs: "flex", sm: "none", md: "none" },
            alignItems: "center", gap: 2
          }}>

            <IconButton size="small">
              <MenuIcon sx={{ fontSize: 24 }} />
            </IconButton>

            <Box
              component="img"
              src="/company-logo.png" // change this to your actual logo path
              alt="Company Logo"
              sx={{ height: 30 }}
            />

          </Box>

          {/* Left Side Links */}


          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            {isDesktop && (
              <>
                <Link
                  href="/free-credit-score"
                  underline="none"
                  sx={{
                    color: "#6964E1",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <CreditCard size={16} style={{ marginRight: 4 }} /> Free Credit Score
                </Link>

                <Link
                  href="/help"
                  underline="none"
                  sx={{
                    color: "#6964E1",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <HelpCircle size={16} style={{ marginRight: 4 }} /> Need Help?
                </Link>

                <Typography
                  variant="body2"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "#6964E1",
                    cursor: "pointer",
                  }}
                  onMouseEnter={handleMouseEnter}
                >
                  <Zap size={16} style={{ marginRight: 4 }} /> Quick Actions
                </Typography>

                {/* Popover only on desktop */}
                <Popover
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleMouseLeave}
                  PaperProps={{
                    sx: {
                      position: "fixed",
                      p: 2,
                      backgroundColor: "white",
                      borderRadius: 2,
                      boxShadow: 3,
                      width: "50%",
                      mx: "auto",
                    },
                  }}
                  sx={{
                    mt: 1,
                  }}
                  anchorOrigin={{ vertical: "top", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                  disableRestoreFocus
                >
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(5, 1fr)",
                      gap: 1,
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <ActionCard
                      icon={
                        <LocalShippingIcon
                          sx={{ fontSize: 40, color: "#6964E1" }}
                        />
                      }
                      label="Add an Order"
                      onClick={() => alert("Add Order Clicked")}
                    />
                    <ActionCard
                      icon={
                        <DirectionsBikeIcon
                          sx={{ fontSize: 40, color: "#6964E1" }}
                        />
                      }
                      label="Create a Hyperlocal Shipment"
                      onClick={() => alert("Hyperlocal Shipment Clicked")}
                    />
                    <ActionCard
                      icon={
                        <CalculateIcon
                          sx={{ fontSize: 40, color: "#6964E1" }}
                        />
                      }
                      label="Rate Calculator"
                      onClick={() => alert("Rate Calculator Clicked")}
                    />
                    <ActionCard
                      icon={
                        <ConfirmationNumberIcon
                          sx={{ fontSize: 40, color: "#6964E1" }}
                        />
                      }
                      label="Create a Ticket"
                      onClick={() => alert("Create Ticket Clicked")}
                    />
                    <ActionCard
                      icon={
                        <LocationOnIcon
                          sx={{ fontSize: 40, color: "#6964E1" }}
                        />
                      }
                      label="Track Shipments"
                      onClick={() => alert("Track Shipments Clicked")}
                    />
                  </Box>
                </Popover>
              </>
            )}
          </Box>

          {/* Right Side Wallet and Buttons */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", color: "grey.800" }}>
              ₹55.05
            </Typography>
            <Link
              onClick={() => setrechargeWalletOpen(true)}
              startIcon={<CreditCard size={16} />}
              sx={{
                display: { xs: "none", sm: "flex" },
                borderRadius: 2,
                fontWeight: "bold",
                fontSize: "15px",
                textDecoration: "none",
                color: "#6049CD",
                // display: "flex",
                alignItems: "center",
                gap: "4px",
                cursor: "pointer",
              }}
            >
              Recharge Wallet
            </Link>

            <Button
              variant="outlined"
              color="inherit"
              endIcon={<GridIcon size={16} />}
              sx={{
                display: { xs: "none", sm: "flex" },
                borderRadius: 2,
                bgcolor: "grey.200",
                "&:hover": { bgcolor: "grey.300" },
                width: 160,
                justifyContent: "space-between",
              }}
            >
              ALL PRODUCTS
            </Button>
          </Box>


          {/* Popup for Recharge Wallet */}
          <Dialog
            open={rechargeWalletOpen}
            onClose={() => setrechargeWalletOpen(false)}
            maxWidth="sm"
            fullWidth
          >
            <DialogContent sx={{ p: 0 }}>
              <RechargeWallet />
            </DialogContent>
          </Dialog>
        </Paper>

        {/* Main Content */}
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
                    navigate(item.path); // navigate to the path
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

export default KycDocument;
