import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button, Popover
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useNavigate } from "react-router-dom";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { StaticDateRangePicker } from '@mui/x-date-pickers-pro/StaticDateRangePicker';
import dayjs from 'dayjs';
const invoicesData = [
    {
        id: "EPG25183750",
        date: "31 Jul, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Domestic",
        amount: "₹2,837.17",
    },
    {
        id: "EPH25204087",
        date: "15 Aug, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Domestic",
        amount: "₹1,888.74",
    },
    {
        id: "EPVASRG2527532",
        date: "31 Jul, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Communication VAS",
        amount: "₹2.94",
    },
    {
        id: "EPVASG25113742",
        date: "31 Jul, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Communication VAS",
        amount: "₹38.35",
    },
    {
        id: "EPVASRH2529754",
        date: "15 Aug, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Communication VAS",
        amount: "₹2.94",
    },
    {
        id: "EPVASH25117905",
        date: "15 Aug, 2025",
        gst: "27DZRPM8098F1ZG",
        type: "Communication VAS",
        amount: "₹48.38",
    },
];

export default function InvoiceList() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(0);

    const handleTabChange = (event, newValue) => {
        setTab(newValue);
    };

    // date range select
    const [anchorEl, setAnchorEl] = useState(null);
    const [dateRange, setDateRange] = useState([dayjs('2025-07-25'), dayjs('2025-08-24')]);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleDateChange = (newDateRange) => {
        setDateRange(newDateRange);
    };

    const handleDone = () => {
        handleClose();
        console.log("Selected Date Range:", dateRange);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'date-range-popover' : undefined;

    // Format the date for display on the button
    const formattedDateRange = dateRange[0] && dateRange[1]
        ? `${dateRange[0].format('DD MMM YYYY')} to ${dateRange[1].format('DD MMM YYYY')}`
        : 'Select Date Range';

    // A list of predefined shortcuts
    const shortcuts = [
        {
            label: 'Yesterday',
            getValue: () => [dayjs().subtract(1, 'day'), dayjs().subtract(1, 'day')],
        },
        {
            label: 'Last 7 Days',
            getValue: () => [dayjs().subtract(6, 'day'), dayjs()],
        },
        {
            label: 'Last 30 Days',
            getValue: () => [dayjs().subtract(29, 'day'), dayjs()],
        },
        {
            label: 'This Month',
            getValue: () => [dayjs().startOf('month'), dayjs().endOf('month')],
        },
    ];

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box p={3} sx={{ background: "#fff", minHeight: "100vh" }}>
                <Typography variant="h6" mb={2}>
                    Invoices
                    <Button
                        variant="outlined"
                        size="small"
                        sx={{ ml: 2, textTransform: "none" }}
                    >
                        Learn More
                    </Button>
                </Typography>

                {/* Tabs */}
                <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
                    <Tab label="Invoice List" />
                    <Tab label="Credit Notes" />
                    <Tab label="Debit Notes" />
                </Tabs>

                {/* Search + Date Range */}
                <Box display="flex" gap={2} mb={2}>
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Search by invoice ID"
                    />
                    <Button variant="contained" size="small"
                        aria-describedby={id}
                        onClick={handleClick}

                    >
                        Date Range : 25 Jul 2025 to 24 Aug 2025
                    </Button>

                    <Popover
                        id={id}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        sx={{
                            '& .MuiPopover-paper': {
                                borderRadius: 2,
                                boxShadow: 3,
                                p: 2
                            }
                        }}
                    >
                        <Box display="flex" flexDirection="column">
                            <StaticDateRangePicker
                                value={dateRange}
                                onChange={handleDateChange}
                                calendars={2}
                                displayStaticWrapperAs="desktop"
                                // The shortcuts prop allows you to add the quick selection options shown in the image.
                                // This is a feature of the Pro version.
                                shortcuts={[
                                    {
                                        label: 'This Month',
                                        getValue: () => [dayjs().startOf('month'), dayjs().endOf('month')],
                                    },
                                    {
                                        label: 'Last Month',
                                        getValue: () => [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')],
                                    },
                                    {
                                        label: 'Last 90 Days',
                                        getValue: () => [dayjs().subtract(90, 'day'), dayjs()],
                                    },
                                    // Add more quick ranges as needed
                                ]}
                                slotProps={{
                                    shortcuts: {
                                        sx: { mr: 2 }
                                    }
                                }}
                            />
                            <Box display="flex" justifyContent="flex-end" gap={1} mt={2}>
                                <Button onClick={handleClose}>Clear</Button>
                                <Button variant="contained" onClick={handleDone}>Done</Button>
                            </Box>
                        </Box>
                    </Popover>
                </Box>

                {/* Invoice Table */}
                <Paper sx={{ boxShadow: "none", border: "1px solid #eee" }}>
                    <TableContainer>
                        <Table>
                            <TableHead sx={{ background: "#f9f9f9" }}>
                                <TableRow>
                                    <TableCell>INVOICE ID</TableCell>
                                    <TableCell>INVOICE DATE</TableCell>
                                    <TableCell>GST NUMBER</TableCell>
                                    <TableCell>SERVICE TYPE</TableCell>
                                    <TableCell>INVOICE AMOUNT</TableCell>
                                    <TableCell></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {invoicesData.map((invoice) => (
                                    <TableRow key={invoice.id}>
                                        <TableCell>
                                            <Button
                                                variant="text"
                                                sx={{ textTransform: "none", p: 0 }}
                                                onClick={() => navigate(`/finances/invoices/${invoice.id}`)}
                                            >
                                                {invoice.id}
                                            </Button>
                                        </TableCell>
                                        <TableCell>{invoice.date}</TableCell>
                                        <TableCell>{invoice.gst}</TableCell>
                                        <TableCell>
                                            {invoice.type === "Domestic" ? (
                                                <LocalShippingIcon sx={{ mr: 0.5, fontSize: 18, color: "green" }} />
                                            ) : invoice.type === "Communication VAS" ? (
                                                <AutoFixHighIcon sx={{ mr: 0.5, fontSize: 18, color: "blue" }} />
                                            ) : null}
                                            {invoice.type}
                                        </TableCell>
                                        <TableCell>{invoice.amount}</TableCell>
                                        <TableCell>
                                            <Button
                                                startIcon={<DownloadIcon />}
                                                sx={{ textTransform: "none" }}
                                            >
                                                Download Invoice
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>

                {/* Pagination */}
                <Box display="flex" justifyContent="space-between" mt={2} alignItems="center">
                    <Typography>Showing 1 - 6 of 6</Typography>
                    <Box display="flex" gap={1} alignItems="center">
                        <Typography>Show</Typography>
                        <Button variant="outlined" size="small">50</Button>
                        <Typography>per page</Typography>
                        <Button variant="outlined" size="small">{'<'}</Button>
                        <Typography>1</Typography>
                        <Button variant="outlined" size="small">{'>'}</Button>
                        <Typography>Go to Page</Typography>
                    </Box>
                </Box>

  
            </Box>

        </LocalizationProvider>

    );
}
