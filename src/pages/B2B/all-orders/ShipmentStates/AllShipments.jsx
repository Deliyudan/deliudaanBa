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
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MoreVertIcon from '@mui/icons-material/MoreVert'; // The three-dot icon
import { useNavigate } from "react-router-dom";
const readyToShipData = [
    { awb: 'LR123456789', orderId: 'ORD-A-001', manifestedDate: '23-08-2023', manifestedTime: '10:30 AM', pickup: 'Mumbai', delivery: 'Bangalore', transport: 'Air', company: "New company", paymentType: 'COD' },
    { awb: 'LR987654321', orderId: 'ORD-A-002', manifestedDate: '23-08-2023', manifestedTime: '11:00 AM', pickupDetails: 'Delhi', delivery: 'Hyderabad', transport: 'Road', paymentType: 'Prepaid' },
];

const inTransitData = [
    { awb: 'LR112233445', orderId: 'ORD-B-001', lastUpdate: '23-08-2023', pickupDetails: 'Pune', delivery: 'Chennai', transport: 'Road', company: "New company", paymentType: 'COD' },
    { awb: 'LR556677889', orderId: 'ORD-B-002', lastUpdate: '23-08-2023', lastLocation: 'Ahmedabad', delivery: 'Kolkata', transport: 'Air', paymentType: 'Prepaid' },
];

const rtoInTransitData = [
    { awb: 'LR009988776', orderId: 'ORD-C-001', lastUpdate: '22-08-2023', rtoReason: 'Wrong Address', delivery: 'Mumbai', transport: 'Road', paymentType: 'COD' },
    { awb: 'LR665544332', orderId: 'ORD-C-002', lastUpdate: '22-08-2023', rtoReason: 'Customer Not Available', delivery: 'Delhi', transport: 'Air', paymentType: 'Prepaid' },
];

const deliveredData = [
    { awb: 'LR111222333', orderId: 'ORD-D-001', deliveryDate: '21-08-2023', deliveryTime: '02:45 PM', delivery: 'Mumbai', transport: 'Road', company: "New company", paymentType: 'COD' },
    { awb: 'LR444555666', orderId: 'ORD-D-002', deliveryDate: '21-08-2023', deliveryTime: '09:15 AM', delivery: 'Delhi', transport: 'Air', paymentType: 'Prepaid' },
];

export const allShipmentsData = [
    ...readyToShipData,
    ...inTransitData,
    ...rtoInTransitData,
    ...deliveredData,
];

const AllShipmentsTable = ({ selectedShipments, handleSelectAll, handleSelectOne, status }) => {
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
                  checked={selectedShipments.length === allShipmentsData.length}
                  indeterminate={selectedShipments.length > 0 && selectedShipments.length < allShipmentsData.length}
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>LR NO & Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery details</TableCell>

              <TableCell sx={{ fontWeight: 'bold' }}>Last update</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Company name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Payment Type</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {allShipmentsData.map((shipment) => (
              <TableRow key={shipment.awb}>
                <TableCell>
                  <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
                </TableCell>
                <TableCell>
                  <Typography
                    onClick={() => setSelectedAwb(shipment.awb)}
                    color="primary"
                    sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
                  >
                    {shipment.awb}
                  </Typography>
                  <Typography variant="body2">{shipment.orderId}</Typography>
                </TableCell>
                <TableCell sx={{ textAlign: 'right' }}>
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                      <PrintOutlinedIcon /> Print Lable
                    </Button>
                    <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                      Ship now
                    </Button>
                    <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                      POD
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
                        'aria-labelledby': 'basic-button'
                      }}
                    >
                      <MenuItem onClick={handleClose}>Download Invoice</MenuItem>
                      <MenuItem onClick={handleClose}>Edit Order</MenuItem>
                      {/* Add a divider similar to your image */}
                      <MenuItem onClick={handleClose}>Clone Order</MenuItem>
                      <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>
                        Cancel Order
                      </MenuItem>
                    </Menu>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{shipment.manifestedDate || shipment.scanDate || shipment.deliveryDate || 'N/A'}</Typography>
                </TableCell>
                <TableCell>
                  {readyToShipData.find((s) => s.awb === shipment.awb) && <Chip label="Ready to Ship" size="small" color="secondary" />}
                  {inTransitData.find((s) => s.awb === shipment.awb) && <Chip label="In Transit" size="small" color="warning" />}
                  {rtoInTransitData.find((s) => s.awb === shipment.awb) && <Chip label="RTO In-Transit" size="small" color="error" />}
                  {deliveredData.find((s) => s.awb === shipment.awb) && <Chip label="Delivered" size="small" color="success" />}
                </TableCell>

                <TableCell>
                  <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
                </TableCell>
                <TableCell>
                  <Typography sx={{ mb: 0.5 }}>{shipment.lastUpdate}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ mb: 0.5 }}>{shipment.companyDetails}</Typography>
                </TableCell>
                {/* <TableCell>{shipment.transport}</TableCell> */}
                <TableCell>{shipment.paymentType}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
};

export default AllShipmentsTable