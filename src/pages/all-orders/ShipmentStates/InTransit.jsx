// // InTransitTable.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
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
//   Button,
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

// const InTransitTable = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
//   const rows = Array.isArray(data) ? data : [];
//   const [selectedAwb, setSelectedAwb] = useState(null);
//   const navigate = useNavigate();

//   const dispatch = useDispatch();
//   const cancelState = useSelector((s) => s.cancelOrder || {});

//   const [anchorEl, setAnchorEl] = useState(null);
//   const open = Boolean(anchorEl);
//   const handleClick = (event) => setAnchorEl(event.currentTarget);
//   const handleClose = () => setAnchorEl(null);

//   const [cancelModalOpen, setCancelModalOpen] = useState(false);
//   const [cancelOrderData, setCancelOrderData] = useState(null);

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     severity: 'success',
//     message: ''
//   });

//   const handleWaybill = (shipment) => {
//     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
//     if (!orderId) {
//       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
//       return;
//     }
//     navigate(`/shipment/waybill?orderId=${orderId}`);
//   };

//   const allCount = rows.length;
//   const selectedCount = selectedShipments.length;
//   const allChecked = allCount > 0 && selectedCount === allCount;
//   const indeterminate = selectedCount > 0 && selectedCount < allCount;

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

//   const handleCancelOrderClick = (e, shipment) => {
//     e.stopPropagation();
//     handleClose();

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
//               <TableCell sx={{ fontWeight: 'bold' }}>AWB & Order ID</TableCell>
//               <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Pickup & Delivery</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Last Scan / Location</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {rows.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
//                   No records
//                 </TableCell>
//               </TableRow>
//             ) : (
//               rows.map((shipment) => (
//                 <TableRow key={shipment.awb || shipment.id}>
//                   <TableCell padding="checkbox">
//                     <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
//                   </TableCell>

//                   <TableCell>
//                     <Typography
//                       color="primary"
//                       sx={{ cursor: 'pointer', fontWeight: 600 }}
//                       onClick={() => navigate(`/shipment/order-details/${shipment._id}`)}
//                     >
//                       {shipment.awb}
//                     </Typography>
//                     <Typography variant="body2">{shipment.orderId}</Typography>
//                   </TableCell>
//                   <TableCell sx={{ textAlign: 'right' }}>
//                     <Stack direction="row" spacing={1} justifyContent="flex-end">
//                       <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//                         <PrintOutlinedIcon /> Print Label
//                       </Button>
//                       <IconButton
//                         aria-controls={open ? 'menu-intransit' : undefined}
//                         aria-haspopup="true"
//                         aria-expanded={open ? 'true' : undefined}
//                         onClick={handleClick}
//                       >
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu id="menu-intransit" anchorEl={anchorEl} open={open} onClose={handleClose}>
//                         <MenuItem
//                           onClick={(e) => {
//                             handleDownloadInvoice(e, shipment);
//                             handleClose();
//                           }}
//                         >
//                           Download Invoice
//                         </MenuItem>
//                         <MenuItem onClick={() => handleWaybill(shipment)}>Print Waybill</MenuItem>
//                         <MenuItem onClick={handleClose}>Edit Order</MenuItem>
//                         <MenuItem onClick={handleClose}>Clone Order</MenuItem>
//                         <MenuItem
//                           onClick={(e) => handleCancelOrderClick(e, shipment)}
//                           sx={{ color: 'error.main' }}
//                           disabled={cancelState.loading || shipment.status === 'Cancelled'}
//                         >
//                           {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
//                         </MenuItem>
//                       </Menu>
//                     </Stack>
//                   </TableCell>
//                   <TableCell>
//                     <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2">{shipment.status}</Typography>
//                   </TableCell>

//                   <TableCell>
//                     <Typography variant="body2">{shipment.scanDate || shipment.lastUpdate || shipment.lastLocation}</Typography>
//                   </TableCell>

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

//                   <TableCell>
//                     <Typography>{shipment.paymentType}</Typography>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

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

// export default InTransitTable;

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material';

import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import EditIcon from '@mui/icons-material/Edit';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';
//  ADD CLONE ORDER IMPORT
import { cloneOrder, resetCloneOrder } from '../../../api/myOrder/edit-order/cloneOrderSlice';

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

