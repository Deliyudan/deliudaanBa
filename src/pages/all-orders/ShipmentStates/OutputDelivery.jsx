// // OutForDeliveryTable.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
//   Button,
//   Paper,
//   TableContainer,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Stack,
//   Checkbox,
//   IconButton,
//   Menu,
//   MenuItem,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';

// const PickupDeliveryCell = ({ pickup, delivery }) => (
//   <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//     <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
//       <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' }} />
//       <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
//       <Box sx={{ width: 10, height: 10, backgroundColor: 'primary.main' }} />
//     </Box>
//     <Box>
//       <Typography sx={{ mb: 0.5, fontWeight: 500 }}>{pickup}</Typography>
//       <Typography sx={{ color: 'text.secondary' }}>{delivery}</Typography>
//     </Box>
//   </Box>
// );

// const OutForDeliveryTable = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
//   const rows = Array.isArray(data) ? data : [];

//   const [selectedAwb, setSelectedAwb] = useState(null);
//   const navigate = useNavigate();

//   const dispatch = useDispatch();
//   const cancelState = useSelector((s) => s.cancelOrder || {});

//   const [anchorEl, setAnchorEl] = useState(null);
//   const open = Boolean(anchorEl);
//   const [menuShipment, setMenuShipment] = useState(null);

//   const [cancelModalOpen, setCancelModalOpen] = useState(false);
//   const [cancelOrderData, setCancelOrderData] = useState(null);

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     severity: 'success',
//     message: ''
//   });

//   // navigate to order details by AWB
//   useEffect(() => {
//     if (selectedAwb) {
//       navigate(`/shipment/order-details/${selectedAwb}`, { state: { status, awb: selectedAwb } });
//     }
//   }, [selectedAwb, navigate, status]);

//   const allCount = rows.length;
//   const selectedCount = selectedShipments.length;
//   const allChecked = allCount > 0 && selectedCount === allCount;
//   const indeterminate = selectedCount > 0 && selectedCount < allCount;

//   const handleClickMenu = (event, shipment) => {
//     event.stopPropagation();
//     setAnchorEl(event.currentTarget);
//     setMenuShipment(shipment);
//   };

//   const handleCloseMenu = () => {
//     setAnchorEl(null);
//     setMenuShipment(null);
//   };

//   const handleDownloadInvoice = (e, shipment) => {
//     e?.stopPropagation?.();
//     navigate('/shipment/invoice', { state: { shipment } });
//   };

//   const handleLabel = (shipment) => {
//     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
//     if (!orderId) {
//       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
//       return;
//     }
//     navigate(`/shipment/label?orderId=${orderId}`);
//   };

//   const handleWaybill = (shipment) => {
//     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
//     if (!orderId) {
//       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
//       return;
//     }
//     navigate(`/shipment/waybill?orderId=${orderId}`);
//   };
//   const handleCancelOrderClick = (e, shipment) => {
//     e.stopPropagation();
//     handleCloseMenu();

//     if (!shipment?.id) return;

//     setCancelOrderData(shipment);
//     setCancelModalOpen(true);
//   };

//   const confirmCancelOrder = () => {
//     if (!cancelOrderData?.id) return;

//     dispatch(cancelOrder({ orderId: cancelOrderData.id }));
//     setCancelModalOpen(false);
//   };

//   const handleSnackbarClose = (_, reason) => {
//     if (reason === 'clickaway') return;
//     setSnackbar((prev) => ({ ...prev, open: false }));
//   };

//   useEffect(() => {
//     if (cancelState.success) {
//       const statusText = cancelState.data?.status;
//       const refund = cancelState.data?.refundAmount;
//       const baseMsg = cancelState.message || 'Order cancelled successfully';

//       const detailsParts = [];
//       if (statusText) detailsParts.push(`Status: ${statusText}`);
//       if (refund !== undefined && refund !== null) detailsParts.push(`Refund Amount: ${refund}`);

//       const fullMsg = detailsParts.length > 0 ? `${baseMsg} | ${detailsParts.join(' | ')}` : baseMsg;

//       setSnackbar({
//         open: true,
//         severity: 'success',
//         message: fullMsg
//       });

//       dispatch(resetCancelOrderState());
//     } else if (cancelState.error) {
//       setSnackbar({
//         open: true,
//         severity: 'error',
//         message: cancelState.error || 'Failed to cancel order'
//       });
//       dispatch(resetCancelOrderState());
//     }
//   }, [cancelState.success, cancelState.data, cancelState.message, cancelState.error, dispatch]);

//   return (
//     <>
//       <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//         <Table stickyHeader size="small">
//           <TableHead>
//             <TableRow>
//               <TableCell padding="checkbox">
//                 <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
//               </TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
//               <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>Action</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Out for Delivery Date</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Pickup &amp; Delivery</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Current Hub / Location</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {rows.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
//                   No records
//                 </TableCell>
//               </TableRow>
//             ) : (
//               rows.map((shipment) => (
//                 <TableRow key={shipment.awb || shipment.id}>
//                   <TableCell padding="checkbox">
//                     <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
//                   </TableCell>

