import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    TextField,
    InputAdornment,
} from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SearchIcon from '@mui/icons-material/Search';
import EditNoteIcon from '@mui/icons-material/EditNote';
import { styled } from '@mui/material/styles';

// Custom styled components for a cleaner look
const StyledPaper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    borderRadius: theme.spacing(1),
    marginBottom: theme.spacing(3),
}));

const StatusBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 1.5),
    borderRadius: '20px',
    backgroundColor: '#e6f3e6', // light green for completed status
    color: '#2e7d32', // dark green
    fontWeight: 'bold',
    width: 'fit-content',
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
    boxShadow: 'none',
}));

function RemittanceTransactionDetails() {
    const transactionData = {
        id: 'R4275142025081200004',
        status: 'Completed',
        processedDate: '12 Aug, 2025',
        remittanceAmount: '3,600.00',
        totalOrders: 1,
        remittanceDate: '12 Aug, 2025',
        awbNumbers: [{ number: '39173710002855', amountCollected: '3,600.00' }],
    };

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                backgroundColor: '#f5f7f9',
                p: 4,
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '80vh', // The updated max-width
                }}
            >
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <ArrowBackIosIcon sx={{ color: 'text.secondary', mr: 1 }} />
                    <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold' }}>
                        Transaction Details
                    </Typography>
                </Box>

                {/* Transaction ID and Status */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Paper
                        sx={{
                            p: 1.5,
                            mr: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#e0e0e0', // a light gray
                            borderRadius: '50%',
                        }}
                    >
                        <EditNoteIcon sx={{ color: 'text.secondary' }} />
                    </Paper>
                    <Box>
                        <Typography variant="h5" component="p" sx={{ fontWeight: 'bold' }}>
                            {transactionData.id}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                            <StatusBox>
                                <Typography variant="body2">{transactionData.status}</Typography>
                            </StatusBox>
                            <Typography variant="body2" sx={{ ml: 2, color: 'text.secondary' }}>
                                <span role="img" aria-label="calendar">🗓️</span> Processed On: {transactionData.processedDate}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Remittance Details Section */}
                <StyledPaper>
                    <Grid container alignItems="center">
                        <Grid item xs>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <EditNoteIcon sx={{ color: 'text.secondary', mr: 1 }} />
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    Remittance Details
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="text"
                                sx={{
                                    textTransform: 'none',
                                    color: '#2196f3',
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                        textDecoration: 'underline',
                                    },
                                }}
                                onClick={() => console.log('Download AWB data clicked')}
                            >
                                Download AWB data
                            </Button>
                        </Grid>
                    </Grid>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 2, flexDirection: 'column' }}>
                        <CheckCircleOutlineIcon sx={{ color: '#2e7d32', fontSize: '3rem', mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
                            Remittance Amount
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                            ₹ {transactionData.remittanceAmount}
                        </Typography>
                    </Box>
                    <Grid container spacing={2} sx={{ mt: 3, textAlign: 'center' }}>
                        <Grid item xs={6}>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
                                Total Orders
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                {transactionData.totalOrders}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
                                Remittance Date
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                {transactionData.remittanceDate}
                            </Typography>
                        </Grid>
                    </Grid>
                </StyledPaper>

                {/* AWB Numbers Section */}
                <StyledPaper>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <EditNoteIcon sx={{ color: 'text.secondary', mr: 1 }} />
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            AWB Numbers
                        </Typography>
                    </Box>
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search By AWB"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                    />
                    <StyledTableContainer component={Paper}>
                        <Table aria-label="awb numbers table">
                            <TableHead sx={{ backgroundColor: '#f5f7f9' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>AWB NUMBER</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>AMOUNT COLLECTED</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {transactionData.awbNumbers.map((row) => (
                                    <TableRow
                                        key={row.number}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <Typography
                                                variant="body2"
                                                sx={{ color: '#2196f3', textDecoration: 'underline' }}
                                            >
                                                {row.number}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">₹ {row.amountCollected}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </StyledTableContainer>

                    {/* Pagination/Footer */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Showing <b>1 - 1</b> of <b>1</b>
                        </Typography>
                        {/* Add more pagination controls here using Pagination component or custom buttons */}
                    </Box>
                </StyledPaper>
            </Box>
        </Box>
    );
}

export default RemittanceTransactionDetails;