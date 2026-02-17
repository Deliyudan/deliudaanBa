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
// import CloseIcon from '@mui/icons-material/Close';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';
// import ShipNow from '../ShipmentStates/Orders/ShipNow';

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

// const AllShipmentsTable = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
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

//   // 🔹 ShipNow modal state (same pattern as NewSaveOrderTable)
//   const [shipModalOpen, setShipModalOpen] = useState(false);
//   const [shipModalShipment, setShipModalShipment] = useState(null);
//   const [forceFetchKey, setForceFetchKey] = useState(null);

//   // navigate to order details by AWB
//   useEffect(() => {
//     if (selectedAwb) {
//       navigate(`/shipment/order-details/${selectedAwb}`, {
//         state: { status: status || menuShipment?.status, awb: selectedAwb }
//       });
//     }
//   }, [selectedAwb, navigate, status, menuShipment]);


  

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
//     handleCloseMenu();
//     navigate('/shipment/invoice', { state: { shipment } });
//   };

//   const handleLabel = (shipment) => {
//     const orderId = shipment?._id || shipment?.id || shipment?.orderId;

//     if (!orderId) return alert('OrderId Missing');

//     navigate(`/shipment/label?orderId=${orderId}`);
//   };

//   // 🔹 Ship Now handler (for NewSaveOrder rows)
//   const handleShipNow = (shipment, e) => {
//     e?.stopPropagation?.();
//     setShipModalShipment(shipment);
//     setForceFetchKey(Date.now());
//     setShipModalOpen(true);
//   };

//   const closeShipModal = () => {
//     setShipModalOpen(false);
//     setShipModalShipment(null);
//     setForceFetchKey(null);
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

//   // react to cancelOrder slice changes (success/error)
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

//   // --- NEW handlers for Waybill & Manifest used by All Shipments row/menu
//   const handleWaybill = (e, shipment) => {
//     e?.stopPropagation?.();
//     handleCloseMenu();
//     const orderId = shipment?._id || shipment?.id || shipment?.orderId || shipment?.awb;
//     if (!orderId) return alert('Order/AWB Missing for waybill');
//     navigate(`/shipment/waybill?orderId=${orderId}`);
//   };

//   const handleManifest = (e, shipment) => {
//     e?.stopPropagation?.();
//     handleCloseMenu();

//     const awbs = Array.isArray(selectedShipments) && selectedShipments.length > 0 ? selectedShipments : shipment?.awb ? [shipment.awb] : [];

//     if (awbs.length === 0) return alert('No AWB(s) available to generate manifest');

//     navigate('/shipment/manifest', { state: { awbs } });
//   };

//   // helper: normalize status string
//   const normalizeStatus = (shipment) => {
//     const raw = (shipment?.status || shipment?.currentStatus || '').toString();
//     return raw.trim().toLowerCase();
//   };

//   // which statuses map to groups
//   const isNewSaveOrder = (s) => s === 'newsaveorder' || s === 'new_save_order';
//   const isReadyToShip = (s) => ['readytoship', 'ready_to_ship', 'ready to ship'].includes(s);
//   const isReadyForPickup = (s) => ['readyforpickup', 'ready_for_pickup', 'ready for pickup'].includes(s);
//   const isInTransit = (s) => ['intransit', 'in-transit', 'in transit'].includes(s);
//   const isRtoInTransit = (s) => ['rto in-transit', 'rtoin-transit', 'rtointransit', 'rto in transit'].includes(s);
//   const isOutputDelivery = (s) =>
//     ['outputdelivery', 'output delivery', 'outfordelivery', 'out for delivery', 'outfordeliverytable'].includes(s);
//   const isDelivered = (s) => ['delivered', 'deliveredsuccess'].includes(s);

//   // Build menu items per-status (returns array of { key, label, handler })
//   const getMenuItemsForStatus = (shipment) => {
//     const s = normalizeStatus(shipment);