//                   {/* AWB + Order ID */}
//                   <TableCell>
//                     <Typography
//                       onClick={() => setSelectedAwb(shipment.awb)}
//                       color="primary"
//                       sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
//                     >
//                       {shipment.awb}
//                     </Typography>
//                     <Typography variant="body2">{shipment.orderId}</Typography>
//                   </TableCell>

//                   {/* Out for Delivery date/time */}
//                   <TableCell>
//                     <Typography variant="body2">{shipment.ofdDate || shipment.outForDeliveryDate || shipment.updatedAt}</Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {shipment.ofdTime || shipment.outForDeliveryTime}
//                     </Typography>
//                   </TableCell>
//                   {/* Actions */}
//                   <TableCell sx={{ textAlign: 'right' }}>
//                     <Stack direction="row" spacing={1} justifyContent="flex-end">
//                       <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//                         <PrintOutlinedIcon /> Print Label
//                       </Button>

//                       <IconButton
//                         aria-controls={open ? 'menu-ofd' : undefined}
//                         aria-haspopup="true"
//                         aria-expanded={open ? 'true' : undefined}
//                         onClick={(e) => handleClickMenu(e, shipment)}
//                       >
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu id="menu-ofd" anchorEl={anchorEl} open={open} onClose={handleCloseMenu}>
//                         <MenuItem
//                           onClick={(e) => {
//                             if (menuShipment) {
//                               handleDownloadInvoice(e, menuShipment);
//                             }
//                             handleCloseMenu();
//                           }}
//                         >
//                           Download Invoice
//                         </MenuItem>
//                         <MenuItem onClick={() => handleWaybill(shipment)}>Print Waybill</MenuItem>
//                         <MenuItem onClick={handleCloseMenu}>Edit Order</MenuItem>
//                         <MenuItem onClick={handleCloseMenu}>Clone Order</MenuItem>
//                         <MenuItem
//                           onClick={(e) => {
//                             if (menuShipment) {
//                               handleCancelOrderClick(e, menuShipment);
//                             }
//                           }}
//                           sx={{ color: 'error.main' }}
//                           disabled={cancelState.loading || menuShipment?.status === 'Cancelled'}
//                         >
//                           {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
//                         </MenuItem>
//                       </Menu>
//                     </Stack>
//                   </TableCell>

//                   {/* Pickup & Delivery */}
//                   <TableCell>
//                     <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                   </TableCell>

//                   {/* Current Hub / Location */}
//                   <TableCell>
//                     <Typography sx={{ mb: 0.5 }}>{shipment.currentHub || shipment.currentLocation || '-'}</Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {shipment.lastScan || shipment.lastScanStatus}
//                     </Typography>
//                   </TableCell>

//                   {/* Transport */}
//                   <TableCell>
//                     <Stack direction="row" alignItems="center" spacing={1}>
//                       {String(shipment.transport || '').toLowerCase() === 'air' ? (
//                         <FlightTakeoffIcon color="primary" fontSize="small" />
//                       ) : (
//                         <LocalShippingIcon color="action" fontSize="small" />
//                       )}
//                       <Typography>{shipment.transport}</Typography>
//                     </Stack>
//                   </TableCell>

//                   {/* Payment */}
//                   <TableCell>
//                     <Typography sx={{ mb: 0.5 }}>{shipment.payment || shipment.paymentType}</Typography>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Cancel Confirmation Modal */}
//       <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
//         <DialogTitle>Confirm Cancellation</DialogTitle>
//         <DialogContent>
//           <Typography sx={{ mb: 2 }}>
//             Are you sure you want to cancel order <b>{cancelOrderData?.orderId}</b>?
//           </Typography>

//           <Stack direction="row" spacing={2} justifyContent="flex-end">
//             <Button variant="outlined" onClick={() => setCancelModalOpen(false)}>
//               No, Keep Order
//             </Button>

//             <Button variant="contained" color="error" onClick={confirmCancelOrder} disabled={cancelState.loading}>
//               {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
//             </Button>
//           </Stack>
//         </DialogContent>
//       </Dialog>

//       {/* Success / Error Snackbar */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert onClose={handleSnackbarClose} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default OutForDeliveryTable;


// OutForDeliveryTable.jsx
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

/* ---------- Pickup / Delivery Cell ---------- */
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

