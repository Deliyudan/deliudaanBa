import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Checkbox,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Stack,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';

export const NewOrderData = [
  {
    awb: 'LR123456789',
    orderId: 'ORD-A-001',
    pickupDetails: 'Mumbai',
    deliveryDetails: 'Bangalore',
    productDetails: 'bags',
    sellerDetails: 'Kaluram',
    BoxDetails: 'Item01 ',
    paymentType: 'COD'
  },
  {
    awb: 'LR173456786',
    orderId: 'ORD-A-002',
    pickupDetails: 'Delhi',
    deliveryDetails: 'Pune',
    productDetails: 'laptop',
    sellerDetails: 'Kaluram',
    BoxDetails: 'Item02 ',
    paymentType: 'Prepaid'
  }
];

const NewSaveOrderTable = ({ selectedShipments, handleSelectAll, handleSelectOne, status }) => {
  const navigate = useNavigate();

  const [selectedAwb, setSelectedAwb] = useState(null);

  // state for menu
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuAwb, setMenuAwb] = useState(null); // track which row menu is for
  const menuOpen = Boolean(anchorEl);

  // handle menu open
  const handleMenuClick = (event, awb) => {
    setAnchorEl(event.currentTarget);
    setMenuAwb(awb);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuAwb(null);
  };

  useEffect(() => {
    if (selectedAwb) {
      navigate(`/b2b/order-detailsb2b/${selectedAwb}`, {
        state: { status, awb: selectedAwb }
      });
    }
  }, [selectedAwb, navigate, status]);

  const PickupDeliveryCell = ({ pickup, delivery }) => (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
      {/* timeline */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
        <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' }} />
        <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
        <Box sx={{ width: 10, height: 10, backgroundColor: 'primary.main' }} />
      </Box>
      <Box>
        <Typography sx={{ mb: 0.5, fontWeight: 500 }}>{pickup}</Typography>
        <Typography sx={{ color: 'text.secondary' }}>{delivery}</Typography>
      </Box>
    </Box>
  );

  return (
    <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>
              <Checkbox
                checked={selectedShipments.length === NewOrderData.length}
                indeterminate={selectedShipments.length > 0 && selectedShipments.length < NewOrderData.length}
                onChange={handleSelectAll}
              />
            </TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>LR No & Order ID</TableCell>
            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Details</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Product Details</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Seller Details</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Box Details</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Payment Mode</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {NewOrderData.map((shipment) => (
            <TableRow key={shipment.awb} selected={selectedAwb === shipment.awb}>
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
                    Ship now
                  </Button>
                  <IconButton
                    aria-label="more"
                    aria-controls={menuOpen ? 'row-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={menuOpen ? 'true' : undefined}
                    onClick={(e) => handleMenuClick(e, shipment.awb)}
                  >
                    <MoreVertIcon />
                  </IconButton>
                  <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={menuOpen}
                    onClose={handleMenuClose}
                    MenuListProps={{
                      'aria-labelledby': 'basic-button'
                    }}
                  >
                    <MenuItem onClick={handleMenuClose}>Download Invoice</MenuItem>
                    <MenuItem onClick={handleMenuClose}>Edit Order</MenuItem>
                    {/* Add a divider similar to your image */}
                    <MenuItem onClick={handleMenuClose}>Clone Order</MenuItem>
                    <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
                      Cancel Order
                    </MenuItem>
                  </Menu>
                </Stack>
              </TableCell>
              <TableCell>
                <PickupDeliveryCell pickup={shipment.pickupDetails} delivery={shipment.deliveryDetails} />
              </TableCell>
              <TableCell>{shipment.productDetails}</TableCell>
              <TableCell>{shipment.sellerDetails}</TableCell>
              <TableCell>{shipment.BoxDetails}</TableCell>
              <TableCell>{shipment.paymentType}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default NewSaveOrderTable;
