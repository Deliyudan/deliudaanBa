// // // ReadyToShip.jsx
// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Button,
// //   Paper,
// //   TableContainer,
// //   Table,
// //   TableHead,
// //   TableRow,
// //   TableCell,
// //   TableBody,
// //   Stack,
// //   Checkbox,
// //   IconButton,
// //   Menu,
// //   MenuItem,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   Snackbar,
// //   Alert
// // } from '@mui/material';
// // import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// // import MoreVertIcon from '@mui/icons-material/MoreVert';
// // import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
// // import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// // import { useNavigate } from 'react-router-dom';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { fetchManifest } from '../../../api/myOrder/manifestSlice';
// // // cancel order slice (same as NewSaveOrder)
// // import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';

// // const PickupDeliveryCell = ({ pickup, delivery }) => (
// //   <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
// //     <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
// //       <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' }} />
// //       <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
// //       <Box sx={{ width: 10, height: 10, backgroundColor: 'primary.main' }} />
// //     </Box>
// //     <Box>
// //       <Typography sx={{ mb: 0.5, fontWeight: 500 }}>{pickup}</Typography>
// //       <Typography sx={{ color: 'text.secondary' }}>{delivery}</Typography>
// //     </Box>
// //   </Box>
// // );

// // const ReadyToShip = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
// //   const rows = Array.isArray(data) ? data : [];

// //   const [selectedAwb, setSelectedAwb] = useState(null);
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   // global cancel state (from slice)
// //   const cancelState = useSelector((s) => s.cancelOrder || {});

// //   // menu state (anchorEl is per-row because Menu is rendered inside each row)
// //   const [anchorEl, setAnchorEl] = useState(null);
// //   const open = Boolean(anchorEl);

// //   const handleClick = (event) => setAnchorEl(event.currentTarget);
// //   const handleClose = () => setAnchorEl(null);
// //   // fix: ensure handleCloseMenu actually closes the menu
// //   const handleCloseMenu = () => {
// //     setAnchorEl(null);
// //   };

// //   // cancel confirmation modal
// //   const [cancelModalOpen, setCancelModalOpen] = useState(false);
// //   const [cancelOrderData, setCancelOrderData] = useState(null);

// //   // snackbar for success / error
// //   const [snackbar, setSnackbar] = useState({
// //     open: false,
// //     severity: 'success',
// //     message: ''
// //   });

// //   const handleSnackbarClose = (_, reason) => {
// //     if (reason === 'clickaway') return;
// //     setSnackbar((prev) => ({ ...prev, open: false }));
// //   };

// //   const [loadingManifest, setLoadingManifest] = useState(false);

// //   const handleDownloadInvoice = (e, shipment) => {
// //     e?.stopPropagation?.();
// //     handleCloseMenu();
// //     navigate('/shipment/invoice', { state: { shipment } });
// //   };

// //   const handleLabel = (shipment) => {
// //     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
// //     if (!orderId) {
// //       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
// //       return;
// //     }
// //     navigate(`/shipment/label?orderId=${orderId}`);
// //   };

// //   const handleWaybill = (shipment) => {
// //     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
// //     if (!orderId) {
// //       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
// //       return;
// //     }
// //     navigate(`/shipment/waybill?orderId=${orderId}`);
// //   };

// //   // UPDATED: supports both single (shipment) and multi (selectedShipments) manifests
// //   const handleManifest = async (e = null, shipment = null) => {
// //     e?.stopPropagation?.();

// //     // If single shipment passed, use that; else use selectedShipments bulk selection
// //     const ids = shipment
// //       ? [shipment._id || shipment.id || shipment.orderId || shipment.awb].filter(Boolean)
// //       : rows
// //           .filter((r) => selectedShipments.includes(r.awb))
// //           .map((r) => r._id || r.id || r.orderId)
// //           .filter(Boolean);

// //     if (!ids.length) {
// //       setSnackbar({ open: true, severity: 'warning', message: 'Select at least one order!' });
// //       return;
// //     }

// //     try {
// //       setLoadingManifest(true);
// //       // unwrap() will throw on rejected action so we can catch it
// //       await dispatch(fetchManifest({ orderIds: ids })).unwrap();

// //       // success: navigate and pass orderIds so manifest page can use them
// //       navigate('/shipment/manifest', { state: { orderIds: ids } });
// //       handleCloseMenu();
// //     } catch (err) {
// //       const msg = (err && (err.message || err.error)) || 'Failed to generate manifest';
// //       setSnackbar({ open: true, severity: 'error', message: msg });
// //     } finally {
// //       setLoadingManifest(false);
// //     }
// //   };

// //   // navigate to order details by AWB
// //   useEffect(() => {
// //     if (selectedAwb) {
// //       navigate(`/shipment/order-details/${selectedAwb}`, { state: { status, awb: selectedAwb } });
// //     }
// //   }, [selectedAwb, navigate, status]);

// //   // checkbox select all state
// //   const allCount = rows.length;
// //   const selectedCount = selectedShipments.length;
// //   const allChecked = allCount > 0 && selectedCount === allCount;
// //   const indeterminate = selectedCount > 0 && selectedCount < allCount;

// //   // Open cancel confirmation popup
// //   const handleCancelOrderClick = (e, shipment) => {
// //     e.stopPropagation();
// //     handleClose();

// //     if (!shipment?.id) return;

// //     setCancelOrderData(shipment);
// //     setCancelModalOpen(true);
// //   };

// //   // Confirm cancel
// //   const confirmCancelOrder = () => {
// //     if (!cancelOrderData?.id) return;

// //     dispatch(cancelOrder({ orderId: cancelOrderData.id }));
// //     setCancelModalOpen(false);
// //   };

// //   // react to cancelOrder slice changes (success/error)
// //   useEffect(() => {
// //     if (cancelState.success) {
// //       const statusText = cancelState.data?.status;
// //       const refund = cancelState.data?.refundAmount;
// //       const baseMsg = cancelState.message || 'Order cancelled successfully';

// //       const detailsParts = [];
// //       if (statusText) detailsParts.push(`Status: ${statusText}`);
// //       if (refund !== undefined && refund !== null) detailsParts.push(`Refund Amount: ${refund}`);

// //       const fullMsg = detailsParts.length > 0 ? `${baseMsg} | ${detailsParts.join(' | ')}` : baseMsg;

// //       setSnackbar({
// //         open: true,
// //         severity: 'success',
// //         message: fullMsg
// //       });

