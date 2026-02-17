import * as React from 'react';
import { useState } from 'react';
import {
    Box,
    Button,
    Card,
    Checkbox,
    Chip,
    Dialog,
    DialogContent,
    DialogTitle,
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
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import Brightness5OutlinedIcon from '@mui/icons-material/Brightness5Outlined';
import Brightness7OutlinedIcon from '@mui/icons-material/Brightness7Outlined';
import Brightness3OutlinedIcon from '@mui/icons-material/Brightness3Outlined';
import NightsStayOutlinedIcon from '@mui/icons-material/NightsStayOutlined';


const CreatePickupRequest = ({ open, onClose }) => {
    const [slot, setSlot] = useState("Evening");

    const [selectedDate, setSelectedDate] = useState('Fri');
    const [pickupLocation, setPickupLocation] = useState('SATYA Prakash Gurjar');

    const pickupSlots = [
        { label: "Early Morning", time: "00:00 - 06:00", icon: Brightness5OutlinedIcon },
        { label: "Morning", time: "06:00 - 10:00", icon: WbSunnyOutlinedIcon },
        { label: "Mid Day", time: "10:00 - 14:00", icon: Brightness7OutlinedIcon },
        { label: "Evening", time: "14:00 - 18:00", icon: NightsStayOutlinedIcon },
        { label: "Late Evening", time: "18:00 - 21:00", icon: Brightness3OutlinedIcon },
    ];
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
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            {/* Title */}
            <DialogTitle sx={{ display: "flex", alignItems: "center" }}>
                <IconButton onClick={onClose} sx={{ mr: 1 }}>
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h6" fontWeight="bold">
                    Create Pickup Request
                </Typography>
            </DialogTitle>

            <DialogContent dividers>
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
                                <InputLabel shrink>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                        Pickup Location
                                    </Typography>
                                </InputLabel>
                                <InfoOutlinedIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                            </Stack>
                            <Select
                                value={pickupLocation}
                                onChange={(e) => setPickupLocation(e.target.value)}
                            >
                                <MenuItem value="SATYA Prakash Gurjar">SATYA Prakash Gurjar</MenuItem>
                                <MenuItem value="Another Location">Another Location</MenuItem>
                            </Select>
                        </FormControl>

                        {/* Pickup Date */}
                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                            Pickup Date
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                            Pickup will be attempted during the selected Pickup Slot
                        </Typography>
                        <Grid container spacing={2} sx={{ mb: 3 }}>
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
                            {/* Header */}
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <SvgIcon component={AccessTimeOutlinedIcon} sx={{ fontSize: 20 }} />
                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                    Default Pickup Slot
                                </Typography>
                            </Stack>

                            {/* Select Dropdown */}
                            <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                                <Select
                                    value={slot}
                                    onChange={(e) => setSlot(e.target.value)}
                                    renderValue={(selected) => {
                                        const selectedSlot = pickupSlots.find((s) => s.label === selected);
                                        return (
                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                <SvgIcon component={selectedSlot.icon} sx={{ fontSize: 20 }} />
                                                <Typography variant="body2">
                                                    {selectedSlot.label} &nbsp;
                                                    <Typography component="span" variant="caption" color="text.secondary">
                                                        {selectedSlot.time}
                                                    </Typography>
                                                </Typography>
                                            </Stack>
                                        );
                                    }}
                                >
                                    {pickupSlots.map((s) => (
                                        <MenuItem key={s.label} value={s.label}>
                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                <SvgIcon component={s.icon} sx={{ fontSize: 20 }} />
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {s.label}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {s.time}
                                                </Typography>
                                            </Stack>
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            {/* Save Option */}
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
                            Shipments ready to be shipped from {pickupLocation}
                        </Typography>
                        <InfoOutlinedIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                    </Stack>
                    <Paper variant="outlined" sx={{ borderRadius: 2 }}>
                        {/* Table Header */}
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
                        {/* Table Row */}
                        <Stack direction="row" alignItems="center">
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

                {/* Footer */}
                <Stack direction="row" justifyContent="flex-end" spacing={2}>
                    <Button variant="outlined" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant="contained" sx={{ backgroundColor: '#005f9c', '&:hover': { backgroundColor: '#004c7d' } }}>
                        Create Pickup Request
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    );
};

export default CreatePickupRequest;
