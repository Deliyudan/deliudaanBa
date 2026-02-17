import React, { useState } from 'react';
import {
    Box, Tab, Tabs, Typography, Paper,
    TableContainer, Table, TableHead, TableBody, TableRow,
    TableCell, TextField, InputAdornment, Button, IconButton,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// Main component for the Payment Dispute application
export default function PaymentDisputeTableB2B() {
    // State to manage the active tab (0 for 'Open Exceptions', 1 for 'Closed Exceptions')
    const [tabValue, setTabValue] = useState(0);

    // Define the headers for the 'Open Exceptions' table
    const openHeaders = [
        'AWB AND ORDER ID',
        'TYPE',
        'LAST UPDATE',
        'STATUS',
        'DEADLINE',
    ];

    // Define the headers for the 'Closed Exceptions' table
    const closedHeaders = [
        'AWB AND ORDER ID',
        'TYPE',
        'RESOLUTION DATE',
        'FINAL STATUS',
    ];

    // Handler for tab changes
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    // Helper function to render a single tab panel content (for future use with real data)
    const TabPanel = ({ children, value, index }) => (
        <div hidden={value !== index} style={{ width: '100%' }}>
            {value === index && (
                <Box sx={{ p: 0 }}>
                    {children}
                </Box>
            )}
        </div>
    );

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100vh',
                fontFamily: 'Inter, sans-serif',
                p: 2,
                backgroundColor: '#f8f9fa',
            }}
        >
            {/* Header section with title and "Learn More" link */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    Payment Dispute
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#3f51b5' }}>
                    Learn More - Payment Dispute
                </Typography>
            </Box>

            {/* Tabs for switching between Open and Closed Exceptions */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                <Tabs value={tabValue} onChange={handleTabChange} aria-label="dispute tabs">
                    <Tab
                        label="Open Exceptions"
                        sx={{
                            textTransform: 'none',
                            fontWeight: tabValue === 0 ? 'bold' : 'normal',
                            color: tabValue === 0 ? '#3f51b5' : 'inherit',
                        }}
                    />
                    <Tab
                        label="Closed Exceptions"
                        sx={{
                            textTransform: 'none',
                            fontWeight: tabValue === 1 ? 'bold' : 'normal',
                            color: tabValue === 1 ? '#3f51b5' : 'inherit',
                        }}
                    />
                </Tabs>
            </Box>

            {/* Search bar and main content area */}
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <TextField
                    id="search-awb"
                    placeholder="Search by AWB number"
                    variant="outlined"
                    size="small"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ mb: 2, width: { xs: '100%', sm: '40%' } }}
                />

                {/* Main table container */}
                <Paper
                    elevation={1}
                    sx={{
                        flexGrow: 1,
                        overflow: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <TableContainer>
                        <Table stickyHeader aria-label="payment disputes table">
                            {/* Table head that dynamically changes based on the selected tab */}
                            <TableHead>
                                <TableRow>
                                    {tabValue === 0
                                        ? // Render headers for 'Open Exceptions'
                                        openHeaders.map((header) => (
                                            <TableCell key={header} sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                                                {header}
                                            </TableCell>
                                        ))
                                        : // Render headers for 'Closed Exceptions'
                                        closedHeaders.map((header) => (
                                            <TableCell key={header} sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                                                {header}
                                            </TableCell>
                                        ))}
                                </TableRow>
                            </TableHead>
                            {/* Table body with a "No Records Found" message */}
                            <TableBody>
                                <TableRow>
                                    <TableCell
                                        colSpan={tabValue === 0 ? openHeaders.length : closedHeaders.length}
                                        sx={{ textAlign: 'center', py: 10 }}
                                    >
                                        <Typography variant="body1" color="text.secondary">
                                            No Records Found
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Box>

            {/* Footer with pagination button */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    mt: 2,
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    backgroundColor: '#f8f9fa',
                }}
            >
                <Typography variant="body2" sx={{ mr: 2 }}>
                    Showing 1 - 0 of 0
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                    Show
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold', mr: 1 }}>
                    100
                </Typography>
                <Typography variant="body2" sx={{ mr: 2 }}>
                    per page
                </Typography>
                <Typography variant="body2" sx={{ mr: 2 }}>
                    Go to Page
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton size="small">
                        <ArrowBackIosIcon fontSize="small" />
                    </IconButton>
                    <Typography variant="body2" sx={{ mx: 1 }}>
                        x
                    </Typography>
                    <IconButton size="small">
                        <ArrowForwardIosIcon fontSize="small" />
                    </IconButton>
                </Box>


            </Box>
        </Box>
    );
}
