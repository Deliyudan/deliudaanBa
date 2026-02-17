
import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Button, TextField, Grid, Popover,
    List, ListItemButton, Paper, Autocomplete, Checkbox,
    FormControl, InputLabel, Select, MenuItem, ListItemIcon,
    ListItemText, OutlinedInput, TableContainer, Table, TableHead,
    TableRow, TableCell, TableBody, Chip, Stack, Fab,
    InputAdornment, Menu, Pagination, IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import HelpCenterOutlinedIcon from '@mui/icons-material/HelpCenterOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import AssignmentReturnedOutlinedIcon from '@mui/icons-material/AssignmentReturnedOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert'; // The three-dot icon
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useNavigate } from "react-router-dom";
// This is sample data for each shipment state to make the tables functional.
export const readyToShipData = [
    { awb: 'LR123456789', orderId: 'ORD-A-001', pickup: 'Mumbai', delivery: "Bangalore", product: "bags", company: "Yedeshwari", transport: "Air", paymentType: 'COD' },
    { awb: 'LR987654321', orderId: 'ORD-A-002', pickup: 'Mumbai', delivery: "Bangalore", product: "bags", company: "Yedeshwari02", transport: "Surface", paymentType: 'Prepaid' },
];
const ReadyToShip = ({ selectedShipments, handleSelectAll, handleSelectOne,status }) => {
    // ✅ State to hold AWB to navigate
    const [selectedAwb, setSelectedAwb] = useState(null);
    // ✅ Navigation
    const navigate = useNavigate();



    useEffect(() => {
        if (selectedAwb) {
            navigate(`/b2b/order-detailsb2b/${selectedAwb}`, {
                state: { status, awb: selectedAwb }
            });
        }
    }, [selectedAwb, navigate, status]);

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    // Add this component inside your file (before ReadyToShip component)
    const PickupDeliveryCell = ({ pickup, delivery }) => {
        return (
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                {/* Left timeline */}
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 0.5 }}>
                    {/* Circle */}
                    <Box
                        sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: "primary.main",
                        }}
                    />
                    {/* Dashed Line (short, between pickup & delivery) */}
                    <Box
                        sx={{
                            width: 2,
                            height: 16,   // fixed height to align between texts
                            borderLeft: "2px dashed #666",
                            my: 0.5,
                        }}
                    />
                    {/* Square */}
                    <Box
                        sx={{
                            width: 10,
                            height: 10,
                            backgroundColor: "primary.main",
                        }}
                    />
                </Box>

                {/* Right side text */}
                <Box>
                    <Typography sx={{ mb: 0.5, fontWeight: 500 }}>
                        {pickup}
                    </Typography>
                    <Typography sx={{ color: "text.secondary" }}>
                        {delivery}
                    </Typography>
                </Box>
            </Box>
        );
    };


    return (
        <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
            <Table stickyHeader>
                <TableHead>
                    <TableRow>
                        <TableCell>
                            <Checkbox
                                checked={selectedShipments.length === readyToShipData.length}
                                indeterminate={selectedShipments.length > 0 && selectedShipments.length < readyToShipData.length}
                                onChange={handleSelectAll}
                            />
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>LR NO & Order ID</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Details</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Product Details</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Company Name</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Transport Type</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Payment Type</TableCell>

                    </TableRow>
                </TableHead>
                <TableBody>
                    {readyToShipData.map((shipment) => (
                        <TableRow key={shipment.awb}>
                            <TableCell>
                                <Checkbox
                                    checked={selectedShipments.includes(shipment.awb)}
                                    onChange={() => handleSelectOne(shipment.awb)}
                                />
                            </TableCell>
                            <TableCell>
                                <Typography onClick={() => setSelectedAwb(shipment.awb)} color="primary" sx={{ cursor: "pointer", fontWeight: 'bold', mb: 0.5 }}>{shipment.awb}</Typography>
                                <Typography variant="body2" >{shipment.orderId}</Typography>
                            </TableCell>
                            <TableCell sx={{ textAlign: 'right' }}>
                                <Stack direction="row" spacing={1} justifyContent="flex-end">
                                    <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                                        <PrintOutlinedIcon />  Print Lable
                                    </Button>
                                    <IconButton
                                        aria-label="more"
                                        aria-controls={open ? 'basic-menu' : undefined}
                                        aria-haspopup="true"
                                        aria-expanded={open ? 'true' : undefined}
                                        onClick={handleClick}
                                    >
                                        <MoreVertIcon />
                                    </IconButton>
                                    <Menu
                                        id="basic-menu"
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        MenuListProps={{
                                            'aria-labelledby': 'basic-button',
                                        }}
                                    >
                                        <MenuItem onClick={handleClose}>Download Invoice</MenuItem>
                                        <MenuItem onClick={handleClose}>Edit Order</MenuItem>
                                        {/* Add a divider similar to your image */}
                                        <MenuItem onClick={handleClose}>Clone Order</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>Cancel Order</MenuItem>
                                    </Menu>
                                </Stack>
                            </TableCell>
                            <TableCell>
                                {/* <Typography sx={{ mb: 0.5 }}>{shipment.pickup}</Typography>
                                <Typography sx={{ mb: 0.5 }}>{shipment.delivery}</Typography> */}
                                <PickupDeliveryCell
                                    pickup={shipment.pickup}
                                    delivery={shipment.delivery}
                                />
                            </TableCell>
                            <TableCell>

                                <Typography sx={{ mb: 0.5 }}>{shipment.product}</Typography>
                            </TableCell>

                            <TableCell>
                                <Typography sx={{ mb: 0.5 }}>{shipment.company}</Typography>
                            </TableCell>
                            <TableCell>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    {shipment.transport === 'Air' ? (
                                        <FlightTakeoffIcon color="primary" fontSize="small" />
                                    ) : (
                                        <LocalShippingIcon color="action" fontSize="small" />
                                    )}
                                    <Typography>{shipment.transport}</Typography>
                                </Stack>
                            </TableCell>

                            <TableCell>
                                <Typography sx={{ mb: 0.5 }}>{shipment.paymentType}</Typography>

                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
};

export default ReadyToShip