// //       dispatch(resetCancelOrderState());
// //     } else if (cancelState.error) {
// //       setSnackbar({
// //         open: true,
// //         severity: 'error',
// //         message: cancelState.error || 'Failed to cancel order'
// //       });
// //       dispatch(resetCancelOrderState());
// //     }
// //   }, [cancelState.success, cancelState.data, cancelState.message, cancelState.error, dispatch]);

// //   return (
// //     <>
// //       <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
// //         <Table stickyHeader size="small">
// //           <TableHead>
// //             <TableRow>
// //               <TableCell padding="checkbox">
// //                 <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
// //               </TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Manifest Date</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Details</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Transport Type & Zone</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Product Details</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Company Name</TableCell>
// //               <TableCell sx={{ fontWeight: 'bold' }}>Payment Type</TableCell>
// //             </TableRow>
// //           </TableHead>

// //           <TableBody>
// //             {rows.length === 0 ? (
// //               <TableRow>
// //                 <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
// //                   No records
// //                 </TableCell>
// //               </TableRow>
// //             ) : (
// //               rows.map((shipment) => (
// //                 <TableRow key={shipment.awb || shipment.id}>
// //                   <TableCell padding="checkbox">
// //                     <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
// //                   </TableCell>

// //                   <TableCell>
// //                     <Typography
// //                       onClick={() => setSelectedAwb(shipment.awb)}
// //                       color="primary"
// //                       sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
// //                     >
// //                       {shipment.awb}
// //                     </Typography>
// //                     <Typography variant="body2">{shipment.orderId}</Typography>
// //                   </TableCell>
// //                   <TableCell sx={{ textAlign: 'right' }}>
// //                     <Stack direction="row" spacing={1} justifyContent="flex-end">
// //                       <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
// //                         <PrintOutlinedIcon /> Print Label
// //                       </Button>
// //                       <IconButton
// //                         aria-label="more"
// //                         aria-controls={open ? 'menu-readytoship' : undefined}
// //                         aria-haspopup="true"
// //                         aria-expanded={open ? 'true' : undefined}
// //                         onClick={handleClick}
// //                       >
// //                         <MoreVertIcon />
// //                       </IconButton>

// //                       <Menu id="menu-readytoship" anchorEl={anchorEl} open={open} onClose={handleClose}>
// //                         <MenuItem
// //                           onClick={(e) => {
// //                             handleDownloadInvoice(e, shipment);
// //                             handleCloseMenu();
// //                           }}
// //                         >
// //                           Download Invoice
// //                         </MenuItem>

// //                         <MenuItem
// //                           onClick={(e) => {
// //                             e.stopPropagation();
// //                             handleWaybill(shipment);
// //                             handleCloseMenu();
// //                           }}
// //                         >
// //                           Print Waybill
// //                         </MenuItem>

// //                         <MenuItem onClick={(e) => handleManifest(e, shipment)} disabled={loadingManifest}>
// //                           {loadingManifest ? 'Generating...' : 'Generate Manifest'}
// //                         </MenuItem>

// //                         <MenuItem
// //                           onClick={() => {
// //                             handleCloseMenu(); /* placeholder: implement edit navigation */
// //                           }}
// //                         >
// //                           Edit Order
// //                         </MenuItem>

// //                         <MenuItem
// //                           onClick={() => {
// //                             handleCloseMenu(); /* placeholder: implement clone */
// //                           }}
// //                         >
// //                           Clone Order
// //                         </MenuItem>

// //                         <MenuItem
// //                           onClick={(e) => handleCancelOrderClick(e, shipment)}
// //                           sx={{ color: 'error.main' }}
// //                           disabled={cancelState.loading || shipment.status === 'Cancelled'}
// //                         >
// //                           {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
// //                         </MenuItem>
// //                       </Menu>
// //                     </Stack>
// //                   </TableCell>
// //                   <TableCell>
// //                     <Typography>{shipment.manifestedDate || shipment.createdAt}</Typography>
// //                   </TableCell>

// //                   <TableCell>
// //                     <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
// //                   </TableCell>

// //                   <TableCell>
// //                     <Stack direction="row" alignItems="center" spacing={1}>
// //                       {String(shipment.transport || '').toLowerCase() === 'air' ? (
// //                         <FlightTakeoffIcon color="primary" fontSize="small" />
// //                       ) : (
// //                         <LocalShippingIcon color="action" fontSize="small" />
// //                       )}
// //                       <Typography>{shipment.transport}</Typography>
// //                     </Stack>
// //                   </TableCell>
// //                   <TableCell>
// //                     <Typography sx={{ mb: 0.5 }}>{shipment.product || shipment.productDetails}</Typography>
// //                   </TableCell>

// //                   <TableCell>
// //                     <Typography sx={{ mb: 0.5 }}>{shipment.company || shipment.companyDetails}</Typography>
// //                   </TableCell>

// //                   <TableCell>
// //                     <Typography sx={{ mb: 0.5 }}>{shipment.paymentType}</Typography>
// //                   </TableCell>
// //                 </TableRow>
// //               ))
// //             )}
// //           </TableBody>
// //         </Table>
// //       </TableContainer>

// //       {/* Cancel Confirmation Modal */}
// //       <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
// //         <DialogTitle>Confirm Cancellation</DialogTitle>
// //         <DialogContent>
// //           <Typography sx={{ mb: 2 }}>
// //             Are you sure you want to cancel order <b>{cancelOrderData?.orderId}</b>?
// //           </Typography>

// //           <Stack direction="row" spacing={2} justifyContent="flex-end">
// //             <Button variant="outlined" onClick={() => setCancelModalOpen(false)}>
// //               No, Keep Order
// //             </Button>

// //             <Button variant="contained" color="error" onClick={confirmCancelOrder} disabled={cancelState.loading}>
// //               {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
// //             </Button>
// //           </Stack>
// //         </DialogContent>
// //       </Dialog>

// //       {/* Success / Error Snackbar */}
// //       <Snackbar
// //         open={snackbar.open}
// //         autoHideDuration={4000}
// //         onClose={handleSnackbarClose}
// //         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
// //       >
// //         <Alert onClose={handleSnackbarClose} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
// //           {snackbar.message}
// //         </Alert>
// //       </Snackbar>
// //     </>
// //   );
// // };

// // export default ReadyToShip;

