import React from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardHeader,
    TextField,
    Button,
    InputAdornment,
} from '@mui/material';
import {
    ArrowBackIosNew,
    AssignmentOutlined,
    LocalShippingOutlined,
    ListOutlined,
    Search,
} from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
// Main App component containing the complete UI
export default function CreateClaim() {
    const navigate = useNavigate();
    return (
        <Box sx={{
            backgroundColor: 'grey.100',
            padding: 1,
            maxHeight: '50vh', // Corrected to use 'vh' for viewport height
            // overflowY: 'auto', // Added to allow scrolling if content exceeds maxHeight
        }}>
            <Container maxWidth="md">
                {/* Header section with back button and title */}
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    spacing: 2,
                    marginBottom: 3,
                }}>
                    <ArrowBackIosNew onClick={() => navigate(-1)} sx={{ cursor: "pointer", color: 'text.secondary' }} />
                    <Typography variant="h5" sx={{
                        fontWeight: 'semibold',
                        color: 'grey.800',
                        ml: 2,
                    }}>
                        Create New Claim
                    </Typography>
                </Box>

                {/* Main content grid for a two-column layout on larger screens */}
                <Grid container spacing={3}>
                    {/* Left column - Claim Details and List of Shipments */}
                    <Grid item xs={12} md={6}>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                        }}>
                            {/* Claim Details Card */}
                            <Card sx={{
                                borderRadius: 'lg',
                                boxShadow: 1,
                                border: '1px solid',
                                borderColor: 'grey.200',
                            }}>
                                <CardHeader
                                    avatar={<AssignmentOutlined sx={{ color: 'text.secondary' }} />}
                                    title={<Typography variant="h6" sx={{ fontWeight: 'medium', color: 'grey.800' }}>Claim Details</Typography>}
                                />
                                <CardContent>
                                    <Typography variant="subtitle2" sx={{ color: 'grey.500', mb: 1 }}>
                                        AWB Number
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        placeholder="Shipment search"
                                        variant="outlined"
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <Search sx={{ color: 'text.secondary' }} />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={{ borderRadius: 'md' }}
                                    />
                                </CardContent>
                            </Card>

                            {/* List of Shipments Card */}
                            <Card sx={{
                                borderRadius: 'lg',
                                boxShadow: 1,
                                border: '1px solid',
                                borderColor: 'grey.200',
                            }}>
                                <CardHeader
                                    avatar={<LocalShippingOutlined sx={{ color: 'text.secondary' }} />}
                                    title={<Typography variant="h6" sx={{ fontWeight: 'medium', color: 'grey.800' }}>List of Shipments</Typography>}
                                />
                                <CardContent sx={{
                                    height: '12rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <Box sx={{ textAlign: 'center', color: 'grey.400' }}>
                                        <LocalShippingOutlined sx={{ fontSize: 40, color: 'text.disabled' }} />
                                        <Typography variant="body2" sx={{ mt: 2 }}>
                                            Selected orders will appear here for claim
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>
                    </Grid>

                    {/* Right column - Summary */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{
                            borderRadius: 'lg',
                            boxShadow: 1,
                            border: '1px solid',
                            borderColor: 'grey.200',
                        }}>
                            <CardHeader
                                avatar={<ListOutlined sx={{ color: 'text.secondary' }} />}
                                title={<Typography variant="h6" sx={{ fontWeight: 'medium', color: 'grey.800' }}>Summary</Typography>}
                            />
                            <CardContent>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    {/* Summary list items */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body1" sx={{ color: 'grey.600' }}>
                                            Weight Mismatch
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 'semibold', color: 'grey.800' }}>
                                            0
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body1" sx={{ color: 'grey.600' }}>
                                            Zone Mismatch
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 'semibold', color: 'grey.800' }}>
                                            0
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body1" sx={{ color: 'grey.600' }}>
                                            Total No. of Claims
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 'semibold', color: 'grey.800' }}>
                                            0
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Action buttons at the bottom of the page */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                    <Button variant="outlined" sx={{
                        textTransform: 'capitalize',
                        px: 3,
                        py: 1,
                        borderRadius: 'md',
                        fontWeight: 'semibold',
                        color: 'grey.700',
                        '&:hover': {
                            backgroundColor: 'grey.100',
                        },
                    }}>
                        Cancel
                    </Button>
                    <Button variant="contained" sx={{
                        textTransform: 'capitalize',
                        px: 3,
                        py: 1,
                        borderRadius: 'md',
                        fontWeight: 'semibold',
                        backgroundColor: 'grey.900',
                        color: 'white',
                        '&:hover': {
                            backgroundColor: 'grey.800',
                        },
                    }}>
                        Create Claim
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}