//     // New Save Order: Edit, Clone, Cancel
//     if (isNewSaveOrder(s)) {
//       return [
//         { key: 'invoice', label: 'Download Invoice', handler: (e) => handleDownloadInvoice(e, shipment) },
//         {
//           key: 'edit',
//           label: 'Edit Order',
//           handler: () => {
//             handleCloseMenu(); /* implement edit nav if any */
//           }
//         },
//         {
//           key: 'clone',
//           label: 'Clone Order',
//           handler: () => {
//             handleCloseMenu(); /* implement clone */
//           }
//         },
//         { key: 'cancel', label: 'Cancel Order', handler: (e) => handleCancelOrderClick(e, shipment), danger: true }
//       ];
//     }

//     // ReadyToShip / ReadyForPickup: Invoice, Waybill, Manifest, Edit, Clone, Cancel
//     if (isReadyToShip(s) || isReadyForPickup(s)) {
//       return [
//         { key: 'invoice', label: 'Download Invoice', handler: (e) => handleDownloadInvoice(e, shipment) },
//         { key: 'waybill', label: 'Print Waybill', handler: (e) => handleWaybill(e, shipment) },
//         { key: 'manifest', label: 'Generate Manifest', handler: (e) => handleManifest(e, shipment) },
//         {
//           key: 'edit',
//           label: 'Edit Order',
//           handler: () => {
//             handleCloseMenu(); /* implement edit nav if any */
//           }
//         },
//         {
//           key: 'clone',
//           label: 'Clone Order',
//           handler: () => {
//             handleCloseMenu(); /* implement clone */
//           }
//         },
//         { key: 'cancel', label: 'Cancel Order', handler: (e) => handleCancelOrderClick(e, shipment), danger: true }
//       ];
//     }

//     // In Transit / RTO In-Transit / Output Delivery: Invoice, Waybill, Edit, Clone, Cancel
//     if (isInTransit(s) || isRtoInTransit(s) || isOutputDelivery(s)) {
//       return [
//         { key: 'invoice', label: 'Download Invoice', handler: (e) => handleDownloadInvoice(e, shipment) },
//         { key: 'waybill', label: 'Print Waybill', handler: (e) => handleWaybill(e, shipment) },
//         {
//           key: 'edit',
//           label: 'Edit Order',
//           handler: () => {
//             handleCloseMenu(); /* implement edit nav if any */
//           }
//         },
//         {
//           key: 'clone',
//           label: 'Clone Order',
//           handler: () => {
//             handleCloseMenu(); /* implement clone */
//           }
//         },
//         { key: 'cancel', label: 'Cancel Order', handler: (e) => handleCancelOrderClick(e, shipment), danger: true }
//       ];
//     }

//     // Delivered: Invoice, Edit, Clone (no cancel)
//     if (isDelivered(s)) {
//       return [
//         { key: 'invoice', label: 'Download Invoice', handler: (e) => handleDownloadInvoice(e, shipment) },
//         {
//           key: 'edit',
//           label: 'Edit Order',
//           handler: () => {
//             handleCloseMenu(); /* implement edit nav if any */
//           }
//         },
//         {
//           key: 'clone',
//           label: 'Clone Order',
//           handler: () => {
//             handleCloseMenu(); /* implement clone */
//           }
//         }
//       ];
//     }

//     // Default fallback: show minimal common items: Invoice, Edit, Clone
//     return [
//       { key: 'invoice', label: 'Download Invoice', handler: (e) => handleDownloadInvoice(e, shipment) },
//       {
//         key: 'edit',
//         label: 'Edit Order',
//         handler: () => {
//           handleCloseMenu(); /* implement edit nav if any */
//         }
//       },
//       {
//         key: 'clone',
//         label: 'Clone Order',
//         handler: () => {
//           handleCloseMenu(); /* implement clone */
//         }
//       }
//     ];
//   };

//   // Centralized action renderer per-status (top-level buttons visible in table cell)
//   const renderActions = (shipment) => {
//     const s = normalizeStatus(shipment);

//     // New Save Order => Ship Now only
//     if (isNewSaveOrder(s)) {
//       return (
//         <Stack direction="row" spacing={1} justifyContent="flex-end">
//           <Button
//             variant="outlined"
//             size="small"
//             startIcon={<LocalShippingIcon />}
//             sx={{ whiteSpace: 'nowrap' }}
//             onClick={(e) => handleShipNow(shipment, e)}
//           >
//             Ship Now
//           </Button>