// // // ReadyToShip.jsx
// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Button,
// //   Paper,
// //   TableContainer,
// //   Table,
// //   TableHead,
// //   TableRow,
// //   TableCell,
// //   TableBody,
// //   Stack,
// //   Checkbox,
// //   IconButton,
// //   Menu,
// //   MenuItem,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   Snackbar,
// //   Alert
// // } from '@mui/material';
// // import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// // import MoreVertIcon from '@mui/icons-material/MoreVert';
// // import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
// // import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// // import { useNavigate } from 'react-router-dom';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { fetchManifest } from '../../../api/myOrder/manifestSlice';
// // import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';

// // const PickupDeliveryCell = ({ pickup, delivery }) => (
// //   <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
// //     <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
// //       <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' }} />
// //       <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
// //       <Box sx={{ width: 10, height: 10, backgroundColor: 'primary.main' }} />
// //     </Box>
// //     <Box>
// //       <Typography sx={{ mb: 0.5, fontWeight: 500 }}>{pickup}</Typography>
// //       <Typography sx={{ color: 'text.secondary' }}>{delivery}</Typography>
// //     </Box>
// //   </Box>
// // );

// // const ReadyToShip = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
// //   const rows = Array.isArray(data) ? data : [];

// //   const getOrderId = (shipment) => shipment?._id || shipment?.orderId || shipment?.id;

// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   // global cancel state (from slice)
// //   const cancelState = useSelector((s) => s.cancelOrder || {});

// //   // Per-row menu state (replaces global anchorEl/open to fix shared state issues)
// //   const [openMenuFor, setOpenMenuFor] = useState({ id: null, anchorEl: null });

// //   const handleClick = (event, shipmentId) => {
// //     event.stopPropagation();
// //     setOpenMenuFor({ id: shipmentId, anchorEl: event.currentTarget });
// //   };

// //   const handleCloseMenu = () => setOpenMenuFor({ id: null, anchorEl: null });

// //   // cancel confirmation modal
// //   const [cancelModalOpen, setCancelModalOpen] = useState(false);
// //   const [cancelOrderData, setCancelOrderData] = useState(null);

// //   // snackbar for success / error
// //   const [snackbar, setSnackbar] = useState({
// //     open: false,
// //     severity: 'success',
// //     message: ''
// //   });

// //   const handleSnackbarClose = (_, reason) => {
// //     if (reason === 'clickaway') return;
// //     setSnackbar((prev) => ({ ...prev, open: false }));
// //   };

// //   const [loadingManifest, setLoadingManifest] = useState(false);

// //   const handleDownloadInvoice = (e, shipment) => {
// //     e?.stopPropagation?.();
// //     handleCloseMenu();
// //     navigate('/shipment/invoice', { state: { shipment } });
// //   };

// //   const handleLabel = (shipment) => {
// //     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
// //     if (!orderId) {
// //       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
// //       return;
// //     }
// //     navigate(`/shipment/label?orderId=${orderId}`);
// //   };

// //   const handleWaybill = (shipment) => {
// //     const orderId = shipment?._id || shipment?.id || shipment?.orderId;
// //     if (!orderId) {
// //       setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
// //       return;
// //     }
// //     navigate(`/shipment/waybill?orderId=${orderId}`);
// //   };

// //   // UPDATED: supports both single (shipment) and multi (selectedShipments) manifests
// //   const handleManifest = async (e = null, shipment = null) => {
// //     e?.stopPropagation?.();

// //     const ids = shipment ? [getOrderId(shipment)] : selectedShipments;

// //     if (!ids.length) {
// //       setSnackbar({
// //         open: true,
// //         severity: 'warning',
// //         message: 'Select at least one order!'
// //       });
// //       return;
// //     }

// //     try {
// //       setLoadingManifest(true);
// //       await dispatch(fetchManifest({ orderIds: ids })).unwrap();

// //       navigate('/shipment/manifest', { state: { orderIds: ids } });
// //       handleCloseMenu();
// //     } catch (err) {
// //       setSnackbar({
// //         open: true,
// //         severity: 'error',
// //         message: err?.message || 'Failed to generate manifest'
// //       });
// //     } finally {
// //       setLoadingManifest(false);
// //     }
// //   };

// //   // checkbox select all state
// //   const allCount = rows.length;
// //   const selectedCount = selectedShipments.length;
// //   const allChecked = allCount > 0 && selectedCount === allCount;
// //   const indeterminate = selectedCount > 0 && selectedCount < allCount;

// //   // Open cancel confirmation popup
// //   const handleCancelOrderClick = (e, shipment) => {
// //     e.stopPropagation();
// //     handleCloseMenu();

// //     if (!shipment?.id) return;

// //     setCancelOrderData(shipment);
// //     setCancelModalOpen(true);
// //   };

// //   // Confirm cancel
// //   const confirmCancelOrder = () => {
// //     if (!cancelOrderData?.id) return;

// //     dispatch(cancelOrder({ orderId: cancelOrderData.id }));
// //     setCancelModalOpen(false);
// //   };

// //   // react to cancelOrder slice changes (success/error)
// //   useEffect(() => {
// //     if (cancelState.success) {
// //       const statusText = cancelState.data?.status;
// //       const refund = cancelState.data?.refundAmount;
// //       const baseMsg = cancelState.message || 'Order cancelled successfully';

// //       const detailsParts = [];
// //       if (statusText) detailsParts.push(`Status: ${statusText}`);
// //       if (refund !== undefined && refund !== null) detailsParts.push(`Refund Amount: ${refund}`);

// //       const fullMsg = detailsParts.length > 0 ? `${baseMsg} | ${detailsParts.join(' | ')}` : baseMsg;

// //       setSnackbar({
// //         open: true,
// //         severity: 'success',
// //         message: fullMsg
// //       });

// //       dispatch(resetCancelOrderState());
// //     } else if (cancelState.error) {
// //       setSnackbar({
// //         open: true,
// //         severity: 'error',
// //         message: cancelState.error || 'Failed to cancel order'
// //       });
// //       dispatch(resetCancelOrderState());
// //     }
// //   }, [cancelState.success, cancelState.data, cancelState.message, cancelState.error, dispatch]);

// //   return (
// //     <>
//       // <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//       //   <Table stickyHeader size="small">
//       //     <TableHead>
//       //       <TableRow>
//       //         <TableCell padding="checkbox">
//       //           <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
//       //         </TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Manifest Date</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Details</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Transport Type & Zone</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Product Details</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Company Name</TableCell>
//       //         <TableCell sx={{ fontWeight: 'bold' }}>Payment Type</TableCell>
//       //       </TableRow>
//       //     </TableHead>

