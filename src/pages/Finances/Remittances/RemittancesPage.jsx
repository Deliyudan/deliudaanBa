import React from 'react';
import {
    Box, Button, Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography, TableSortLabel, Pagination, Chip,
} from '@mui/material';
import { HelpOutline as HelpOutlineIcon, Search as SearchIcon } from '@mui/icons-material';
import { useNavigate, Link } from "react-router-dom";

const initialRemittances = [
    {
        remittanceNumber: 'R4275142025081200004',
        date: '12 Aug, 2025',
        bankTransactionId: 'AXISP00701202379',
        state: 'Completed',
        totalRemittance: '₹ 3,600.00',
    },
    {
        remittanceNumber: 'R4275142025080900001',
        date: '9 Aug, 2025',
        bankTransactionId: 'AXISP00700852974',
        state: 'Completed',
        totalRemittance: '₹ 5,000.00',
    },
    {
        remittanceNumber: 'R4275142025080400008',
        date: '4 Aug, 2025',
        bankTransactionId: 'AXISP00697981994',
        state: 'Completed',
        totalRemittance: '₹ 5,000.00',
    },
    {
        remittanceNumber: 'R4275142025062800000',
        date: '28 Jun, 2025',
        bankTransactionId: 'AXISP00684143361',
        state: 'Completed',
        totalRemittance: '₹ 480.00',
    },
    {
        remittanceNumber: 'R42751420250626000010',
        date: '26 Jun, 2025',
        bankTransactionId: 'AXISP00682629497',
        state: 'Completed',
        totalRemittance: '₹ 5,400.00',
    },
    {
        remittanceNumber: 'R4275142025062500009',
        date: '25 Jun, 2025',
        bankTransactionId: 'AXISP00682308309',
        state: 'Completed',
        totalRemittance: '₹ 5,240.00',
    },
    {
        remittanceNumber: 'R4275142025061600000',
        date: '16 Jun, 2025',
        bankTransactionId: 'AXISP00679444461',
        state: 'Completed',
        totalRemittance: '₹ 400.00',
    },
    {
        remittanceNumber: 'R4275142025061100007',
        date: '11 Jun, 2025',
        bankTransactionId: 'AXISP00677698062',
        state: 'Completed',
        totalRemittance: '₹ 6,300.00',
    },
    {
        remittanceNumber: 'R4275142025061000006',
        date: '10 Jun, 2025',
        bankTransactionId: 'AXISP00677070180',
        state: 'Completed',
        totalRemittance: '₹ 460.00',
    },
    {
        remittanceNumber: 'R4275142025060400000',
        date: '4 Jun, 2025',
        bankTransactionId: 'AXISP006744621924',
        state: 'Completed',
        totalRemittance: '₹ 770.00',
    },
];

const RemittanceTable = () => {
    const navigate = useNavigate();

    // In a real application, this data would likely be managed with React state
    // and fetched from an API using useEffect.
    const data = initialRemittances;

    const handleRemittanceClick = (remittanceId) => {
        navigate(`/finances/remittances/${remittanceId}`);
    };

    return (
        <Box sx={{ p: 4, backgroundColor: '#f5f5f5', position: 'relative' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        Remittances
                    </Typography>
                    <Link to="/help" style={{ textDecoration: 'none' }}>
                        <Typography variant="body2" sx={{ ml: 2, color: '#3f51b5' }}>
                            Learn More
                        </Typography>
                    </Link>
                </Box>
            </Box>
            <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', gap: 4, mb: 3, alignItems: 'center' }}>
                    <TextField
                        variant="outlined"
                        placeholder="Search by Remittance Number"
                        size="small"
                        sx={{ width: "300px", backgroundColor: 'white' }}
                        InputProps={{
                            startAdornment: <SearchIcon sx={{ mr: 1, color: 'gray' }} />,
                        }}
                    />
                    <TextField
                        select
                        label="Processed On"
                        size="small"
                        defaultValue=""
                        sx={{ width: '150px', backgroundColor: 'white' }}
                        SelectProps={{ native: true }}
                    >
                        <option value=""></option>
                        <option value="today">Today</option>
                        <option value="this_week">This Week</option>
                    </TextField>
                </Box>
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
                    <Table>
                        <TableHead sx={{ backgroundColor: '#f9f9f9' }}>
                            <TableRow>
                                <TableCell>
                                    {/* TODO: Add sorting logic */}
                                    <TableSortLabel active direction="asc">
                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                            REMITTANCE NUMBER
                                        </Typography>
                                    </TableSortLabel>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        DATE
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        BANK'S TRANSACTION ID
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        STATE
                                    </Typography>
                                </TableCell>
                                <TableCell align="right">
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        TOTAL REMITTANCE
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.map((row) => (
                                <TableRow key={row.remittanceNumber}>
                                    <TableCell>
                                        <Typography
                                            color="primary"
                                            sx={{ cursor: "pointer", fontWeight: "bold" }}
                                            onClick={() => handleRemittanceClick(row.remittanceNumber)}
                                        >
                                            {row.remittanceNumber}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{row.date}</TableCell>
                                    <TableCell>{row.bankTransactionId}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={row.state}
                                            sx={{
                                                backgroundColor: '#e8f5e9',
                                                color: '#4caf50',
                                                fontWeight: 'bold',
                                                padding: '2px 8px',
                                                borderRadius: '16px',
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">{row.totalRemittance}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                        Showing 1 - 10 of 15
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
                        Show
                    </Typography>
                    <TextField
                        select
                        variant="outlined"
                        size="small"
                        defaultValue="10"
                        sx={{ width: '60px', mr: 1 }}
                        SelectProps={{ native: true }}
                    >
                        <option value="10">10</option>
                        <option value="20">20</option>
                    </TextField>
                    <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                        per page
                    </Typography>
                    <Pagination count={2} page={1} siblingCount={0} boundaryCount={1} />
                </Box>
            </Paper>
        
        </Box>
    );
};

export default RemittanceTable;