//           <IconButton
//             aria-label="more"
//             aria-controls={open ? 'menu-allshipments' : undefined}
//             aria-haspopup="true"
//             aria-expanded={open ? 'true' : undefined}
//             onClick={(e) => handleClickMenu(e, shipment)}
//           >
//             <MoreVertIcon />
//           </IconButton>
//         </Stack>
//       );
//     }

//     // Delivered => Invoice only (no print label / waybill / manifest)
//     if (isDelivered(s)) {
//       return (
//         <Stack direction="row" spacing={1} justifyContent="flex-end">
//           <Button onClick={(e) => handleDownloadInvoice(e, shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//             Download Invoice
//           </Button>

//           <IconButton
//             aria-label="more"
//             aria-controls={open ? 'menu-allshipments' : undefined}
//             aria-haspopup="true"
//             aria-expanded={open ? 'true' : undefined}
//             onClick={(e) => handleClickMenu(e, shipment)}
//           >
//             <MoreVertIcon />
//           </IconButton>
//         </Stack>
//       );
//     }

//     // Ready To Ship / Ready For Pickup => Print Label + Waybill + Manifest + Invoice
//     if (isReadyToShip(s) || isReadyForPickup(s)) {
//       return (
//         <Stack direction="row" spacing={1} justifyContent="flex-end">
//           <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//             <PrintOutlinedIcon /> Print Label
//           </Button>

//           <IconButton
//             aria-label="more"
//             aria-controls={open ? 'menu-allshipments' : undefined}
//             aria-haspopup="true"
//             aria-expanded={open ? 'true' : undefined}
//             onClick={(e) => handleClickMenu(e, shipment)}
//           >
//             <MoreVertIcon />
//           </IconButton>
//         </Stack>
//       );
//     }

//     // In Transit / RTO In-Transit / Output Delivery => Print Label + Waybill + Invoice
//     if (isInTransit(s) || isRtoInTransit(s) || isOutputDelivery(s)) {
//       return (
//         <Stack direction="row" spacing={1} justifyContent="flex-end">
//           <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//             <PrintOutlinedIcon /> Print Label
//           </Button>

//           <IconButton
//             aria-label="more"
//             aria-controls={open ? 'menu-allshipments' : undefined}
//             aria-haspopup="true"
//             aria-expanded={open ? 'true' : undefined}
//             onClick={(e) => handleClickMenu(e, shipment)}
//           >
//             <MoreVertIcon />
//           </IconButton>
//         </Stack>
//       );
//     }

//     // default fallback: show Print Label + menu (safe default)
//     return (
//       <Stack direction="row" spacing={1} justifyContent="flex-end">
//         <Button onClick={() => handleLabel(shipment)} variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
//           <PrintOutlinedIcon /> Print Label
//         </Button>

//         <IconButton
//           aria-label="more"
//           aria-controls={open ? 'menu-allshipments' : undefined}
//           aria-haspopup="true"
//           aria-expanded={open ? 'true' : undefined}
//           onClick={(e) => handleClickMenu(e, shipment)}
//         >
//           <MoreVertIcon />
//         </IconButton>
//       </Stack>
//     );
//   };

//   // invoked when a menu item is clicked; runs provided handler
//   const handleMenuAction = (menuItem) => (e) => {
//     // some handlers expect event; pass through
//     if (typeof menuItem.handler === 'function') {
//       menuItem.handler(e);
//     } else {
//       handleCloseMenu();
//     }
//   };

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
//               <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Pickup &amp; Delivery</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Last Scan / Location</TableCell>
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
//               rows.map((shipment) => {
//                 const key = shipment.awb || shipment.id || JSON.stringify(shipment);
//                 return (
//                   <TableRow key={key}>
//                     <TableCell padding="checkbox">
//                       <Checkbox checked={selectedShipments.includes(shipment.awb)} onChange={() => handleSelectOne(shipment.awb)} />
//                     </TableCell>