//       //     <TableBody>
//       //       {rows.length === 0 ? (
//       //         <TableRow>
//       //           <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
//       //             No records
//       //           </TableCell>
//       //         </TableRow>
//       //       ) : (
//       //         rows.map((shipment) => {
//       //           const shipmentId = shipment.id || shipment.awb || shipment.orderId; // Unique identifier for the row
//       //           const isMenuOpen = openMenuFor.id === shipmentId;
//       //           const orderId = getOrderId(shipment);
//       //           return (
//       //             <TableRow key={orderId}>
//       //               <TableCell padding="checkbox">
//       //                 <Checkbox checked={selectedShipments.includes(orderId)} onChange={() => handleSelectOne(orderId)} />
//       //               </TableCell>

//       //               <TableCell>
//       //                 <Typography
//       //                   onClick={() =>
//       //                     navigate(`/shipment/order-details/${orderId}`, {
//       //                       state: { orderId, status }
//       //                     })
//       //                   }
//       //                   color="primary"
//       //                   sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
//       //                 >
//       //                   {shipment.awb}
//       //                 </Typography>
//       //                 <Typography variant="body2">{shipment.orderId}</Typography>
//       //               </TableCell>
//       //               <TableCell sx={{ textAlign: 'right' }}>
//       //                 <Stack direction="row" spacing={1} justifyContent="flex-end">
//       //                   <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//       //                     <PrintOutlinedIcon /> Print Label
//       //                   </Button>
//       //                   <IconButton
//       //                     aria-label="more"
//       //                     aria-controls={isMenuOpen ? `menu-readytoship-${shipmentId}` : undefined}
//       //                     aria-haspopup="true"
//       //                     aria-expanded={isMenuOpen ? 'true' : undefined}
//       //                     onClick={(e) => handleClick(e, shipmentId)}
//       //                   >
//       //                     <MoreVertIcon />
//       //                   </IconButton>

//       //                   <Menu
//       //                     id={`menu-readytoship-${shipmentId}`}
//       //                     anchorEl={openMenuFor.anchorEl}
//       //                     open={isMenuOpen}
//       //                     onClose={(e) => {
//       //                       e?.stopPropagation?.();
//       //                       handleCloseMenu();
//       //                     }}
//       //                     onClick={(e) => e.stopPropagation()}
//       //                     PaperProps={{ style: { minWidth: 180 } }}
//       //                   >
//       //                     <MenuItem
//       //                       onClick={(e) => {
//       //                         handleDownloadInvoice(e, shipment);
//       //                         handleCloseMenu();
//       //                       }}
//       //                     >
//       //                       Download Invoice
//       //                     </MenuItem>

//       //                     <MenuItem
//       //                       onClick={(e) => {
//       //                         e.stopPropagation();
//       //                         handleWaybill(shipment);
//       //                         handleCloseMenu();
//       //                       }}
//       //                     >
//       //                       Print Waybill
//       //                     </MenuItem>

//       //                     <MenuItem onClick={(e) => handleManifest(e, shipment)} disabled={loadingManifest}>
//       //                       {loadingManifest ? 'Generating...' : 'Generate Manifest'}
//       //                     </MenuItem>

//       //                     <MenuItem
//       //                       onClick={() => {
//       //                         handleCloseMenu(); /* placeholder: implement edit navigation */
//       //                       }}
//       //                     >
//       //                       Edit Order
//       //                     </MenuItem>

//       //                     <MenuItem
//       //                       onClick={() => {
//       //                         handleCloseMenu(); /* placeholder: implement clone */
//       //                       }}
//       //                     >
//       //                       Clone Order
//       //                     </MenuItem>

//       //                     <MenuItem
//       //                       onClick={(e) => handleCancelOrderClick(e, shipment)}
//       //                       sx={{ color: 'error.main' }}
//       //                       disabled={cancelState.loading || shipment.status === 'Cancelled'}
//       //                     >
//       //                       {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
//       //                     </MenuItem>
//       //                   </Menu>
//       //                 </Stack>
//       //               </TableCell>
//       //               <TableCell>
//       //                 <Typography>{shipment.manifestedDate || shipment.createdAt}</Typography>
//       //               </TableCell>

//       //               <TableCell>
//       //                 <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//       //               </TableCell>

//       //               <TableCell>
//       //                 <Stack direction="row" alignItems="center" spacing={1}>
//       //                   {String(shipment.transport || '').toLowerCase() === 'air' ? (
//       //                     <FlightTakeoffIcon color="primary" fontSize="small" />
//       //                   ) : (
//       //                     <LocalShippingIcon color="action" fontSize="small" />
//       //                   )}
//       //                   <Typography>{shipment.transport}</Typography>
//       //                 </Stack>
//       //               </TableCell>
//       //               <TableCell>
//       //                 <Typography sx={{ mb: 0.5 }}>{shipment.product || shipment.productDetails}</Typography>
//       //               </TableCell>

//       //               <TableCell>
//       //                 <Typography sx={{ mb: 0.5 }}>{shipment.company || shipment.companyDetails}</Typography>
//       //               </TableCell>

//       //               <TableCell>
//       //                 <Typography sx={{ mb: 0.5 }}>{shipment.paymentType}</Typography>
//       //               </TableCell>
//       //             </TableRow>
//       //           );
//       //         })
//       //       )}
//       //     </TableBody>
//       //   </Table>
//       // </TableContainer>

// //       {/* Cancel Confirmation Modal */}
// //       <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
// //         <DialogTitle>Confirm Cancellation</DialogTitle>
// //         <DialogContent>
// //           <Typography sx={{ mb: 2 }}>
// //             Are you sure you want to cancel order <b>{cancelOrderData?.orderId}</b>?
// //           </Typography>

// //           <Stack direction="row" spacing={2} justifyContent="flex-end">
// //             <Button variant="outlined" onClick={() => setCancelModalOpen(false)}>
// //               No, Keep Order
// //             </Button>

// //             <Button variant="contained" color="error" onClick={confirmCancelOrder} disabled={cancelState.loading}>
// //               {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
// //             </Button>
// //           </Stack>
// //         </DialogContent>
// //       </Dialog>

// //       {/* Success / Error Snackbar */}
// //       <Snackbar
// //         open={snackbar.open}
// //         autoHideDuration={4000}
// //         onClose={handleSnackbarClose}
// //         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
// //       >
// //         <Alert onClose={handleSnackbarClose} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
// //           {snackbar.message}
// //         </Alert>
// //       </Snackbar>
// //     </>
// //   );
// // };

