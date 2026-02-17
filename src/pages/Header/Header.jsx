import React, { useState } from 'react';
import {
    TextField, Button, Paper, Typography, Chip, Box, IconButton, Grid,
    Link, Popover, Card, CardContent, useMediaQuery, useTheme, Dialog,
    DialogContent,
} from '@mui/material';
import MenuIcon from "@mui/icons-material/Menu";
import { HelpCircle,  CreditCard, Grid as GridIcon} from 'lucide-react';
import {  ThemeProvider } from '@mui/material/styles';
// ✅ MUI Icons
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import CalculateIcon from '@mui/icons-material/Calculate';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocationOnIcon from '@mui/icons-material/LocationOn';


import RechargeWallet from '../WalletNo/RechargeWallets';


function DocumentKYC() {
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
            </Box>
        </ThemeProvider>
    );
}

export default DocumentKYC;
