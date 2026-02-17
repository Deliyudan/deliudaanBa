import React from 'react';
import { Box, Typography, IconButton, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, Grid, Chip,Link
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LinkIcon from '@mui/icons-material/Link'; // Correctly placed
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CallIcon from '@mui/icons-material/Call';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import DoNotDisturbAltIcon from '@mui/icons-material/DoNotDisturbAlt';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SavingsIcon from '@mui/icons-material/Savings';
import { styled } from '@mui/material/styles'; 
function RTOPredictorB2B() {

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        // [`&.${tableCellClasses.head}`]: {
        //     backgroundColor: '#f5f5f5',
        //     color: theme.palette.common.black,
        //     fontWeight: 'bold',
        // },
        // [`&.${tableCellClasses.body}`]: {
        //     fontSize: 14,
        // },
    }));

    const tableData = [
        { type: 'High', count: 2, delivered: 2, returned: 0, rto: '0.00%', color: 'error' },
        { type: 'Medium', count: 5, delivered: 2, returned: 3, rto: '60.00%', color: 'warning' },
        { type: 'Low', count: 0, delivered: 0, returned: 0, rto: '---', color: 'success' },
    ];

    const steps = [
        {
            icon: <LinkIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
            title: 'Activate RTO Prediction',
            description: 'Activate RTO Prediction for all your Orders. Connect your channel to sync RTO Risk on Shopify',
            button: 'Activate',
        },
        {
            icon: <LocalShippingIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
            title: 'Track Risk',
            description: 'Track your Risk of Return before shipping and take actions on potentially High RTO Risk Orders',
        },
        {
            icon: <LocalShippingIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
            title: 'Ship Low Risk',
            description: 'Ship low risk orders with confidence',
        },
    ];
    const actions = [
        { text: 'Call your customer and verify orders', icon: <CallIcon /> },
        { text: 'Convert COD orders to Prepaid in a jiffy', icon: <AutorenewIcon /> },
        { text: 'Cancel unverified orders', icon: <DoNotDisturbAltIcon sx={{ color: 'red' }} /> },
    ];
    return (
        <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 4 }}>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <IconButton sx={{ mr: 1, color: '#333' }}>
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                    RTO Predictor
                </Typography>
            </Box>
            <Box
                sx={{
                    textAlign: 'center',
                    py: 4,
                    mb: 2,
                    backgroundImage: 'linear-gradient(to right, #e8f5e9, #c8e6c9)',
                    borderRadius: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    color: '#4caf50',
                }}
            >
                <Box sx={{ position: 'absolute', top: -50, right: -50, width: 150, height: 150, bgcolor: 'rgba(255, 255, 255, 0.2)', transform: 'rotate(45deg)', borderRadius: '50%' }} />
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
                        ✨ RTO Predictor is now ✨
                    </Typography>
                    <Typography variant="h3" component="p" sx={{ fontWeight: 'bold', mt: 1, color: '#4caf50' }}>
                        Active
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <SavingsIcon sx={{ mr: 1, color: '#4caf50' }} />
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                        Save More With RTO Predictor
                    </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                    CALCULATED FOR HIGH-RISK SHIPMENTS RETURNED OVER LAST 60 DAYS
                </Typography>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={6}>
                        <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>High risk RTOs predicted based on the score</Typography>
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>0/3</Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={6}>
                        <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>High risk RTOs that got returned</Typography>
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>0/2</Typography>
                        </Box>
                    </Grid>
                </Grid>

                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
                    <Table aria-label="rto table">
                        <TableHead>
                            <TableRow>
                                <StyledTableCell>COD SHIPMENTS</StyledTableCell>
                                <StyledTableCell align="right">TOTAL COUNT</StyledTableCell>
                                <StyledTableCell align="right">DELIVERED</StyledTableCell>
                                <StyledTableCell align="right">RETURNED</StyledTableCell>
                                <StyledTableCell align="right">RTO %</StyledTableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row) => (
                                <TableRow key={row.type}>
                                    <TableCell>
                                        <Chip
                                            label={row.type}
                                            color={row.color}
                                            size="small"
                                            sx={{
                                                '& .MuiChip-label': {
                                                    fontWeight: 'bold',
                                                },
                                                '& .MuiChip-icon': {
                                                    color: 'inherit',
                                                },
                                                pl: 1
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">{row.count}</TableCell>
                                    <TableCell align="right">{row.delivered}</TableCell>
                                    <TableCell align="right">{row.returned}</TableCell>
                                    <TableCell align="right">{row.rto}</TableCell>
                                </TableRow>
                            ))}
                            <TableRow>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <SavingsIcon sx={{ mr: 1, color: '#4caf50' }} />
                                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Estimated Savings</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell align="right" colSpan={4}>
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>---</Typography>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
            <Box sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <AccessTimeIcon sx={{ mr: 1 }} />
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                        How It Works?
                    </Typography>
                </Box>

                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} sm={4}>
                        <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fafafa', borderRadius: 2 }}>
                            <Box sx={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <img src="https://i.ibb.co/C0W2p0b/how-it-works-1.png" alt="Activate" style={{ maxWidth: '100%', maxHeight: '100%' }} />
                            </Box>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 2 }}>
                                Activate RTO Prediction
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                                Activate RTO Prediction for all your Orders. Connect your channel to sync RTO Risk on Shopify.
                            </Typography>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fafafa', borderRadius: 2 }}>
                            <Box sx={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <img src="https://i.ibb.co/Q8M65bH/how-it-works-2.png" alt="Track Risk" style={{ maxWidth: '100%', maxHeight: '100%' }} />
                            </Box>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 2 }}>
                                Track Risk
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                                Track your Risk of Return before shipping and take actions on potentially High RTO Risk Orders.
                            </Typography>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fafafa', borderRadius: 2 }}>
                            <Box sx={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <img src="https://i.ibb.co/3s8818H/how-it-works-3.png" alt="Ship Low Risk" style={{ maxWidth: '100%', maxHeight: '100%' }} />
                            </Box>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 2 }}>
                                Ship Low Risk
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                                Ship low risk orders with confidence.
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Grid container spacing={1} justifyContent="center" sx={{ mb: 3 }}>
                    {actions.map((action, index) => (
                        <Grid item key={index}>
                            <Chip
                                icon={action.icon}
                                label={action.text}
                                sx={{
                                    bgcolor: '#e8f5e9',
                                    color: '#4caf50',
                                    fontWeight: 'bold',
                                    '& .MuiChip-icon': {
                                        color: 'inherit',
                                    },
                                }}
                            />
                        </Grid>
                    ))}
                </Grid>

                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
                    *Risk of Return is tracked only for orders less than 10kg.
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                    *You will only be billed for COD Orders predicted as Low and High Risk.
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                    <Typography variant="body2">
                        Want to know more about the AI Driven RTO Predictor? <Link href="#" underline="hover">Learn More</Link>
                    </Typography>
                    <Link href="#" underline="hover" color="text.secondary">
                        Deactivate RTO Predictor
                    </Link>
                </Box>
            </Box>
        </Box>
    );
}

export default RTOPredictorB2B;