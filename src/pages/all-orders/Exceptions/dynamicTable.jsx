import React, { useState, useEffect } from 'react';
import {
    Box, Tab, Tabs,
    Typography, Paper, TableContainer, Table, TableHead, TableBody, TableRow, TableCell,
    TextField, InputAdornment, Button, IconButton,
} from '@mui/material';
import { useNavigate } from "react-router-dom";
import BulkActionsDialog from './CreateBulkActions';
import SearchIcon from '@mui/icons-material/Search';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useLocation } from "react-router-dom";

export default function DynamicTable() {
    // inside DynamicTable
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const [open, setOpen] = useState(false);

    const location = useLocation();
    const data = location.state || {};

    const {
        status,
        awb,
        type,
        learnMore,
        button1,
        button2,
        openHeaders = [],
        closedHeaders = [],
        openData = [],
        closedData = []
    } = data;
    const currentHeaders = tabValue === 0 ? openHeaders : closedHeaders;
    const currentRows = tabValue === 0 ? openData : closedData;
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const handleClickOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    // useEffect(() => {
    //     if (status) {
    //         navigate(`/shipment/${type}/${awb}`, {
    //             state: { status, awb: awb }
    //         });
    //     }
    // }, [status, navigate, status]);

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
            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: "space-between" }}>
                <Box sx={{ display: "flex", cursor: "pointer" }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        {status}
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 2, color: '#3f51b5' }}>
                        Learn More {learnMore}
                    </Typography>
                </Box>
                <Box>
                    {button1 && <Button>{button1}</Button>}
                    {button2 && (
                        <>
                            <Button onClick={handleClickOpen}>{button2}</Button>
                            <BulkActionsDialog open={open} handleClose={handleClose} />
                        </>
                    )}
                </Box>
            </Box>

            {/* Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                <Tabs value={tabValue} onChange={handleTabChange} aria-label="exceptions tabs">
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

            {/* Search */}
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

                {/* Table */}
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
                        <Table stickyHeader aria-label="exceptions table">
                            <TableHead>
                                <TableRow>
                                    {currentHeaders.map((header) => (
                                        <TableCell key={header} sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                                            {header}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row, index) => (
                                        <TableRow key={index}>
                                            {currentHeaders.map((header) => {
                                                const key = header.toLowerCase().replace(/\s+/g, '');

                                                // Special case for AWB so it’s clickable
                                                if (header === "AWB AND ORDER ID") {
                                                    return (
                                                        <TableCell key={header}>
                                                            <Button
                                                                variant="text"
                                                                sx={{ color: "#1976d2", textTransform: "none" }}
                                                                onClick={() =>
                                                                    navigate(`/shipment/${row.type}/${row.awb}`, {
                                                                        state: {
                                                                            awb: row.awb,
                                                                            orderId: row.orderId,
                                                                            status: row.status,
                                                                            type: row.type,
                                                                            deadline: row.deadline,
                                                                            address: row.address,
                                                                        },
                                                                    })
                                                                }
                                                            >
                                                                {row.awb}
                                                            </Button>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {row.orderId}
                                                            </Typography>
                                                        </TableCell>
                                                    );
                                                }

                                                // Default rendering for other cells
                                                return (
                                                    <TableCell key={header}>
                                                        {row[key] || "-"}
                                                    </TableCell>
                                                );
                                            })}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={currentHeaders.length} sx={{ textAlign: "center", py: 10 }}>
                                            <Typography variant="body1" color="text.secondary">
                                                No Records Found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Box>

            {/* Footer */}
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
                    Showing {currentRows.length > 0 ? `1 - ${currentRows.length}` : "0"} of {currentRows.length}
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
                        1
                    </Typography>
                    <IconButton size="small">
                        <ArrowForwardIosIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );
}