const OutForDeliveryTable = ({
  selectedShipments = [],
  handleSelectAll = () => {},
  handleSelectOne = () => {},
  status,
  data
}) => {
  const rows = Array.isArray(data) ? data : [];
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cancelState = useSelector((s) => s.cancelOrder || {});

  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);
  const [menuShipment, setMenuShipment] = useState(null);

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelOrderData, setCancelOrderData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success',
    message: ''
  });

  /* ---------- Page-safe Selection ---------- */
  const visibleIds = rows.map((r) => r?._id).filter(Boolean);
  const selectedVisibleCount = visibleIds.filter((id) =>
    selectedShipments.includes(id)
  ).length;

  const allChecked =
    visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;

  const indeterminate =
    selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

  /* ---------- Menu ---------- */
  const handleMenuOpen = (e, shipment) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    setMenuShipment(shipment);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuShipment(null);
  };

  /* ---------- Actions ---------- */
  const handleDownloadInvoice = (e, shipment) => {
    e.stopPropagation();
    navigate('/shipment/invoice', { state: { shipment } });
  };

  const handleLabel = (shipment) => {
    if (!shipment?._id) {
      setSnackbar({ open: true, severity: 'error', message: 'Order ID missing' });
      return;
    }
    navigate(`/shipment/label?orderId=${shipment._id}`);
  };

  const handleWaybill = (shipment) => {
    if (!shipment?._id) {
      setSnackbar({ open: true, severity: 'error', message: 'Order ID missing' });
      return;
    }
    navigate(`/shipment/waybill?orderId=${shipment._id}`);
  };

  const handleCancelOrderClick = (e, shipment) => {
    e.stopPropagation();
    handleMenuClose();
    if (!shipment?._id) return;
    setCancelOrderData(shipment);
    setCancelModalOpen(true);
  };

  const confirmCancelOrder = () => {
    if (!cancelOrderData?._id) return;
    dispatch(cancelOrder({ orderId: cancelOrderData._id }));
    setCancelModalOpen(false);
  };

  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar((p) => ({ ...p, open: false }));
  };

  /* ---------- Cancel Feedback ---------- */
  useEffect(() => {
    if (cancelState.success) {
      setSnackbar({
        open: true,
        severity: 'success',
        message: cancelState.message || 'Order cancelled successfully'
      });
      dispatch(resetCancelOrderState());
    } else if (cancelState.error) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: cancelState.error || 'Failed to cancel order'
      });
      dispatch(resetCancelOrderState());
    }
  }, [cancelState.success, cancelState.error, cancelState.message, dispatch]);

  return (
    <>
      <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={allChecked}
                  indeterminate={indeterminate}
                  onChange={(e) => handleSelectAll(e, visibleIds)}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>AWB & Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>
                Action
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>
                Out for Delivery Date
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>
                Pickup & Delivery
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>
                Current Hub / Location
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  No records
                </TableCell>
              </TableRow>
            ) : (
              rows.map((shipment) => {
                const id = shipment?._id;
                const isSelected = selectedShipments.includes(id);

                return (
                  <TableRow key={id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => handleSelectOne(id)}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography
                        color="primary"
                        sx={{ cursor: 'pointer', fontWeight: 600 }}
                        onClick={() =>
                          navigate(`/shipment/order-details/${id}`, {
                            state: { status }
                          })
                        }
                      >
                        {shipment.awb}
                      </Typography>
                      <Typography variant="body2">{shipment.orderId}</Typography>
                    </TableCell>

                    <TableCell sx={{ textAlign: 'right' }}>
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          onClick={() => handleLabel(shipment)}
                          variant="outlined"
                          size="small"
                        >
                          <PrintOutlinedIcon /> Print Label
                        </Button>

                        <IconButton
                          onClick={(e) => handleMenuOpen(e, shipment)}
                        >
                          <MoreVertIcon />
                        </IconButton>

                        <Menu
                          anchorEl={anchorEl}
                          open={openMenu}
                          onClose={handleMenuClose}
                        >
                          <MenuItem
                            onClick={(e) => {
                              handleDownloadInvoice(e, menuShipment);
                              handleMenuClose();
                            }}
                          >
                            Download Invoice
                          </MenuItem>
                          <MenuItem onClick={() => handleWaybill(menuShipment)}>
                            Print Waybill
                          </MenuItem>
                          <MenuItem onClick={handleMenuClose}>
                            Edit Order
                          </MenuItem>
                          <MenuItem onClick={handleMenuClose}>
                            Clone Order
                          </MenuItem>
                          <MenuItem
                            onClick={(e) =>
                              handleCancelOrderClick(e, menuShipment)
                            }
                            sx={{ color: 'error.main' }}
                            disabled={
                              cancelState.loading ||
                              menuShipment?.status === 'Cancelled'
                            }
                          >
                            {cancelState.loading
                              ? 'Cancelling...'
                              : 'Cancel Order'}
                          </MenuItem>
                        </Menu>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2">
                        {shipment.ofdDate ||
                          shipment.outForDeliveryDate ||
                          shipment.updatedAt}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        {shipment.ofdTime ||
                          shipment.outForDeliveryTime}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <PickupDeliveryCell
                        pickup={shipment.pickup}
                        delivery={shipment.delivery}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography>
                        {shipment.currentHub ||
                          shipment.currentLocation ||
                          '-'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {shipment.lastScan ||
                          shipment.lastScanStatus}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        {String(shipment.transport).toLowerCase() === 'air' ? (
                          <FlightTakeoffIcon fontSize="small" />
                        ) : (
                          <LocalShippingIcon fontSize="small" />
                        )}
                        <Typography>{shipment.transport}</Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      {shipment.payment || shipment.paymentType}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>
            Are you sure you want to cancel order{' '}
            <b>{cancelOrderData?.orderId}</b>?
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setCancelModalOpen(false)}
            >
              No, Keep Order
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={confirmCancelOrder}
              disabled={cancelState.loading}
            >
              {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default OutForDeliveryTable;
  