// // export default ReadyToShip;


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

// import { fetchManifest } from '../../../api/myOrder/manifestSlice';
// import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';

// /* ---------- Pickup / Delivery Cell ---------- */
// const PickupDeliveryCell = ({ pickup, delivery }) => (
//   <Box sx={{ display: 'flex', gap: 1 }}>
//     <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
//       <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.main' }} />
//       <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
//       <Box sx={{ width: 10, height: 10, bgcolor: 'primary.main' }} />
//     </Box>
//     <Box>
//       <Typography fontWeight={500}>{pickup}</Typography>
//       <Typography color="text.secondary">{delivery}</Typography>
//     </Box>
//   </Box>
// );

// /* ================= READY TO SHIP ================= */
// const ReadyToShip = ({
//   selectedShipments = [], // array of Mongo _id
//   handleSelectAll = () => {},
//   handleSelectOne = () => {},
//   status,
//   data = []
// }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const cancelState = useSelector((s) => s.cancelOrder || {});

//   const [menuState, setMenuState] = useState({ id: null, anchorEl: null });
//   const [cancelDialog, setCancelDialog] = useState({ open: false, shipment: null });
//   const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });
//   const [loadingManifest, setLoadingManifest] = useState(false);

//   const rows = Array.isArray(data) ? data : [];

//   const allRowIds = rows.map((r) => r._id).filter(Boolean);
//   const allChecked = allRowIds.length > 0 && allRowIds.every((id) => selectedShipments.includes(id));
//   const indeterminate = selectedShipments.length > 0 && !allChecked;

//   const openMenu = (e, id) => {
//     e.stopPropagation();
//     setMenuState({ id, anchorEl: e.currentTarget });
//   };

//   const closeMenu = () => setMenuState({ id: null, anchorEl: null });

//   const handleLabel = (shipment) => {
//     if (!shipment?._id) return;
//     navigate(`/shipment/label?orderId=${shipment._id}`);
//   };

//   const handleWaybill = (shipment) => {
//     if (!shipment?._id) return;
//     navigate(`/shipment/waybill?orderId=${shipment._id}`);
//   };

//   const handleManifest = async (e, shipment) => {
//     e.stopPropagation();
//     const ids = shipment ? [shipment._id] : selectedShipments;
//     if (!ids.length) return;

//     try {
//       setLoadingManifest(true);
//       await dispatch(fetchManifest({ orderIds: ids })).unwrap();
//       navigate('/shipment/manifest', { state: { orderIds: ids } });
//     } catch {
//       setSnackbar({ open: true, severity: 'error', message: 'Manifest failed' });
//     } finally {
//       setLoadingManifest(false);
//       closeMenu();
//     }
//   };

//   const confirmCancel = () => {
//     if (!cancelDialog.shipment?._id) return;
//     dispatch(cancelOrder({ orderId: cancelDialog.shipment._id }));
//     setCancelDialog({ open: false, shipment: null });
//   };

//   useEffect(() => {
//     if (cancelState.success) {
//       setSnackbar({ open: true, severity: 'success', message: 'Order cancelled successfully' });
//       dispatch(resetCancelOrderState());
//     }
//     if (cancelState.error) {
//       setSnackbar({ open: true, severity: 'error', message: cancelState.error });
//       dispatch(resetCancelOrderState());
//     }
//   }, [cancelState, dispatch]);

//   return (
//     <>
//       <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
//         <Table size="small" stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell padding="checkbox">
//                 <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={(e) => handleSelectAll(e.target.checked)} />
//               </TableCell>
//               <TableCell>AWB / Order</TableCell>
//               <TableCell align="right">Action</TableCell>
//               <TableCell>Pickup / Delivery</TableCell>
//               <TableCell>Transport</TableCell>
//               <TableCell>Payment</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {rows.map((shipment) => (
//               <TableRow key={shipment._id}>
//                 <TableCell padding="checkbox">
//                   <Checkbox checked={selectedShipments.includes(shipment._id)} onChange={() => handleSelectOne(shipment._id)} />
//                 </TableCell>

//                 <TableCell>
//                   <Typography
//                     color="primary"
//                     sx={{ cursor: 'pointer', fontWeight: 600 }}
//                     onClick={() => navigate(`/shipment/order-details/${shipment._id}`)}
//                   >
//                     {shipment.awb}
//                   </Typography>
//                   <Typography variant="body2">{shipment.orderId}</Typography>
//                 </TableCell>

//                 <TableCell align="right">
//                   <Stack direction="row" spacing={1} justifyContent="flex-end">
//                     <Button size="small" variant="outlined" onClick={() => handleLabel(shipment)}>
//                       <PrintOutlinedIcon fontSize="small" /> Label
//                     </Button>

//                     <IconButton onClick={(e) => openMenu(e, shipment._id)}>
//                       <MoreVertIcon />
//                     </IconButton>

//                     <Menu
//                       anchorEl={menuState.anchorEl}
//                       open={menuState.id === shipment._id}
//                       onClose={closeMenu}
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       <MenuItem onClick={(e) => handleWaybill(shipment)}>Print Waybill</MenuItem>
//                       <MenuItem onClick={(e) => handleManifest(e, shipment)}>
//                         {loadingManifest ? 'Generating…' : 'Generate Manifest'}
//                       </MenuItem>
//                       <MenuItem
//                         sx={{ color: 'error.main' }}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setCancelDialog({ open: true, shipment });
//                           closeMenu();
//                         }}
//                       >
//                         Cancel Order
//                       </MenuItem>
//                     </Menu>
//                   </Stack>
//                 </TableCell>

//                 <TableCell>
//                   <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                 </TableCell>

//                 <TableCell>
//                   <Stack direction="row" spacing={1} alignItems="center">
//                     {shipment.transport === 'air' ? <FlightTakeoffIcon /> : <LocalShippingIcon />}
//                     <Typography>{shipment.transport}</Typography>
//                   </Stack>
//                 </TableCell>

//                 <TableCell>{shipment.paymentType}</TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Cancel Dialog */}
//       <Dialog open={cancelDialog.open} onClose={() => setCancelDialog({ open: false, shipment: null })}>
//         <DialogTitle>Confirm Cancellation</DialogTitle>
//         <DialogContent>
//           <Stack direction="row" spacing={2} justifyContent="flex-end">
//             <Button onClick={() => setCancelDialog({ open: false, shipment: null })}>No</Button>
//             <Button color="error" variant="contained" onClick={confirmCancel}>
//               Cancel Order
//             </Button>
//           </Stack>
//         </DialogContent>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar((p) => ({ ...p, open: false }))}>
//         <Alert severity={snackbar.severity} variant="filled">
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default ReadyToShip;