//                     {/* AWB + Order ID */}
//                     <TableCell>
//                       <Typography
//                         color="primary"
//                         sx={{ cursor: 'pointer', fontWeight: 600 }}
//                         onClick={() => navigate(`/shipment/order-details/${shipment._id}`)}
//                       >
//                         {shipment.awb}
//                       </Typography>

//                       {/* <Typography
//                         onClick={() => setSelectedAwb(shipment.awb)}
//                         color="primary"
//                         sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5 }}
//                       >
//                         {shipment.awb}
//                       </Typography> */}
//                       <Typography variant="body2">{shipment.orderId}</Typography>
//                     </TableCell>
//                     {/* Actions */}
//                     <TableCell sx={{ textAlign: 'right' }}>{renderActions(shipment)}</TableCell>

//                     {/* Status (for All Shipments we show current status) */}
//                     <TableCell>
//                       <Typography sx={{ mb: 0.5 }}>{shipment.status || shipment.currentStatus || '-'}</Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         {shipment.subStatus || shipment.statusNote}
//                       </Typography>
//                     </TableCell>
//                     {/* Pickup & Delivery */}
//                     <TableCell>
//                       <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                     </TableCell>

//                     {/* Last Scan / Location */}
//                     <TableCell>
//                       <Typography sx={{ mb: 0.5 }}>{shipment.lastScan || shipment.lastScanStatus || '-'}</Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         {shipment.lastLocation || shipment.currentLocation || ''}
//                       </Typography>
//                     </TableCell>

//                     {/* Transport */}
//                     <TableCell>
//                       <Stack direction="row" alignItems="center" spacing={1}>
//                         {String(shipment.transport || '').toLowerCase() === 'air' ? (
//                           <FlightTakeoffIcon color="primary" fontSize="small" />
//                         ) : (
//                           <LocalShippingIcon color="action" fontSize="small" />
//                         )}
//                         <Typography>{shipment.transport}</Typography>
//                       </Stack>
//                     </TableCell>

//                     {/* Payment */}
//                     <TableCell>
//                       <Typography sx={{ mb: 0.5 }}>{shipment.payment || shipment.paymentType}</Typography>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             )}
//           </TableBody>
//         </Table>

//         {/* Row menu - items filtered by menuShipment.status */}
//         <Menu id="menu-allshipments" anchorEl={anchorEl} open={open} onClose={handleCloseMenu}>
//           {menuShipment ? (
//             getMenuItemsForStatus(menuShipment).map((mi) => (
//               <MenuItem
//                 key={mi.key}
//                 onClick={handleMenuAction(mi)}
//                 sx={mi.danger ? { color: 'error.main' } : undefined}
//                 disabled={mi.key === 'cancel' && (cancelState.loading || menuShipment?.status === 'Cancelled')}
//               >
//                 {mi.label}
//               </MenuItem>
//             ))
//           ) : (
//             <MenuItem onClick={handleCloseMenu}>No action</MenuItem>
//           )}
//         </Menu>
//       </TableContainer>

//       {/* 🔹 ShipNow modal (shared for AllShipments NewSaveOrder rows) */}
//       <Dialog open={shipModalOpen} onClose={closeShipModal} fullWidth maxWidth="lg" scroll="paper" aria-labelledby="shipnow-dialog-title">
//         <DialogTitle id="shipnow-dialog-title" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
//           <Typography variant="h6">Ship Now</Typography>
//           <IconButton onClick={closeShipModal} aria-label="close">
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent dividers sx={{ p: 0 }}>
//           {shipModalShipment ? (
//             <Box sx={{ width: '100%', minHeight: 400 }}>
//               <ShipNow shipment={shipModalShipment} forceFetchKey={forceFetchKey} />
//             </Box>
//           ) : (
//             <Box sx={{ p: 3 }}>
//               <Typography color="text.secondary">No shipment selected.</Typography>
//             </Box>
//           )}
//         </DialogContent>
//       </Dialog>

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

// export default AllShipmentsTable;


// AllShipmentsTable.jsx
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
import CloseIcon from '@mui/icons-material/Close';