const InTransitTable = ({
  selectedShipments = [],
  handleSelectAll = () => { },
  handleSelectOne = () => { },
  status,
  data
}) => {
  const rows = Array.isArray(data) ? data : [];
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cancelState = useSelector((s) => s.cancelOrder || {});
  //  ADD CLONE ORDER STATE
  const cloneState = useSelector((s) => s.cloneOrder || {});

  //  FIXED: Separate menu for each row
  const [openMenuFor, setOpenMenuFor] = useState({ id: null, anchorEl: null });

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelOrderData, setCancelOrderData] = useState(null);

  //  ADD CLONE DIALOG STATE
  const [cloneDialogOpen, setCloneDialogOpen] = useState(false);
  const [cloneOrderData, setCloneOrderData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success',
    message: ''
  });

  /* ---------- Selection State (page-safe) ---------- */
  const visibleIds = rows.map((r) => r?._id).filter(Boolean);
  const selectedVisibleCount = visibleIds.filter((id) => selectedShipments.includes(id)).length;

  const allChecked =
    visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;

  const indeterminate =
    selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

  /* ---------- Menu Handling ---------- */
  const handleOpenMenu = (e, shipmentId) => {
    e.stopPropagation();
    setOpenMenuFor({ id: shipmentId, anchorEl: e.currentTarget });
  };

  const handleCloseMenu = () => {
    setOpenMenuFor({ id: null, anchorEl: null });
  };

  /* ---------- Handlers ---------- */
  const handleWaybill = (shipment) => {
    const orderId = shipment?._id;
    if (!orderId) {
      setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
      return;
    }
    navigate(`/shipment/waybill?orderIds=${orderId}`);
    handleCloseMenu();
  };

  const handleLabel = (shipment) => {
    if (!shipment?._id) {
      setSnackbar({ open: true, severity: 'error', message: 'Order ID missing' });
      return;
    }
    navigate(`/shipment/label?orderId=${shipment._id}`);
    handleCloseMenu();
  };

  const handleDownloadInvoice = (e, shipments) => {
    e?.stopPropagation?.();
    const shipmentList = Array.isArray(shipments) ? shipments : [shipments];
    navigate('/shipment/invoice', { state: { shipments: shipmentList } });
    handleCloseMenu();
  };

  // ADD: Handle Edit Order
  const handleEditOrder = (e, shipment) => {
    e.stopPropagation();
    console.log('Editing order:', shipment.orderId);

    navigate(`/shipment/order-details/${shipment._id}`, {
      state: { shipment, isEditMode: true }
    });

    handleCloseMenu();
  };

  //  ADD: Handle Clone Order Click
  const handleCloneOrderClick = (e, shipment) => {
    e.stopPropagation();
    console.log('Clone order clicked for:', shipment.orderId);

    setCloneOrderData(shipment);
    setCloneDialogOpen(true);

    handleCloseMenu();
  };

  // ADD: Confirm Clone Handler
  const confirmCloneOrder = () => {
    if (!cloneOrderData?._id) return;

    console.log('Confirming clone for order:', cloneOrderData._id);
    dispatch(cloneOrder({ orderId: cloneOrderData._id }));
  };

  //  ADD: Cancel Clone Handler
  const cancelCloneOrder = () => {
    setCloneDialogOpen(false);
    setCloneOrderData(null);

    if (cloneState.loading) {
      console.log('Clone operation cancelled by user');
    }
  };

  //  ADD: Clone Order Side Effect
  useEffect(() => {
    if (cloneState.success && cloneState.clonedOrderId) {
      setCloneDialogOpen(false);

      const successMsg = cloneState.data?.message || `Order cloned successfully! New Order ID: ${cloneState.clonedOrderId}`;

      setSnackbar({
        open: true,
        severity: 'success',
        message: successMsg
      });

      const resetTimer = setTimeout(() => {
        dispatch(resetCloneOrder());
        setCloneOrderData(null);
      }, 3000);

      return () => clearTimeout(resetTimer);

    } else if (cloneState.error) {
      setCloneDialogOpen(false);

      setSnackbar({
        open: true,
        severity: 'error',
        message: `Failed to clone order: ${cloneState.error}`
      });

      const resetTimer = setTimeout(() => {
        dispatch(resetCloneOrder());
        setCloneOrderData(null);
      }, 3000);

      return () => clearTimeout(resetTimer);
    }
  }, [cloneState, dispatch]);

  const handleCancelOrderClick = (e, shipment) => {
    e.stopPropagation();
    if (!shipment?._id) return;
    setCancelOrderData(shipment);
    setCancelModalOpen(true);
    handleCloseMenu();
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

  /* ---------- Cancel Order Feedback ---------- */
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

  //  ADD: Clone Dialog Component
  const renderCloneDialog = () => (
    <Dialog
      open={cloneDialogOpen}
      onClose={cancelCloneOrder}
      maxWidth="sm"
      fullWidth
      disableEscapeKeyDown={cloneState.loading}
    >
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={1}>
          <ContentCopyIcon />
          <Typography variant="h6">Clone Order</Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          <Typography>
            Are you sure you want to create a copy of this order?
          </Typography>

          <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f9f9f9' }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Order Details to be Cloned:
            </Typography>

            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Order ID:</Typography>
                <Typography variant="body2" fontWeight={500}>
                  {cloneOrderData?.orderId || 'N/A'}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Customer:</Typography>
                <Typography variant="body2">
                  {cloneOrderData?.customerName || cloneOrderData?.delivery?.name || 'N/A'}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Items:</Typography>
                <Typography variant="body2">
                  {cloneOrderData?.itemCount || 1} item(s)
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Amount:</Typography>
                <Typography variant="body2" fontWeight={600}>
                  ₹{cloneOrderData?.totalAmount || cloneOrderData?.grandTotal || 0}
                </Typography>
              </Stack>
            </Stack>
          </Paper>

          {cloneState.loading && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 2 }}>
              <CircularProgress size={24} sx={{ mr: 2 }} />
              <Typography variant="body2">Cloning order, please wait...</Typography>
            </Box>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={cancelCloneOrder}
          disabled={cloneState.loading}
          variant="outlined"
          sx={{ textTransform: 'none' }}
        >
          Cancel
        </Button>
        <Button
          onClick={confirmCloneOrder}
          variant="contained"
          color="primary"
          disabled={cloneState.loading}
          startIcon={
            cloneState.loading ?
              <CircularProgress size={20} /> :
              <ContentCopyIcon />
          }
          sx={{ textTransform: 'none' }}
        >
          {cloneState.loading ? 'Cloning...' : 'Clone Order'}
        </Button>
      </DialogActions>
    </Dialog>
  );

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
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Pickup & Delivery</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Last Scan / Location</TableCell>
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
                const isMenuOpen = openMenuFor.id === id;
                const isBeingCloned = cloneState.loading && cloneOrderData?._id === id;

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
                          navigate(`/shipment/order-details/${id}`)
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
                          onClick={(e) => handleOpenMenu(e, id)}
                          disabled={isBeingCloned}
                        >
                          <MoreVertIcon />
                        </IconButton>

                        <Menu
                          anchorEl={openMenuFor.anchorEl}
                          open={isMenuOpen}
                          onClose={handleCloseMenu}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MenuItem onClick={(e) => handleDownloadInvoice(e, shipment)}>
                            <PictureAsPdfIcon fontSize="small" sx={{ mr: 1.5, color: '#d32f2f' }} />
                            Download Invoice
                          </MenuItem>

                          <MenuItem onClick={() => handleWaybill(shipment)}>
                            <PrintOutlinedIcon fontSize="small" sx={{ mr: 1.5, color: '#1976d2' }} />
                            Print Waybill
                          </MenuItem>

                          {/* EDIT ORDER MENU ITEM */}
                          <MenuItem onClick={(e) => handleEditOrder(e, shipment)}>
                            <EditIcon fontSize="small" sx={{ mr: 1.5, color: '#388e3c' }} />
                            Edit Order
                          </MenuItem>

                          {/* CLONE ORDER MENU ITEM */}
                          <MenuItem
                            onClick={(e) => handleCloneOrderClick(e, shipment)}
                            disabled={cloneState.loading || isBeingCloned}
                          >
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <ContentCopyIcon fontSize="small" sx={{ mr: 1, color: '#6a1b9a' }} />
                              <span>Clone Order</span>
                              {isBeingCloned && (
                                <CircularProgress size={16} sx={{ ml: 1 }} />
                              )}
                            </Stack>
                          </MenuItem>

                          {/* CANCEL ORDER MENU ITEM */}
                          <MenuItem
                            onClick={(e) => handleCancelOrderClick(e, shipment)}
                            sx={{ color: 'error.main' }}
                            disabled={cancelState.loading || shipment.status === 'Cancelled'}
                          >
                            {cancelState.loading && cancelOrderData?._id === id
                              ? 'Cancelling...'
                              : 'Cancel Order'
                            }
                          </MenuItem>
                        </Menu>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <PickupDeliveryCell
                        pickup={shipment.pickup}
                        delivery={shipment.delivery}
                      />
                    </TableCell>

                    <TableCell>{shipment.status}</TableCell>
                    <TableCell>{shipment.lastUpdate || shipment.lastLocation}</TableCell>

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

                    <TableCell>{shipment.paymentType}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/*  ADD CLONE DIALOG */}
      {renderCloneDialog()}

      <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          {cancelOrderData && (
            <>
              <Typography sx={{ mb: 2 }}>
                Are you sure you want to cancel order <b>{cancelOrderData.orderId}</b>?
              </Typography>

              <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1, mb: 3 }}>
                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">Status:</Typography>
                    <Typography variant="body2" fontWeight={600}>{cancelOrderData.status}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">Amount:</Typography>
                    <Typography variant="body2">₹{cancelOrderData.otherDetails?.grandTotal || 'N/A'}</Typography>
                  </Stack>
                </Stack>
              </Box>

              <Typography variant="body2" color="error" sx={{ mb: 3 }}>
                ⚠️ This action cannot be undone.
              </Typography>
            </>
          )}

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setCancelModalOpen(false)}
              disabled={cancelState.loading}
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
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={handleSnackbarClose}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default InTransitTable;