// import React, { useState, useEffect } from 'react';
// import {
//     Box, Typography, Button, TextField, Grid, Popover,
//     List, ListItemButton, Paper, Autocomplete, Checkbox,
//     FormControl, InputLabel, Select, MenuItem, ListItemIcon,
//     ListItemText, OutlinedInput, TableContainer, Table, TableHead,
//     TableRow, TableCell, TableBody, Chip, Stack, Fab,
//     InputAdornment, Menu, Pagination, IconButton
// } from '@mui/material';
// import SearchIcon from '@mui/icons-material/Search';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
// import HelpCenterOutlinedIcon from '@mui/icons-material/HelpCenterOutlined';
// import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
// import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
// import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
// import AssignmentReturnedOutlinedIcon from '@mui/icons-material/AssignmentReturnedOutlined';
// import MoreVertIcon from '@mui/icons-material/MoreVert'; // The three-dot icon
// import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import { useNavigate } from "react-router-dom";
// // This is sample data for each shipment state to make the tables functional.
// export const ReadyForPickupData = [
//     { awb: 'AWB123456789', orderId: 'ORD-A-001', manifestedDate: '23-08-2023', manifestedTime: '10:30 AM', pickup: 'Mumbai', delivery: 'Bangalore', zone: 'A', transport: 'Air', payment: 'COD' },
//     { awb: 'AWB987654321', orderId: 'ORD-A-002', manifestedDate: '23-08-2023', manifestedTime: '11:00 AM', pickup: 'Delhi', delivery: 'Hyderabad', zone: 'B', transport: 'Road', payment: 'Prepaid' },
// ];

// const ReadyForPickup = ({ selectedShipments, handleSelectAll, handleSelectOne }) => {
//     //  State to hold AWB to navigate
//     const [selectedAwb, setSelectedAwb] = useState(null);
//     //  Navigation
//     const navigate = useNavigate();

//     useEffect(() => {
//         if (selectedAwb) {
//             navigate(`/shipment/order-details/${selectedAwb}`, {
//                 state: { status, awb: selectedAwb }
//             });
//         }
//     }, [selectedAwb, navigate, status]);

//     const [anchorEl, setAnchorEl] = React.useState(null);
//     const open = Boolean(anchorEl);
//     const handleClick = (event) => {
//         setAnchorEl(event.currentTarget);
//     };
//     const handleClose = () => {
//         setAnchorEl(null);
//     };
//     // Add this component inside your file (before ReadyToShip component)
//     const PickupDeliveryCell = ({ pickup, delivery }) => {
//         return (
//             <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
//                 {/* Left timeline */}
//                 <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 0.5 }}>
//                     {/* Circle */}
//                     <Box
//                         sx={{
//                             width: 10,
//                             height: 10,
//                             borderRadius: "50%",
//                             backgroundColor: "primary.main",
//                         }}
//                     />
//                     {/* Dashed Line (short, between pickup & delivery) */}
//                     <Box
//                         sx={{
//                             width: 2,
//                             height: 16,   // fixed height to align between texts
//                             borderLeft: "2px dashed #666",
//                             my: 0.5,
//                         }}
//                     />
//                     {/* Square */}
//                     <Box
//                         sx={{
//                             width: 10,
//                             height: 10,
//                             backgroundColor: "primary.main",
//                         }}
//                     />
//                 </Box>

//                 {/* Right side text */}
//                 <Box>
//                     <Typography sx={{ mb: 0.5, fontWeight: 500 }}>
//                         {pickup}
//                     </Typography>
//                     <Typography sx={{ color: "text.secondary" }}>
//                         {delivery}
//                     </Typography>
//                 </Box>
//             </Box>
//         );
//     };
//     return (
//         <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//             <Table stickyHeader>
//                 <TableHead>
//                     <TableRow>
//                         <TableCell>
//                             <Checkbox
//                                 checked={selectedShipments.length === ReadyForPickupData.length}
//                                 indeterminate={selectedShipments.length > 0 && selectedShipments.length < ReadyForPickupData.length}
//                                 onChange={handleSelectAll}
//                             />
//                         </TableCell>
//                         <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
//                         <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
//                         <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Address</TableCell>
//                         <TableCell sx={{ fontWeight: 'bold' }}>Transport Mode</TableCell>
//                         <TableCell sx={{ fontWeight: 'bold' }}>Payment Mode</TableCell>
//                         <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
//                     </TableRow>
//                 </TableHead>
//                 <TableBody>
//                     {ReadyForPickupData.map((shipment) => (
//                         <TableRow key={shipment.awb}>
//                             <TableCell>
//                                 <Checkbox
//                                     checked={selectedShipments.includes(shipment.awb)}
//                                     onChange={() => handleSelectOne(shipment.awb)}
//                                 />
//                             </TableCell>
//                             <TableCell>
//                                 <Typography onClick={() => setSelectedAwb(shipment.awb)} color="primary" sx={{ cursor: "pointer", fontWeight: 'bold', mb: 0.5 }}>{shipment.awb}</Typography>
//                                 <Typography variant="body2" >{shipment.orderId}</Typography>
//                             </TableCell>
//                             <TableCell>
//                                 <Typography variant="body2">{shipment.manifestedDate}</Typography>
//                                 <Typography variant="body2" color="text.secondary">{shipment.manifestedTime}</Typography>
//                             </TableCell>
//                             <TableCell>
//                                 <PickupDeliveryCell
//                                     pickup={shipment.pickup}
//                                     delivery={shipment.delivery}
//                                 />
//                             </TableCell>
//                             <TableCell>
//                                 <Stack direction="row" alignItems="center" spacing={1}>
//                                     {shipment.transport === 'Air' ? (
//                                         <FlightTakeoffIcon color="primary" fontSize="small" />
//                                     ) : (
//                                         <LocalShippingIcon color="action" fontSize="small" />
//                                     )}
//                                     <Typography>{shipment.transport}</Typography>
//                                 </Stack>
//                             </TableCell>
//                             <TableCell>{shipment.payment}</TableCell>
//                             <TableCell sx={{ textAlign: 'right' }}>
//                                 <Stack direction="row" spacing={1} justifyContent="flex-end">
//                                     <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//                                         <PrintOutlinedIcon />  Print Lable
//                                     </Button>
//                                     <IconButton
//                                         aria-label="more"
//                                         aria-controls={open ? 'basic-menu' : undefined}
//                                         aria-haspopup="true"
//                                         aria-expanded={open ? 'true' : undefined}
//                                         onClick={handleClick}
//                                     >
//                                         <MoreVertIcon />
//                                     </IconButton>
//                                     <Menu
//                                         id="basic-menu"
//                                         anchorEl={anchorEl}
//                                         open={open}
//                                         onClose={handleClose}
//                                         MenuListProps={{
//                                             'aria-labelledby': 'basic-button',
//                                         }}
//                                     >
//                                         <MenuItem onClick={handleClose}>Download Invoice</MenuItem>
//                                         <MenuItem onClick={handleClose}>Edit Order</MenuItem>
//                                         {/* Add a divider similar to your image */}
//                                         <MenuItem onClick={handleClose}>Clone Order</MenuItem>
//                                         <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>Cancel Order</MenuItem>
//                                     </Menu>
//                                 </Stack>
//                             </TableCell>
//                         </TableRow>
//                     ))}
//                 </TableBody>
//             </Table>
//         </TableContainer>
//     )
// };