import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cancelOrder, resetCancelOrderState } from '../../../api/myOrder/cancelOrderSlice';
import ShipNow from '../ShipmentStates/Orders/ShipNow';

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

const AllShipmentsTable = ({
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

  /* ---------- Ship Now ---------- */
  const [shipModalOpen, setShipModalOpen] = useState(false);
  const [shipModalShipment, setShipModalShipment] = useState(null);
  const [forceFetchKey, setForceFetchKey] = useState(null);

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
    if (!shipment?._id) return;
    navigate(`/shipment/label?orderId=${shipment._id}`);
  };
const handleWaybill = (shipment) => {
  const orderId = shipment?._id;
  if (!orderId) {
    setSnackbar({ open: true, severity: 'error', message: 'OrderId missing' });
    return;
  }

  //  send as orderIds
  navigate(`/shipment/waybill?orderIds=${orderId}`);
};

  const handleManifest = (e, shipment) => {
    e.stopPropagation();
    handleMenuClose();

    const orderIds =
      selectedShipments.length > 0
        ? selectedShipments
        : shipment?._id
        ? [shipment._id]
        : [];

    if (orderIds.length === 0) return;

    navigate('/shipment/manifest', { state: { orderIds } });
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

  const handleShipNow = (shipment, e) => {
    e.stopPropagation();
    setShipModalShipment(shipment);
    setForceFetchKey(Date.now());
    setShipModalOpen(true);
  };

  const closeShipModal = () => {
    setShipModalOpen(false);
    setShipModalShipment(null);
    setForceFetchKey(null);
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
              <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                Action
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>
                Pickup & Delivery
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>
                Last Scan / Location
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
                          navigate(`/shipment/order-details/${id}`)
                        }
                      >
                        {shipment.awb}
                      </Typography>
                      <Typography variant="body2">
                        {shipment.orderId}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ textAlign: 'right' }}>
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        {shipment.status?.toLowerCase() === 'newsaveorder' && (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<LocalShippingIcon />}
                            onClick={(e) => handleShipNow(shipment, e)}
                          >
                            Ship Now
                          </Button>
                        )}

                        {shipment.status?.toLowerCase() !== 'newsaveorder' && (
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => handleLabel(shipment)}
                          >
                            <PrintOutlinedIcon /> Print Label
                          </Button>
                        )}

                        <IconButton onClick={(e) => handleMenuOpen(e, shipment)}>
                          <MoreVertIcon />
                        </IconButton>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.status}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {shipment.subStatus}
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
                        {shipment.lastScan || shipment.lastScanStatus}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {shipment.lastLocation || shipment.currentLocation}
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

        <Menu anchorEl={anchorEl} open={openMenu} onClose={handleMenuClose}>
          <MenuItem onClick={(e) => handleDownloadInvoice(e, menuShipment)}>
            Download Invoice
          </MenuItem>
          <MenuItem onClick={(e) => handleWaybill(menuShipment)}>
            Print Waybill
          </MenuItem>
          <MenuItem onClick={(e) => handleManifest(e, menuShipment)}>
            Generate Manifest
          </MenuItem>
          <MenuItem
            onClick={(e) => handleCancelOrderClick(e, menuShipment)}
            sx={{ color: 'error.main' }}
            disabled={
              cancelState.loading || menuShipment?.status === 'Cancelled'
            }
          >
            {cancelState.loading ? 'Cancelling...' : 'Cancel Order'}
          </MenuItem>
        </Menu>
      </TableContainer>

      {/* Ship Now Modal */}
      <Dialog open={shipModalOpen} onClose={closeShipModal} fullWidth maxWidth="lg">
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          Ship Now
          <IconButton onClick={closeShipModal}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {shipModalShipment && (
            <ShipNow shipment={shipModalShipment} forceFetchKey={forceFetchKey} />
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel Confirmation */}
      <Dialog open={cancelModalOpen} onClose={() => setCancelModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>
            Are you sure you want to cancel order{' '}
            <b>{cancelOrderData?.orderId}</b>?
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button variant="outlined" onClick={() => setCancelModalOpen(false)}>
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

export default AllShipmentsTable;
