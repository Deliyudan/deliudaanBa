import React, { useState } from "react";
import {
    Box, Typography, Button, Tabs, Tab, Paper, TextField,
    InputAdornment, MenuItem, Select, FormControl, Table, TableBody,
    TableCell, TableHead, TableRow, TableContainer, Chip, Pagination, Grid,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import { useNavigate } from "react-router-dom";  // ✅ import
import { format } from "date-fns";
import CalendarDate from "../../../../components/Calendar/CalendarDate"; // adjust path if needed [attached_file:1]
import UserWalletRecharge from "./UserRecharges";
import WalletTransfer from "./WalletTransfer"; //
const UserTransaction = ({ tab, setTab }) => {
    // const [tab, setTab] = useState(0);
    const [openTransfer, setOpenTransfer] = useState(false);
    const handleOpenTransfer = () => setOpenTransfer(true);
    const handleCloseTransfer = () => setOpenTransfer(false);
    const navigate = useNavigate(); // ✅ hook for navigation
    const [openCalendar, setOpenCalendar] = useState(false); // dialog state [attached_file:1]
    const [dateRange, setDateRange] = useState([null, null]); // [startDate, endDate] [attached_file:1]

    // helper to show text in field
    const formattedRange =
        dateRange[0] && dateRange[1]
            ? `${format(dateRange[0], "d LLL yyyy")} to ${format(dateRange[1], "d LLL yyyy")}`
            : "Select date range"; // placeholder [attached_file:1]
    const handleTabChange = (event, newValue) => {
        setTab(newValue);
    };

    // Dummy Transactions Data
    const transactions = [
        {
            id: "MTX17557129232143030",
            date: "20 Aug, 2025 11:32 pm",
            account: "akshayb2b6ce",
            orderId: "SG2736-0025",
            awb: "39173710003334",
            weightZone: "20 gm A",
            desc: "Shipment Delivered",
            price: "₹ 46.72",
            credit: "+₹46.72",
            debit: "-",
        },
        {
            id: "MTX17557078016909180",
            date: "20 Aug, 2025 10:06 pm",
            account: "akshayb2b7ce",
            orderId: "SG2736-0046",
            awb: "39173710003592",
            weightZone: "20 gm A",
            desc: "Shipment Manifested",
            price: "₹ 46.72",
            credit: "-",
            debit: "-₹46.72",
        },
    ];
    // ✅ Navigation
    const handleTransactionClick = (transactionId, awb) => {
        navigate(`/b2b/setting/wallet/billing/${transactionId}/${awb}`);
    };

    // Popup handling
    const [selectedService, setSelectedService] = useState(null);
    const [open, setOpen] = useState(false);

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedService(null);
    };

    return (
        <Box p={3}>

            {/* Dialog Popup */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle
                    sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                    {selectedService}
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    {selectedService === "Wallet Recharge" && <UserWalletRecharge />}
                    {/* {selectedService === "Rate Calculator" && <RateCalculator />} */}
                </DialogContent>
            </Dialog>

            {/* Header */}
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Wallet
            </Typography>

            <Grid container spacing={2} alignItems="center" justifyContent="space-between" mb={3}>
                {/* Balance Cards */}
                <Grid item xs={12} md={8}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={4}>
                            <Paper sx={{ p: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Current Balance
                                </Typography>
                                <Typography variant="h6" color="green">
                                    ₹ 46.72
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Paper sx={{ p: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Total Credit
                                </Typography>
                                <Typography variant="h6">₹ 46.72</Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Paper sx={{ p: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Total Debit
                                </Typography>
                                <Typography variant="h6">₹ 46.72</Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Grid>

                {/* Buttons */}
                <Grid item xs={12} md={4} >
                    <Box container spacing={2} display={"flex"} gap={2}>
                        <Grid item>
                            <Button
                                variant="outlined"
                                startIcon={<FileDownloadOutlinedIcon />}
                                sx={{ borderRadius: 2, whiteSpace: "nowrap", }}
                            >
                                Download Ledger
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="contained"
                                sx={{ borderRadius: 2, textTransform: "none" }}
                                onClick={handleOpenTransfer}
                            >
                                Wallet Transfer
                            </Button>
                        </Grid>
                        <Dialog open={openTransfer} onClose={handleCloseTransfer} fullWidth maxWidth="md">
                            <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                Wallet Transfer
                                <IconButton onClick={handleCloseTransfer}>
                                    <CloseIcon />
                                </IconButton>
                            </DialogTitle>
                            <DialogContent dividers>
                                <WalletTransfer />
                            </DialogContent>
                        </Dialog>
                    </Box>
                </Grid>
            </Grid>
            {/* <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
                    <Tab label="Transactions" />
                    <Tab label="Recharges" />
                </Tabs> */}
            {/* Filters */}
            <Box
                display="flex"
                gap={2}
                flexWrap="wrap"
                alignItems="center"
                mb={2}
            >
                <TextField
                    placeholder="Search by AWB number"
                    size="small"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" />
                            </InputAdornment>
                        ),
                    }}
                />
                <TextField
                    label="Date Range"
                    size="small"
                    value={formattedRange}
                    onClick={() => setOpenCalendar(true)}
                    InputProps={{ readOnly: true }}
                />

                <CalendarDate
                    open={openCalendar}
                    onClose={() => setOpenCalendar(false)}
                    value={dateRange}
                    onChange={(val) => setDateRange(val)} // val is [start, end]
                    title="Select Date Range"
                />
                <FormControl size="small">
                    <Select displayEmpty defaultValue="">
                        <MenuItem value="">Transaction Type</MenuItem>
                        <MenuItem value="credit">Credit</MenuItem>
                        <MenuItem value="debit">Debit</MenuItem>
                    </Select>
                </FormControl>
                <FormControl size="small">
                    <Select displayEmpty defaultValue="">
                        <MenuItem value="">Account Name</MenuItem>
                        <MenuItem value="deliyudaan">DELIYUDAAN Franchise</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* Transactions Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>TRANSACTION DETAILS</TableCell>
                            <TableCell>USER ID</TableCell>
                            <TableCell>ORDER ID</TableCell>
                            <TableCell>AWB / LRN</TableCell>
                            <TableCell>WEIGHT & ZONE</TableCell>
                            <TableCell>DESCRIPTION</TableCell>
                            <TableCell>ORDER PRICE</TableCell>
                            <TableCell>CREDIT PROFIT</TableCell>
                            <TableCell>DEBIT PROFIT</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {transactions.map((t, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <Typography
                                        color="primary"
                                        sx={{ cursor: "pointer", fontWeight: "bold" }}
                                        onClick={() => handleTransactionClick(t.id, t.awb)} // ✅ navigate
                                    >
                                        {t.id}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {t.date}
                                    </Typography>
                                </TableCell>
                                <TableCell>{t.account}</TableCell>
                                <TableCell>{t.orderId}</TableCell>
                                <TableCell>
                                    <Typography color="primary">{t.awb}</Typography>
                                </TableCell>
                                <TableCell>{t.weightZone}</TableCell>
                                <TableCell>{t.desc}</TableCell>
                                <TableCell>{t.price}</TableCell>
                                <TableCell sx={{ color: "green" }}>{t.credit}</TableCell>
                                <TableCell sx={{ color: "red" }}>{t.debit}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                <Typography variant="body2">
                    Showing 1 - 25 of 96
                </Typography>
                <Pagination count={4} shape="rounded" />
            </Box>
        </Box>
    );
};

export default UserTransaction;