// export default ReadyForPickup

// ReadyForPickup.jsx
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
//   MenuItem
// } from '@mui/material';
// import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import { useNavigate } from 'react-router-dom';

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

// const ReadyForPickup = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
//   const rows = Array.isArray(data) ? data : [];
//   const [selectedAwb, setSelectedAwb] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (selectedAwb) {
//       navigate(`/shipment/order-details/${selectedAwb}`, { state: { status, awb: selectedAwb } });
//     }
//   }, [selectedAwb, navigate, status]);

//   const [anchorEl, setAnchorEl] = useState(null);
//   const open = Boolean(anchorEl);
//   const handleClick = (event) => setAnchorEl(event.currentTarget);
//   const handleClose = () => setAnchorEl(null);

//   const allCount = rows.length;
//   const selectedCount = selectedShipments.length;
//   const allChecked = allCount > 0 && selectedCount === allCount;
//   const indeterminate = selectedCount > 0 && selectedCount < allCount;

//   return (
//     <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//       <Table stickyHeader size="small">
//         <TableHead>
//           <TableRow>
//             <TableCell padding="checkbox">
//               <Checkbox checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
//             </TableCell>
//             <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
//             <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
//             <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery Address</TableCell>
//             <TableCell sx={{ fontWeight: 'bold' }}>Transport Mode</TableCell>
//             <TableCell sx={{ fontWeight: 'bold' }}>Payment Mode</TableCell>
//             <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>Action</TableCell>
//           </TableRow>
//         </TableHead>

//         <TableBody>
//           {rows.length === 0 ? (
//             <TableRow>
//               <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
//                 No records
//               </TableCell>
//             </TableRow>
//           ) : (
//             rows.map((shipment) => (
//               <TableRow key={shipment.awb || shipment.id}>
//                 <TableCell padding="checkbox">
//                   <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
//                 </TableCell>

//                 <TableCell>
//                   <Typography
//                     onClick={() => setSelectedAwb(shipment.awb)}
//                     color="primary"
//                     sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
//                   >
//                     {shipment.awb}
//                   </Typography>
//                   <Typography variant="body2">{shipment.orderId}</Typography>
//                 </TableCell>

//                 <TableCell>
//                   <Typography variant="body2">{shipment.manifestedDate || shipment.createdAt}</Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {shipment.manifestedTime}
//                   </Typography>
//                 </TableCell>

//                 <TableCell>
//                   <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                 </TableCell>

//                 <TableCell>
//                   <Stack direction="row" alignItems="center" spacing={1}>
//                     {String(shipment.transport || '').toLowerCase() === 'air' ? (
//                       <FlightTakeoffIcon color="primary" fontSize="small" />
//                     ) : (
//                       <LocalShippingIcon color="action" fontSize="small" />
//                     )}
//                     <Typography>{shipment.transport}</Typography>
//                   </Stack>
//                 </TableCell>

//                 <TableCell>{shipment.payment || shipment.paymentType}</TableCell>

//                 <TableCell sx={{ textAlign: 'right' }}>
//                   <Stack direction="row" spacing={1} justifyContent="flex-end">
//                     <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//                       <PrintOutlinedIcon /> Print Label
//                     </Button>
//                     <IconButton
//                       aria-controls={open ? 'menu-readyforpickup' : undefined}
//                       aria-haspopup="true"
//                       aria-expanded={open ? 'true' : undefined}
//                       onClick={handleClick}
//                     >
//                       <MoreVertIcon />
//                     </IconButton>
//                     <Menu id="menu-readyforpickup" anchorEl={anchorEl} open={open} onClose={handleClose}>
//                       <MenuItem onClick={handleClose}>Download Invoice</MenuItem>
//                       <MenuItem onClick={handleClose}>Edit Order</MenuItem>
//                       <MenuItem onClick={handleClose}>Clone Order</MenuItem>
//                       <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>
//                         Cancel Order
//                       </MenuItem>
//                     </Menu>
//                   </Stack>
//                 </TableCell>
//               </TableRow>
//             ))
//           )}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// };

// export default ReadyForPickup;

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

import { fetchManifest } from '../../../api/myOrder/manifestSlice';
import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';
//  ADD CLONE ORDER IMPORT
import { cloneOrder, resetCloneOrder } from '../../../api/myOrder/edit-order/cloneOrderSlice';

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

