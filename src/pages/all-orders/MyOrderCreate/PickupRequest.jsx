import * as React from 'react';
import { useState } from 'react';
import {
    Box,
    Button,
    Card,
    Checkbox,
    Chip,
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    SvgIcon,
    Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

// Main component for the entire page
const CreatePickupRequest = () => {
    const [selectedDate, setSelectedDate] = useState('Fri');
    const [pickupLocation, setPickupLocation] = useState('SATYA Prakash Gurjar');

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const DateCard = ({ day, date, month, isSelected, onClick }) => (
        <Paper
            elevation={isSelected ? 3 : 0}
            onClick={onClick}
            sx={{
                width: 80,
                padding: '12px 0',
                textAlign: 'center',
                border: '1px solid',
                borderColor: isSelected ? 'primary.main' : 'grey.300',
                backgroundColor: isSelected ? 'primary.light' : 'background.paper',
                color: isSelected ? 'primary.main' : 'text.primary',
                cursor: 'pointer',
                transition: 'background-color 0.3s, border-color 0.3s',
                '&:hover': {
                    borderColor: 'primary.main',
                },
            }}
        >
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {day}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
                {date}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                {month}
            </Typography>
        </Paper>
    );

    const ShipmentHeader = ({ label }) => (
        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ p: 1, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                {label}
            </Typography>
            <ArrowDownwardIcon sx={{ fontSize: '1rem', color: 'text.secondary' }} />
        </Stack>
    );

    return (
        <Box
            sx={{
                backgroundColor: '#f5f7f9',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 4,
                fontFamily: 'Inter, sans-serif'
            }}
        >
            <Paper elevation={0} sx={{ width: '100%', maxWidth: '800px', p: 4, borderRadius: 2 }}>
                {/* Header */}
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 4 }}>
                    <IconButton sx={{ color: 'grey.600' }}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Create Pickup Request
                    </Typography>
                </Stack>

                {/* Pickup Details Section */}
                <Box sx={{ mb: 4 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                        <SvgIcon component={PlaceOutlinedIcon} sx={{ color: 'grey.500' }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Pickup Details
                        </Typography>
                    </Stack>

                    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                <InputLabel shrink htmlFor="pickup-location-select" sx={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none' }}>
                                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                                        Pickup Location
                                    </Typography>
                                </InputLabel>
                                <InfoOutlinedIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                            </Stack>
                            <Select
                                value={pickupLocation}
                                onChange={(e) => setPickupLocation(e.target.value)}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                            >
                                <MenuItem value="SATYA Prakash Gurjar">SATYA Prakash Gurjar</MenuItem>
                                <MenuItem value="Another Location">Another Location</MenuItem>
                            </Select>
                        </FormControl>

                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                            Pickup Date
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                            Pickup will be attempted during the selected Pickup Slot
                        </Typography>
                        <Grid container spacing={2} justifyContent="flex-start" sx={{ mb: 3 }}>
                            <Grid item>
                                <DateCard day="Fri" date="22" month="Aug" isSelected={selectedDate === 'Fri'} onClick={() => handleDateClick('Fri')} />
                            </Grid>
                            <Grid item>
                                <DateCard day="Sat" date="23" month="Aug" isSelected={selectedDate === 'Sat'} onClick={() => handleDateClick('Sat')} />
                            </Grid>
                            <Grid item>
                                <DateCard day="Mon" date="25" month="Aug" isSelected={selectedDate === 'Mon'} onClick={() => handleDateClick('Mon')} />
                            </Grid>
                        </Grid>

                        {/* Default Pickup Slot */}
                        <Box sx={{ backgroundColor: 'grey.100', p: 2, borderRadius: 1 }}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <SvgIcon component={AccessTimeOutlinedIcon} sx={{ color: 'text.secondary', fontSize: 20 }} />
                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                    Default Pickup Slot
                                </Typography>
                            </Stack>
                            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Evening 14:00:00 - 18:00:00
                                </Typography>
                                <SvgIcon component={ArrowDownwardIcon} sx={{ color: 'text.secondary' }} />
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                                <Checkbox size="small" />
                                <Typography variant="caption" color="text.secondary">
                                    Save this as the default pickup slot for this location
                                </Typography>
                            </Stack>
                        </Box>
                    </Paper>
                </Box>

                {/* Shipments Section */}
                <Box sx={{ mb: 4 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                        <SvgIcon component={LocalShippingOutlinedIcon} sx={{ color: 'grey.500' }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Shipments ready to be shipped from SATYA Prakash Gurjar
                        </Typography>
                        <InfoOutlinedIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                    </Stack>
                    <Paper variant="outlined" sx={{ borderRadius: 2 }}>
                        {/* Shipment Table Header */}
                        <Stack direction="row" alignItems="center" sx={{ borderBottom: '1px solid', borderColor: 'grey.200' }}>
                            <Box sx={{ width: '40px', p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <Checkbox size="small" />
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <ShipmentHeader label="AWB AND ORDER ID" />
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <ShipmentHeader label="MANIFESTED DATE" />
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1 }}>
                                <ShipmentHeader label="PAYMENT MODE" />
                            </Box>
                        </Stack>
                        {/* Placeholder Table Row */}
                        <Stack direction="row" alignItems="center" sx={{ borderBottom: '1px solid', borderColor: 'grey.200' }}>
                            <Box sx={{ width: '40px', p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <Checkbox size="small" />
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <Typography variant="body2">Placeholder AWB #123</Typography>
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1, borderRight: '1px solid', borderColor: 'grey.200' }}>
                                <Typography variant="body2">21 Aug 2025</Typography>
                            </Box>
                            <Box sx={{ flexGrow: 1, p: 1 }}>
                                <Typography variant="body2">COD</Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Box>

                {/* Footer Buttons */}
                <Stack direction="row" justifyContent="flex-end" spacing={2} sx={{ mt: 4 }}>
                    <Button variant="outlined" color="primary">
                        Cancel
                    </Button>
                    <Button variant="contained" color="primary" sx={{
                        backgroundColor: '#005f9c',
                        '&:hover': {
                            backgroundColor: '#004c7d'
                        }
                    }}>
                        Create Pickup Request
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
};

export default CreatePickupRequest;
