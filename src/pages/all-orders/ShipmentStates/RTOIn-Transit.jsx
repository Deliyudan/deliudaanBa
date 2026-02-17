// RTOInTransitTable.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Stack,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  Snackbar,
  Alert
} from '@mui/material';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';

const PickupDeliveryCell = ({ pickup, delivery }) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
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

const RTOInTransitTable = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
  const rows = Array.isArray(data) ? data : [];
  const [selectedAwb, setSelectedAwb] = useState(null);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const cancelState = useSelector((s) => s.cancelOrder || {});

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const [menuShipment, setMenuShipment] = useState(null);

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelOrderData, setCancelOrderData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success',
    message: ''
  });

   const allCount = rows.length;
  const selectedCount = selectedShipments.length;
  const allChecked = allCount > 0 && selectedCount === allCount;
  const indeterminate = selectedCount > 0 && selectedCount < allCount;

  const handleClickMenu = (e, shipment) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    setMenuShipment(shipment);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
    setMenuShipment(null);
  };

  // const handleLabel = (shipment) => {
  //   const orderId = shipment?._id || shipment?.id || shipment?.orderId;

  //   if (!orderId) return alert('OrderId Missing');

  //   navigate(`/shipment/label?orderId=${orderId}`);
  // };

  const handleDownloadInvoice = (e, shipment) => {
    e.stopPropagation();
    navigate('/shipment/invoice', { state: { shipment } });
  };

  const handleCancelOrderClick = (e, shipment) => {
    e.stopPropagation();
    handleCloseMenu();
    setCancelOrderData(shipment);
    setCancelModalOpen(true);
  };
  const confirmCancelOrder = () => {
    dispatch(cancelOrder({ orderId: cancelOrderData.id }));
    setCancelModalOpen(false);
  };

  useEffect(() => {
    if (cancelState.success) {
      setSnackbar({ open: true, severity: 'success', message: cancelState.message || 'Order cancelled' });
      dispatch(resetCancelOrderState());
    }
    if (cancelState.error) {
      setSnackbar({ open: true, severity: 'error', message: cancelState.error });
      dispatch(resetCancelOrderState());
    }
  }, [cancelState]);

  return (
    <>
      <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>AWB / Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>RTO Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Pickup & Delivery</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  No records
                </TableCell>
              </TableRow>
            ) : (
              rows.map((shipment) => (
                <TableRow key={shipment.awb || shipment.id}>
                  <TableCell padding="checkbox">
                    <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
                  </TableCell>

                  <TableCell>
                    <Typography
                      color="primary"
                      sx={{ cursor: 'pointer', fontWeight: 600 }}
                      onClick={() => navigate(`/shipment/order-details/${shipment._id}`)}
                    >
                      {shipment.awb}
                    </Typography>
                    <Typography variant="body2">{shipment.orderId}</Typography>
                  </TableCell>
                  <TableCell sx={{ textAlign: 'right' }}>
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{ whiteSpace: 'nowrap' }}
                        onClick={(e) => {
                          handleDownloadInvoice(e, menuShipment);
                          handleCloseMenu();
                        }}
                      >
                        Download Invoice
                      </Button>
                      {/* <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                        <PrintOutlinedIcon /> Print Label
                      </Button> */}

                      <IconButton onClick={(e) => handleClickMenu(e, shipment)}>
                        <MoreVertIcon />
                      </IconButton>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography>{shipment.rtoStatus || shipment.status}</Typography>
                  </TableCell>

                  <TableCell>
                    <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
                  </TableCell>

                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {shipment.transport?.toLowerCase() === 'air' ? (
                        <FlightTakeoffIcon color="primary" fontSize="small" />
                      ) : (
                        <LocalShippingIcon color="action" fontSize="small" />
                      )}
                      <Typography>{shipment.transport}</Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>{shipment.paymentType}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <Menu anchorEl={anchorEl} open={open} onClose={handleCloseMenu}>
          {/* <MenuItem
            onClick={(e) => {
              handleDownloadInvoice(e, menuShipment);
              handleCloseMenu();
            }}
          >
            Download Invoice
          </MenuItem> */}
          <MenuItem onClick={handleCloseMenu}>Edit Order</MenuItem>
          <MenuItem onClick={handleCloseMenu}>Clone Order</MenuItem>
          <MenuItem
            sx={{ color: 'error.main' }}
            disabled={cancelState.loading || menuShipment?.status === 'Cancelled'}
            onClick={(e) => handleCancelOrderClick(e, menuShipment)}
          >
            {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
          </MenuItem>
        </Menu>
      </TableContainer>

      <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>
            Cancel order <b>{cancelOrderData?.orderId}</b> ?
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button variant="outlined" onClick={() => setCancelModalOpen(false)}>
              No
            </Button>
            <Button variant="contained" color="error" onClick={confirmCancelOrder}>
              {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default RTOInTransitTable;