const ReadyToShip = ({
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

  const [loadingManifest, setLoadingManifest] = useState(false);

  const handleOpenMenu = (e, shipmentId) => {
    e.stopPropagation();
    setOpenMenuFor({ id: shipmentId, anchorEl: e.currentTarget });
  };

  const handleCloseMenu = () => {
    setOpenMenuFor({ id: null, anchorEl: null });
  };

  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  //  ADD: Handle Edit Order
  const handleEditOrder = (e, shipment) => {
    e.stopPropagation();
    console.log('Editing order:', shipment.orderId);

    // Navigate to edit page with shipment data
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

  //  ADD: Confirm Clone Handler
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

    if (!shipment._id) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: 'Order ID not found'
      });
      handleCloseMenu();
      return;
    }

    setCancelOrderData(shipment);
    setCancelModalOpen(true);
    handleCloseMenu();
  };

  const confirmCancelOrder = () => {
    if (!cancelOrderData?._id) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: 'Order ID not found'
      });
      return;
    }

    dispatch(cancelOrder({ orderId: cancelOrderData._id }));
    setCancelModalOpen(false);
  };

  useEffect(() => {
    if (cancelState.success) {
      const successMsg = cancelState.message || 'Order cancelled successfully!';

      setSnackbar({
        open: true,
        severity: 'success',
        message: successMsg
      });

      dispatch(resetCancelOrderState());
    }

    if (cancelState.error) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: cancelState.error
      });
      dispatch(resetCancelOrderState());
    }
  }, [cancelState.success, cancelState.error, cancelState.message, dispatch]);

  const handleDownloadInvoice = (e, shipments) => {
    e?.stopPropagation?.();


    const shipmentList = Array.isArray(shipments)
      ? shipments
      : [shipments];

    navigate('/shipment/invoice', {
      state: { shipments: shipmentList }
    });
  };


  const handleLabel = (shipment) => {
    const orderId = shipment?._id;
    if (!orderId) return;
    navigate(`/shipment/label?orderId=${orderId}`);
    handleCloseMenu();
  };

  const handleWaybill = (shipment) => {
    const orderId = shipment?._id;
    if (!orderId) return;
    navigate(`/shipment/waybill?orderIds=${orderId}`);
    handleCloseMenu();
  };

  const handleManifest = async (shipment = null) => {
    const ids = shipment
      ? [shipment._id]
      : selectedShipments;

    if (!ids.length) {
      setSnackbar({
        open: true,
        severity: 'warning',
        message: 'Select at least one order!'
      });
      return;
    }

    try {
      setLoadingManifest(true);
      await dispatch(fetchManifest({ orderIds: ids })).unwrap();
      navigate('/shipment/manifest');
    } catch (err) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: 'Failed to generate manifest'
      });
    } finally {
      setLoadingManifest(false);
      handleCloseMenu();
    }
  };

  const visibleIds = rows.map(r => r._id);
  const selectedVisibleCount = selectedShipments.filter(id => visibleIds.includes(id)).length;
  const allChecked = visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const indeterminate = selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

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
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>AWB and Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Pickup and Delivery</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Transport Mode</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Payment Mode</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                  No records
                </TableCell>
              </TableRow>
            ) : (
              rows.map((shipment) => {
                const isMenuOpen = openMenuFor.id === shipment._id;
                const isBeingCloned = cloneState.loading && cloneOrderData?._id === shipment._id;

                return (
                  <TableRow key={shipment._id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selectedShipments.includes(shipment._id)}
                        onChange={() => handleSelectOne(shipment._id)}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography
                        onClick={() => navigate(`/shipment/order-details/${shipment._id}`)}
                        color="primary"
                        sx={{ cursor: 'pointer', fontWeight: 600, mb: 0.5 }}
                      >
                        {shipment.awb}
                      </Typography>
                      <Typography variant="body2">
                        {shipment.orderId || shipment.orderDetails?.orderId || 'N/A'}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ textAlign: 'right' }}>
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          onClick={() => handleLabel(shipment)}
                          variant="outlined"
                          size="small"
                          sx={{ whiteSpace: 'nowrap' }}
                        >
                          <PrintOutlinedIcon /> Print Label
                        </Button>

                        <IconButton
                          onClick={(e) => handleOpenMenu(e, shipment._id)}
                          disabled={isBeingCloned}
                        >
                          <MoreVertIcon />
                        </IconButton>

                        <Menu
                          anchorEl={openMenuFor.anchorEl}
                          open={isMenuOpen}
                          onClose={handleCloseMenu}
                          onClick={(e) => e.stopPropagation()}
                          PaperProps={{ style: { minWidth: 180 } }}
                        >
                          <MenuItem onClick={(e) => handleDownloadInvoice(e, shipment)}>
                            <PictureAsPdfIcon fontSize="small" sx={{ mr: 1.5, color: '#d32f2f' }} />
                            Download Invoice
                          </MenuItem>
                          <MenuItem onClick={() => handleWaybill(shipment)}>
                            <PrintOutlinedIcon fontSize="small" sx={{ mr: 1.5, color: '#1976d2' }} />
                            Print Waybill
                          </MenuItem>
                          <MenuItem onClick={() => handleManifest(shipment)} disabled={loadingManifest}>
                            {loadingManifest ? 'Generating...' : 'Generate Manifest'}
                          </MenuItem>

                          {/*  EDIT ORDER MENU ITEM */}
                          <MenuItem onClick={(e) => handleEditOrder(e, shipment)}>
                            <EditIcon fontSize="small" sx={{ mr: 1.5, color: '#388e3c' }} />
                            Edit Order
                          </MenuItem>

                          {/*  CLONE ORDER MENU ITEM */}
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
                            {cancelState.loading && cancelOrderData?._id === shipment._id
                              ? 'Cancelling...'
                              : 'Cancel Order'
                            }
                          </MenuItem>
                        </Menu>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography>
                        {shipment.manifestedDate || shipment.createdAt}
                      </Typography>
                      {shipment.manifestedTime && (
                        <Typography variant="body2" color="text.secondary">
                          {shipment.manifestedTime}
                        </Typography>
                      )}
                    </TableCell>

                    <TableCell>
                      <PickupDeliveryCell
                        pickup={shipment.pickup}
                        delivery={shipment.delivery}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        {String(shipment.transport || '').toLowerCase() === 'air' ? (
                          <FlightTakeoffIcon color="primary" fontSize="small" />
                        ) : (
                          <LocalShippingIcon color="action" fontSize="small" />
                        )}
                        <Typography>{shipment.transport}</Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography>
                        {shipment.payment || shipment.paymentType}
                      </Typography>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/*  ADD CLONE DIALOG */}
      {renderCloneDialog()}

      <Dialog
        open={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          {cancelOrderData && (
            <>
              <Typography sx={{ mb: 2 }}>
                Are you sure you want to cancel order <b>{cancelOrderData.orderId || cancelOrderData.orderDetails?.orderId}</b>?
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
              onClick={() => setCancelModalOpen(false)}
              disabled={cancelState.loading}
              variant="outlined"
            >
              No, Keep Order
            </Button>

            <Button
              onClick={confirmCancelOrder}
              color="error"
              variant="contained"
              disabled={cancelState.loading}
            >
              {cancelState.loading ? 'Cancelling...' : 'Yes, Cancel Order'}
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
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ReadyToShip;