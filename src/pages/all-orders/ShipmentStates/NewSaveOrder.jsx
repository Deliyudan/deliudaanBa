// import React, { useEffect, useState } from 'react';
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
//   DialogContent,
//   DialogTitle,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import CloseIcon from '@mui/icons-material/Close';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';

// import ShipNow from '../ShipmentStates/Orders/ShipNow';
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
// export const formatName = (firstName, lastName) => {
//   if (!firstName && !lastName) return '-';
//   return `${firstName || ''} ${lastName || ''}`.trim();
// };

// const NewSaveOrderTable = ({ selectedShipments = [], handleSelectAll = () => {}, handleSelectOne = () => {}, status, data }) => {
//   const rows = Array.isArray(data) ? data : [];

//   // Use consistent property name - adjust based on your API
//   // If your API uses '_id', use that. If it uses 'id', use that.
//   const idProperty = rows.length > 0 ? (rows[0]._id ? '_id' : 'id') : 'id';

//   const [localRows, setLocalRows] = useState(rows);

//   useEffect(() => {
//     setLocalRows(rows);
//   }, [rows]);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const cancelState = useSelector((s) => s.cancelOrder || {});

//   const [shipModalOpen, setShipModalOpen] = useState(false);
//   const [shipModalShipment, setShipModalShipment] = useState(null);
//   const [forceFetchKey, setForceFetchKey] = useState(null);

//   const [cancelModalOpen, setCancelModalOpen] = useState(false);
//   const [cancelOrderData, setCancelOrderData] = useState(null);

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     severity: 'success',
//     message: ''
//   });

//   const handleSnackbarClose = (_, reason) => {
//     if (reason === 'clickaway') return;
//     setSnackbar((prev) => ({ ...prev, open: false }));
//   };

//   // Cancel order side effect
//   useEffect(() => {
//     if (cancelState.success && cancelState.lastCancelledOrderId) {
//       setLocalRows((prev) => prev.filter((r) => r[idProperty] !== cancelState.lastCancelledOrderId));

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
//   }, [cancelState, dispatch, idProperty]);

//   // Selection state
//   const visibleIds = localRows.map((r) => r[idProperty]);
//   const selectedOnPage = selectedShipments.filter((id) => visibleIds.includes(id));

//   const allChecked = visibleIds.length > 0 && selectedOnPage.length === visibleIds.length;
//   const indeterminate = selectedOnPage.length > 0 && selectedOnPage.length < visibleIds.length;

//   // Menu state
//   const [openMenuFor, setOpenMenuFor] = useState({ id: null, anchorEl: null });

//   const handleOpenMenu = (e, id) => {
//     e.stopPropagation();
//     setOpenMenuFor({ id, anchorEl: e.currentTarget });
//   };

//   const handleCloseMenu = () => setOpenMenuFor({ id: null, anchorEl: null });

//   const handleDownloadInvoice = (e, shipment) => {
//     e.stopPropagation();
//     console.log('Downloading invoice for:', shipment.orderId);

//     // Mock invoice download
//     setSnackbar({
//       open: true,
//       severity: 'info',
//       message: `Downloading invoice for order ${shipment.orderId}...`
//     });

//     // Simulate download
//     setTimeout(() => {
//       setSnackbar({
//         open: true,
//         severity: 'success',
//         message: `Invoice for order ${shipment.orderId} downloaded successfully!`
//       });
//     }, 500);

//     handleCloseMenu();
//   };

//   const handleEditOrder = (e, shipment) => {
//     e.stopPropagation();
//     navigate(`/shipment/order-details/${shipment[idProperty]}`, {
//       state: { shipment }
//     });
//     handleCloseMenu();
//   };

//   const handleCloneOrder = (e, shipment) => {
//     e.stopPropagation();
//     navigate('/shipment/clone-order', { state: { shipment } });
//     handleCloseMenu();
//   };

//   // ✅ ADDED: Cancel Order Handler
//   const handleCancelOrderClick = (e, shipment) => {
//     e.stopPropagation();
//     console.log('🟢 Cancel order clicked for:', shipment.orderId);
//     console.log('📋 Shipment ID:', shipment[idProperty]);

//     // Set the order data for cancellation
//     setCancelOrderData(shipment);
//     setCancelModalOpen(true);

//     // Close the menu
//     handleCloseMenu();
//   };

//   const handleShipNow = (shipment, e) => {
//     e.stopPropagation();
//     setShipModalShipment(shipment);
//     setShipModalOpen(true);
//     setForceFetchKey(Date.now());
//   };

//   const confirmCancelOrder = () => {
//     if (!cancelOrderData?.[idProperty]) return;

//     console.log('🔴 Confirming cancel for order:', cancelOrderData[idProperty]);
//     dispatch(cancelOrder({ orderId: cancelOrderData[idProperty] }));
//     setCancelModalOpen(false);
//   };

//   const closeShipModal = () => {
//     setShipModalOpen(false);
//     setShipModalShipment(null);
//     setForceFetchKey(null);
//   };

//   return (
//     <>
//       <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//         <Table stickyHeader size="small">
//           <TableHead>
//             <TableRow>
//               <TableCell padding="checkbox">
//                 <Checkbox 
//                   checked={allChecked} 
//                   indeterminate={indeterminate} 
//                   onChange={handleSelectAll}
//                   onClick={(e) => e.stopPropagation()}
//                 />
//               </TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>User Name</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Pickup / Delivery</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Product</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Company</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
//               <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {localRows.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
//                   No records
//                 </TableCell>
//               </TableRow>
//             ) : (
//               localRows.map((shipment) => {
//                 const isMenuOpen = openMenuFor.id === shipment[idProperty];
//                 return (
//                   <TableRow key={shipment[idProperty]} hover>
//                     <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
//                       <Checkbox
//                         checked={selectedShipments.includes(shipment[idProperty])}
//                         onChange={() => handleSelectOne(shipment[idProperty])}
//                         onClick={(e) => e.stopPropagation()}
//                       />
//                     </TableCell>
//                     <TableCell>
//                       {shipment?.raw?.createdBy
//                         ? formatName(
//                           shipment.raw.createdBy.first_name,
//                           shipment.raw.createdBy.last_name
//                         )
//                         : '-'}
//                     </TableCell>


//                     <TableCell>
//                       <Typography variant="body2" sx={{ userSelect: 'text' }}>
//                         {shipment.orderId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ textAlign: 'right' }}>
//                       <Stack direction="row" spacing={1} justifyContent="flex-end">
//                         <Button
//                           variant="outlined"
//                           size="small"
//                           startIcon={<LocalShippingIcon />}
//                           sx={{ whiteSpace: 'nowrap' }}
//                           onClick={(e) => handleShipNow(shipment, e)}
//                         >
//                           Ship Now
//                         </Button>

//                         <IconButton
//                           onClick={(e) => handleOpenMenu(e, shipment[idProperty])}
//                         >
//                           <MoreVertIcon />
//                         </IconButton>

//                         <Menu
//                           anchorEl={openMenuFor.anchorEl}
//                           open={isMenuOpen}
//                           onClose={handleCloseMenu}
//                           onClick={(e) => e.stopPropagation()}
//                           PaperProps={{ style: { minWidth: 180 } }}
//                         >
//                           <MenuItem onClick={(e) => handleDownloadInvoice(e, shipment)}>
//                             Download Invoice
//                           </MenuItem>
//                           <MenuItem onClick={(e) => handleEditOrder(e, shipment)}>
//                             Edit Order
//                           </MenuItem>
//                           <MenuItem onClick={(e) => handleCloneOrder(e, shipment)}>
//                             Clone Order
//                           </MenuItem>
//                           <MenuItem 
//                             onClick={(e) => handleCancelOrderClick(e, shipment)}
//                             sx={{ color: 'error.main' }}
//                             disabled={cancelState.loading || shipment.status === 'Cancelled'}
//                           >
//                             {cancelState.loading && cancelOrderData?.[idProperty] === shipment[idProperty] 
//                               ? 'Cancelling...' 
//                               : 'Cancel Order'
//                             }
//                           </MenuItem>
//                         </Menu>
//                       </Stack>
//                     </TableCell>

//                     <TableCell>
//                       <Typography>{shipment.manifestedDate || shipment.createdAt}</Typography>
//                       {shipment.manifestedTime && (
//                         <Typography color="text.secondary">{shipment.manifestedTime}</Typography>
//                       )}
//                     </TableCell>

//                     <TableCell>
//                       <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
//                     </TableCell>

//                     <TableCell>
//                       <Typography>{shipment.product || shipment.productDetails}</Typography>
//                     </TableCell>

//                     <TableCell>
//                       <Typography>{shipment.company || shipment.companyDetails}</Typography>
//                     </TableCell>

//                     <TableCell>
//                       <Typography>{shipment.transport}</Typography>
//                     </TableCell>

//                     <TableCell>
//                       <Typography>{shipment.paymentType || shipment.payment}</Typography>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* ShipNow modal */}
//       <Dialog open={shipModalOpen} onClose={closeShipModal} fullWidth maxWidth="lg" scroll="paper">
//         <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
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
//             Are you sure you want to cancel order <b>{cancelOrderData?._id}</b>?
//           </Typography>
//           <Typography variant="body2" color="error" sx={{ mb: 3 }}>
//             ⚠️ This action cannot be undone.
//           </Typography>

//           <Stack direction="row" spacing={2} justifyContent="flex-end">
//             <Button 
//               variant="outlined" 
//               onClick={() => setCancelModalOpen(false)}
//               disabled={cancelState.loading}
//             >
//               No, Keep Order
//             </Button>

//             <Button 
//               variant="contained" 
//               color="error" 
//               onClick={confirmCancelOrder} 
//               disabled={cancelState.loading}
//             >
//               {cancelState.loading ? 'Cancelling...' : 'Yes, Cancel Order'}
//             </Button>
//           </Stack>
//         </DialogContent>
//       </Dialog>

//       {/* Snackbar */}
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

// export default NewSaveOrderTable;

import React, { useEffect, useState, useMemo } from 'react';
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
  DialogContent,
  DialogTitle,
  DialogActions,
  Snackbar,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Select,
  FormControl,
  InputLabel,
  MenuItem as MuiMenuItem,
  TextField,
  Chip,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  InputAdornment
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StarIcon from '@mui/icons-material/Star';
import EditIcon from '@mui/icons-material/Edit';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import slices (cancel order cha import remove kel)
import { cloneOrder, resetCloneOrder } from '../../../api/myOrder/edit-order/cloneOrderSlice';
import { fetchRates, selectRates, selectRatesLoading, selectRatesError } from '../../../api/newOrder/ratesSlice';
import { createOrder } from '../../../api/newOrder/createOrderSlice';

import courierLogos from '../../../assets/courier-logo';

const BRAND = {
  primary: '#6a1b9a',
  primarySoft: '#f3e5f5'
};

export const formatName = (firstName, lastName) => {
  if (!firstName && !lastName) return '-';
  return `${firstName || ''} ${lastName || ''}`.trim();
};
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const ratingBand = (r) => (r >= 4.5 ? 'High' : r >= 3.5 ? 'Medium' : 'Low');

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

// Helper function to resolve logos
const resolveLogoForName = (rawName, remoteLogo) => {
  const name = String(rawName || '').trim();
  if (!name) return remoteLogo || null;
  if (courierLogos[name]) return courierLogos[name];
  const normalized = name
    .replace(/\d+(\.\d+)?\s*kg/gi, '')
    .replace(/\d+(\.\d+)?\s*g/gi, '')
    .replace(/\bSurface\b/gi, '')
    .replace(/\bAir\b/gi, '')
    .replace(/\bPrepaid\b/gi, '')
    .replace(/[^a-zA-Z\s]/g, '')
    .trim();
  if (normalized && courierLogos[normalized]) return courierLogos[normalized];
  return remoteLogo || null;
};

// Shipping Partner Modal Component - Combined from code 2
const ShippingPartnerModal = ({ shipment, onClose }) => {
  const dispatch = useDispatch();
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [mode, setMode] = useState('All');
  const [partner, setPartner] = useState('All');
  const [rating, setRating] = useState('All');
  const [search, setSearch] = useState('');
  const [openChargesId, setOpenChargesId] = useState(null);

  // Use Redux selectors for real data
  const rates = useSelector(selectRates);
  const ratesLoading = useSelector(selectRatesLoading);
  const ratesError = useSelector(selectRatesError);

  // Transform rates data to partner cards format
  const transformRatesToPartners = useMemo(() => {
    const partnersData = [];

    // Process Delhivery rates
    if (rates?.quotes) {
      rates.quotes
        .filter((q) => q.ok)
        .forEach((q, i) => {
          const serviceMode = q.billingMode === 'E' ? 'E' : 'S';
          const chargedKg = (Number(q.chargedWeight || 0) / 1000).toFixed(2);
          const additionalGST = Number(q.tax?.CGST || 0) + Number(q.tax?.SGST || 0) + Number(q.tax?.IGST || 0) || 0;
          const row = q.raw || {};
          const charges = {
            weightCharge: Number(row.charge_DL || 0),
            fuelCharge: Number(row.charge_FSC || 0),
            freightCharge: Number(row.charge_DPH || 0),
            codCharge: Number(row.charge_COD || 0)
          };
          const additional = {
            gst: additionalGST,
            volWeight: '-',
            chargedWeight: `${chargedKg} Kg`,
            minWeight: '-'
          };
          const localLogo = resolveLogoForName('Delhivery', null);

          partnersData.push({
            id: `delhivery-${i}-${serviceMode}`,
            name: 'Delhivery',
            logo: localLogo,
            weight: `${chargedKg}KG ${serviceMode === 'E' ? '✈️' : '🚚'}`,
            type: 'B2C',
            serviceMode,
            charges,
            additional,
            price: Number(q.totalAmount || 0),
            zone: q.zone || '-',
            rating: serviceMode === 'E' ? 4.4 : 4.5,
            delivery: serviceMode === 'E' ? '1-2 Days' : '3-4 Days',
            pickup: 'Tomorrow'
          });
        });
    }

    // Process Shiprocket rates
    const candidate =
      rates?.quotes?.[0]?.data?.data?.listing?.shiprocket_services ||
      rates?.quotes?.[0]?.data?.listing?.shiprocket_services ||
      rates?.listing?.shiprocket_services ||
      rates?.combined?.shiprocket ||
      rates?.quotes?.[0]?.data?.combined?.shiprocket;

    const available = candidate?.available_courier_companies ||
      (candidate?.data && candidate.data.available_courier_companies) ||
      null;

    if (available && Array.isArray(available)) {
      // Filter out Delhivery entries
      const filtered = available.filter((s) => !/\bdelhivery\b/i.test(String(s.courier_name)));

      filtered.forEach((s) => {
        const price = Number(s.freight_charge || 0) + Number(s.other_charges || 0);
        const remoteLogo = s.courier_company_id
          ? `https://s3.ap-south-1.amazonaws.com/kr-shipmultichannel-mum/courier_logo/${s.courier_company_id}.png`
          : null;
        const localLogo = resolveLogoForName(s.courier_name, remoteLogo);

        partnersData.push({
          id: `shiprocket-${s.courier_company_id}-${s.id || ''}`,
          name: s.courier_name,
          logo: localLogo,
          weight: `${s.charge_weight}KG`,
          type: 'B2C',
          serviceMode: s.is_surface ? 'S' : 'E',
          charges: {
            weightCharge: s.freight_charge || 0,
            fuelCharge: 0,
            freightCharge: s.other_charges || 0,
            codCharge: s.cod_charges || 0
          },
          additional: {
            gst: 0,
            volWeight: '-',
            chargedWeight: `${s.charge_weight} Kg`,
            minWeight: '-'
          },
          price,
          zone: s.zone || '-',
          rating: Number(s.rating) || 4.0,
          delivery: s.estimated_delivery_days ? `${s.estimated_delivery_days} Days` : '-',
          pickup: s.pickup_availability === '1' ? 'Tomorrow' : '—'
        });
      });
    }

    // If no real rates, fallback to mock data (temporary)
    if (partnersData.length === 0 && !ratesLoading && !ratesError) {
      const weight = shipment?.weight || 1;
      const isCOD = shipment?.paymentType === 'COD';
      const codCharge = isCOD ? 15 : 0;

      return [
        {
          id: 'delhivery-1',
          name: 'Delhivery',
          logo: null,
          weight: `${weight}KG`,
          type: 'B2C',
          serviceMode: 'S',
          charges: {
            weightCharge: 40,
            fuelCharge: 5,
            freightCharge: 10,
            codCharge: codCharge
          },
          additional: {
            gst: 9.9,
            volWeight: '-',
            chargedWeight: `${weight} Kg`,
            minWeight: '-'
          },
          price: 56.30 + codCharge,
          zone: 'A',
          rating: 4.5,
          delivery: '2-3 Days',
          pickup: 'Tomorrow'
        },
        {
          id: 'delhivery-2',
          name: 'Delhivery',
          logo: null,
          weight: `${weight}KG`,
          type: 'B2C',
          serviceMode: 'E',
          charges: {
            weightCharge: 60,
            fuelCharge: 8,
            freightCharge: 15,
            codCharge: codCharge
          },
          additional: {
            gst: 12.45,
            volWeight: '-',
            chargedWeight: `${weight} Kg`,
            minWeight: '-'
          },
          price: 85.30 + codCharge,
          zone: 'A',
          rating: 4.4,
          delivery: '1 Day',
          pickup: 'Tomorrow'
        }
      ];
    }

    return partnersData;
  }, [rates, ratesLoading, ratesError, shipment]);

  // Fetch rates when modal opens
  useEffect(() => {
    if (shipment && shipment.pickup && shipment.delivery) {
      const enhancedShipment = {
        raw: {
          metaData: {
            packages: [{
              weight: shipment.weight || 1,
              unit: 'kg',
              length: shipment.length || 10,
              width: shipment.width || 10,
              height: shipment.height || 10
            }]
          },
          paymentMethod: {
            method: shipment.paymentType || 'Prepaid'
          },
          pickupDestinationDetails: {
            pickupPincode: shipment.pickup,
            destinationPincode: shipment.delivery
          }
        },
        pickup: shipment.pickup,
        delivery: shipment.delivery,
        weight: shipment.weight || 1,
        paymentType: shipment.paymentType || 'Prepaid',
        orderValue: shipment.orderValue || 100
      };

      dispatch(fetchRates({
        shipment: enhancedShipment,
        orderId: shipment.orderId
      }));
    }
  }, [dispatch, shipment]);

  const partnerNames = Array.from(new Set(transformRatesToPartners.map(p => p.name))).sort();

  const filtered = transformRatesToPartners.filter((p) => {
    const okMode = mode === 'All' || p.serviceMode === mode;
    const okPartner = partner === 'All' || p.name === partner;
    const okRating = rating === 'All' || ratingBand(p.rating) === rating;
    const okSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      (p.zone || '').toLowerCase() === search.trim().toLowerCase();
    return okMode && okPartner && okRating && okSearch;
  });

  const clearFilters = () => {
    setMode('All');
    setPartner('All');
    setRating('All');
    setSearch('');
  };

  const toggleCharges = (id, event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    setOpenChargesId(prev => prev === id ? null : id);
  };

  // Derive selected service shape
  const deriveSelectedServiceFromPartner = (p) => {
    if (!p) return null;
    const serviceMode = p.serviceMode ?? null;
    if (typeof p.id === 'string' && p.id.startsWith('shiprocket-')) {
      const parts = p.id.split('-');
      const courier_company_id = parts.length >= 2 ? Number(parts[1]) : null;
      return {
        provider: 'shiprocket',
        courier_company_id: courier_company_id || null,
        service_name: p.name || '',
        cost: Number(p.price || 0),
        serviceMode
      };
    }
    return {
      provider: (p.name || 'delhivery').toLowerCase(),
      courier_company_id: null,
      service_name: `${p.name || ''}${p.serviceMode ? ` ${p.serviceMode}` : ''}`,
      cost: Number(p.price || 0),
      serviceMode
    };
  };

  const handleShipOrder = async () => {
    if (!selectedPartner) {
      toast.error('Please select a shipping partner.', { position: 'top-right' });
      return;
    }

    try {
      const selectedService = deriveSelectedServiceFromPartner(selectedPartner);

      const weightDimensionsDetails = {
        weight: shipment.weight || 1,
        quantity: shipment.quantity || 1,
        length: shipment.length || 10,
        width: shipment.width || 10,
        height: shipment.height || 10,
        volumetricWeight: shipment.volumetricWeight || 0,
        applicableWeight: shipment.weight || 1
      };

      const otherDetails = {
        items: [{
          productDetail: shipment.productDetails || 'Product',
          productPrice: shipment.price || '100',
          HSNCode: shipment.hsnCode || '1234',
          ewaybillNumber: shipment.ewaybillNumber || '',
          invoiceNumber: shipment.invoiceNumber || '',
          SGST: shipment.sgst || '0',
          codAmount: shipment.codAmount || '0',
          GST: shipment.gst || '0',
          quantity: shipment.quantity || '1'
        }],
        quantity: String(shipment.quantity || 1),
        grandTotal: String(shipment.orderValue || '100')
      };

      const payload = {
        selectedService: selectedService ? {
          provider: String(selectedService.provider || selectedPartner?.name || '').toLowerCase(),
          courier_company_id: selectedService.courier_company_id != null
            ? String(selectedService.courier_company_id)
            : selectedPartner?.id?.startsWith('shiprocket-')
              ? String(selectedPartner.id.split('-')[1] || '')
              : '',
          rate: Number(selectedService.cost || selectedPartner?.price || 0),
          zone: selectedPartner?.zone || ''
        } : null,
        pickupDestinationDetails: {
          pickupPincode: String(shipment.pickup || ''),
          destinationPincode: String(shipment.delivery || '')
        },
        weightDimensionsDetails,
        modeInvoiceDetails: {
          payment_mode: shipment.paymentType || 'Prepaid',
          payment_amount: Number(shipment.orderValue || 100),
          transactionId: '',
          insurance: true
        },
        orderDetails: {
          orderId: shipment.orderId || undefined,
          pickupPoint: shipment.pickupPoint || '',
          deliveryMode: shipment.deliveryMode || 'Door to Door',
          deliveryType: selectedService?.serviceMode === 'E' ? 'express' : 'surface'
        },
        sellerDetails: {
          sellerName: shipment.sellerName || '',
          sellerAddress: shipment.sellerAddress || '',
          businessName: shipment.businessName || '',
          sellerGSTIN: shipment.sellerGSTIN || '',
          sellerMobileNumber: shipment.sellerMobileNumber || '',
          invoiceNumber: shipment.invoiceNumber || '',
          ewaybilNumber: shipment.ewaybillNumber || ''
        },
        otherDetails,
        destinationDetails: {
          customerName: shipment.customerName || '',
          phoneNumber: shipment.phoneNumber || '',
          alternetPhoneNumber: shipment.alternetPhoneNumber || '',
          emailAddress: shipment.emailAddress || '',
          consigneeGSTIN: shipment.consigneeGSTIN || '',
          address: shipment.address || '',
          city: shipment.city || '',
          state: shipment.state || '',
          country: 'India'
        }
      };

      const result = await dispatch(createOrder(payload)).unwrap();

      const serverData = result?.data ?? null;
      const msg = result?.message || 'Order created successfully';

      let waybill = null;
      let uploadWbn = null;
      try {
        uploadWbn = serverData?.metaData?.upload_wbn ?? serverData?.upload_wbn ?? null;
        const pkgs = serverData?.metaData?.packages;
        if (Array.isArray(pkgs) && pkgs.length) {
          waybill = pkgs[0]?.waybill ?? null;
        }
      } catch (e) {
        // ignore
      }

      if (waybill || uploadWbn) {
        const parts = [];
        if (waybill) parts.push(`Waybill: ${waybill}`);
        if (uploadWbn) parts.push(`Upload WBN: ${uploadWbn}`);
        toast.success(`${msg} — ${parts.join(' • ')}`, { position: 'top-right' });
      } else {
        toast.success(msg, { position: 'top-right' });
      }

      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('createOrder error', error);
      const errMsg = error?.message || 'Shipping failed.';
      toast.error(errMsg, { position: 'top-right' });
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, background: '#f9f9f9', minHeight: '70vh' }}>
      {/* Shipment Info */}
      <Card sx={{ borderRadius: 2, mb: 2 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Pickup From
              </Typography>
              <Typography variant="h6">{shipment?.pickup || '-'}</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Deliver To
              </Typography>
              <Typography variant="h6">{shipment?.delivery || '-'}</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Order Value
                  </Typography>
                  <Typography variant="h6">{shipment?.orderValue || '—'}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Payment Mode
                  </Typography>
                  <Typography variant="h6">{shipment?.paymentType || 'Prepaid'}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Dead Weight
                  </Typography>
                  <Typography variant="h6">
                    {shipment?.weight ? `${shipment.weight} kg` : '—'}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Loading and Error States */}
      {ratesLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', my: 4 }}>
          <CircularProgress />
          <Typography variant="body2" sx={{ ml: 2 }}>Fetching shipping rates...</Typography>
        </Box>
      )}

      {ratesError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {ratesError.message || 'Failed to fetch shipping rates'}
        </Alert>
      )}

      {/* Filters */}
      {!ratesLoading && !ratesError && transformRatesToPartners.length > 0 && (
        <>
          <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel id="mode-label">Mode</InputLabel>
                <Select labelId="mode-label" value={mode} label="Mode" onChange={(e) => setMode(e.target.value)}>
                  <MuiMenuItem value="All">All</MuiMenuItem>
                  <MuiMenuItem value="S">Surface</MuiMenuItem>
                  <MuiMenuItem value="E">Express</MuiMenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel id="partner-label">Shipping Partner</InputLabel>
                <Select labelId="partner-label" value={partner} label="Shipping Partner" onChange={(e) => setPartner(e.target.value)}>
                  <MuiMenuItem value="All">All</MuiMenuItem>
                  {partnerNames.map((name) => (
                    <MuiMenuItem key={name} value={name}>
                      {name}
                    </MuiMenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel id="rating-label">Rating</InputLabel>
                <Select labelId="rating-label" value={rating} label="Rating" onChange={(e) => setRating(e.target.value)}>
                  <MuiMenuItem value="All">All</MuiMenuItem>
                  <MuiMenuItem value="High">High (≥ 4.5)</MuiMenuItem>
                  <MuiMenuItem value="Medium">Medium (≥ 3.5)</MuiMenuItem>
                  <MuiMenuItem value="Low">Low (&lt; 3.5)</MuiMenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                size="small"
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search partner or zone"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md="auto">
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {mode !== 'All' && <Chip label={`Mode: ${mode === 'S' ? 'Surface' : 'Express'}`} onDelete={() => setMode('All')} />}
                {partner !== 'All' && <Chip label={`Partner: ${partner}`} onDelete={() => setPartner('All')} />}
                {rating !== 'All' && <Chip label={`Rating: ${rating}`} onDelete={() => setRating('All')} />}
                {(mode !== 'All' || partner !== 'All' || rating !== 'All' || search) && (
                  <Button onClick={clearFilters} size="small">
                    Clear
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>

          {/* Partner cards */}
          <Box sx={{ px: { xs: 0, sm: 1, md: 3 } }}>
            <Grid container spacing={3}>
              {filtered.length === 0 && (
                <Grid item xs={12}>
                  <Card sx={{ borderRadius: 2, p: 3, textAlign: 'center' }}>
                    <Typography variant="body1" color="text.secondary">
                      No partners match your filters.
                    </Typography>
                  </Card>
                </Grid>
              )}

              {filtered.map((p) => (
                <Grid item xs={12} key={p.id}>
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      if (e?.target?.closest && e.target.closest('.charges-accordion')) return;
                      setSelectedPartner(p);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        if (e?.target?.closest && e.target.closest('.charges-accordion')) return;
                        setSelectedPartner(p);
                      }
                    }}
                    sx={{
                      borderRadius: 2,
                      cursor: 'pointer',
                      border: selectedPartner?.id === p.id ? `2px solid ${BRAND.primary}` : '1px solid #e0e0e0',
                      transition: 'border-color 0.2s ease',
                      '&:hover': { borderColor: BRAND.primary }
                    }}
                  >
                    <CardContent>
                      <Grid container spacing={2} alignItems="center">
                        {/* Logo + Name */}
                        <Grid item xs={12} md={3} textAlign="center">
                          <Avatar
                            src={p.logo || undefined}
                            alt={p.name}
                            sx={{
                              width: 80,
                              height: 80,
                              margin: 'auto',
                              mb: 1,
                              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
                              border: `2px solid ${BRAND.primarySoft}`,
                              bgcolor: BRAND.primarySoft,
                              color: BRAND.primary,
                              fontWeight: 700,
                              objectFit: 'contain'
                            }}
                          >
                            {!p.logo &&
                              String(p.name ?? '')
                                .slice(0, 2)
                                .toUpperCase()}
                          </Avatar>

                          <Typography variant="subtitle1" fontWeight={700}>
                            {p.name}{' '}
                            <Typography component="span" variant="subtitle2" sx={{ fontWeight: 500 }}>
                              • {p.weight}
                            </Typography>
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {p.type} • {p.serviceMode === 'E' ? 'Express' : 'Surface'}
                          </Typography>
                        </Grid>

                        {/* Charges */}
                        <Grid item xs={12} md={5}>
                          <Accordion
                            className="charges-accordion"
                            disableGutters
                            expanded={openChargesId === p.id}
                            onChange={(e, expanded) => {
                              if (e && e.stopPropagation) {
                                e.stopPropagation();
                                e.preventDefault();
                              }
                              setOpenChargesId(expanded ? p.id : null);
                            }}
                            sx={{
                              '& .MuiAccordionSummary-root': { cursor: 'pointer' },
                              borderRadius: 2
                            }}
                          >
                            <AccordionSummary
                              expandIcon={<ExpandMoreIcon />}
                              aria-controls={`charges-content-${p.id}`}
                              id={`charges-header-${p.id}`}
                              onClick={(e) => {
                                if (e && e.stopPropagation) {
                                  e.stopPropagation();
                                  e.preventDefault();
                                }
                              }}
                              sx={{
                                background: BRAND.primarySoft,
                                borderRadius: 2,
                                py: 1
                              }}
                            >
                              <Typography variant="subtitle2" fontWeight="bold">
                                Charges
                              </Typography>
                            </AccordionSummary>

                            <AccordionDetails sx={{ background: BRAND.primarySoft }}>
                              <Box sx={{ p: 2, pt: 0 }}>
                                <Typography variant="body2">Weight Charge: {inr.format(p.charges.weightCharge || 0)}</Typography>
                                <Typography variant="body2">Fuel Charge: {inr.format(p.charges.fuelCharge || 0)}</Typography>
                                <Typography variant="body2">Freight Charges: {inr.format(p.charges.freightCharge || 0)}</Typography>
                                <Typography variant="body2">COD Charges: {inr.format(p.charges.codCharge || 0)}</Typography>

                                <Divider sx={{ my: 1 }} />

                                <Typography variant="subtitle2" fontWeight="bold">
                                  Additional
                                </Typography>
                                <Typography variant="body2">+ GST: {inr.format(p.additional.gst || 0)}</Typography>
                                <Typography variant="body2">Vol. Weight: {p.additional.volWeight}</Typography>
                                <Typography variant="body2">Charged Weight: {p.additional.chargedWeight}</Typography>
                                <Typography variant="body2">Minimum Weight: {p.additional.minWeight}</Typography>
                              </Box>
                            </AccordionDetails>
                          </Accordion>
                        </Grid>

                        {/* Price + Rating */}
                        <Grid item xs={12} md={4} textAlign="center">
                          <Box sx={{ borderRadius: 2, p: 2 }}>
                            <Typography variant="h5" fontWeight="bold">
                              {inr.format(p.price)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Zone: 📍 {p.zone}
                            </Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                              {Array.from({ length: 5 }).map((_, i) => (
                                <StarIcon key={i} sx={{ color: '#fbc02d', opacity: i + 1 <= Math.round(p.rating) ? 1 : 0.35 }} />
                              ))}
                            </Box>
                          </Box>
                          <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
                            Estimated Delivery: {p.delivery || '-'} • Pickup: {p.pickup || '-'}
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Bottom CTA */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Button
                variant="contained"
                color="success"
                disabled={!selectedPartner}
                onClick={handleShipOrder}
                sx={{ px: 4, py: 1.5, fontSize: 16, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
              >
                {selectedPartner ? `AWB Generate & Ship With ${selectedPartner.name}` : 'AWB Generate & Ship With'}
              </Button>
            </Box>
          </Box>
        </>
      )}

      {/* No rates available */}
      {!ratesLoading && !ratesError && transformRatesToPartners.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No shipping partners available
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please check the pickup and delivery pincodes
          </Typography>
        </Box>
      )}
    </Box>
  );
};

// Main Component - Cancel order logic remove kel
const NewSaveOrderTable = ({ 
  selectedShipments = [], 
  handleSelectAll = () => {}, 
  handleSelectOne = () => {}, 
  status, 
  data,
  onEditOrder,
  onCloneOrder 
}) => {
  const rows = Array.isArray(data) ? data : [];
  
  // Use consistent property name from code 1
  const idProperty = rows.length > 0 ? (rows[0]._id ? '_id' : 'id') : 'id';

  const [localRows, setLocalRows] = useState(rows);

  useEffect(() => {
    setLocalRows(rows);
  }, [rows]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cloneState = useSelector((s) => s.cloneOrder || {});

  const [shipModalOpen, setShipModalOpen] = useState(false);
  const [shipModalShipment, setShipModalShipment] = useState(null);

  const [cloneDialogOpen, setCloneDialogOpen] = useState(false);
  const [cloneOrderData, setCloneOrderData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success',
    message: ''
  });

  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  // Clone Order Side Effect - from code 1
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

  // Selection state 
  const visibleIds = localRows.map((r) => r[idProperty]);
  const selectedOnPage = selectedShipments.filter((id) => visibleIds.includes(id));

  const allChecked = visibleIds.length > 0 && selectedOnPage.length === visibleIds.length;
  const indeterminate = selectedOnPage.length > 0 && selectedOnPage.length < visibleIds.length;

  // Menu state 
  const [openMenuFor, setOpenMenuFor] = useState({ id: null, anchorEl: null });

  const handleOpenMenu = (e, id) => {
    e.stopPropagation();
    setOpenMenuFor({ id, anchorEl: e.currentTarget });
  };

  const handleCloseMenu = () => setOpenMenuFor({ id: null, anchorEl: null });

 const handleDownloadInvoice = (e, shipments) => {
    e?.stopPropagation?.();

    
    const shipmentList = Array.isArray(shipments)
      ? shipments
      : [shipments];

    navigate('/shipment/invoice', {
      state: { shipments: shipmentList }
    });
  };

  const handleEditOrder = (e, shipment) => {
    e.stopPropagation();
    if (onEditOrder) {
      onEditOrder(shipment);
    } else {
      navigate(`/shipment/order-details/${shipment[idProperty]}`, {
        state: { shipment }
      });
    }
    handleCloseMenu();
  };

  // Clone Order Handler 
  const handleCloneOrderClick = (e, shipment) => {
    e.stopPropagation();
    console.log('🔄 Clone order clicked for:', shipment.orderId);
    
    setCloneOrderData(shipment);
    setCloneDialogOpen(true);
    
    handleCloseMenu();
  };

  // Confirm Clone Handler 
  const confirmCloneOrder = () => {
    if (!cloneOrderData?.[idProperty]) return;

    console.log('Confirming clone for order:', cloneOrderData[idProperty]);
    dispatch(cloneOrder({ orderId: cloneOrderData[idProperty] }));
  };

  // Cancel Clone Handler 
  const cancelCloneOrder = () => {
    setCloneDialogOpen(false);
    setCloneOrderData(null);
    
    if (cloneState.loading) {
      console.log('Clone operation cancelled by user');
    }
  };

  // Ship Now Handler 
  const handleShipNow = (shipment, e) => {
    e.stopPropagation();
    setShipModalShipment(shipment);
    setShipModalOpen(true);
  };

  // Clone Dialog Component - 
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
                  onClick={(e) => e.stopPropagation()}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Manifested Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Pickup / Delivery</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Product</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Transport</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {localRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                  No records
                </TableCell>
              </TableRow>
            ) : (
              localRows.map((shipment) => {
                const isMenuOpen = openMenuFor.id === shipment[idProperty];
                const isBeingCloned = cloneState.loading && cloneOrderData?.[idProperty] === shipment[idProperty];
                
                return (
                  <TableRow key={shipment[idProperty]} hover>
                    <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedShipments.includes(shipment[idProperty])}
                        onChange={() => handleSelectOne(shipment[idProperty])}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </TableCell>

                   <TableCell>
                      {shipment?.raw?.createdBy
                        ? formatName(
                          shipment.raw.createdBy.first_name,
                          shipment.raw.createdBy.last_name
                        )
                        : '-'}
                    </TableCell>

                    <TableCell sx={{ textAlign: 'right' }}>
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<LocalShippingIcon />}
                          sx={{ whiteSpace: 'nowrap' }}
                          onClick={(e) => handleShipNow(shipment, e)}
                        >
                          Ship Now
                        </Button>

                        <IconButton
                          onClick={(e) => handleOpenMenu(e, shipment[idProperty])}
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
                          <MenuItem onClick={(e) => handleEditOrder(e, shipment)}>
                            <EditIcon fontSize="small" sx={{ mr: 1.5, color: '#1976d2' }} />
                            Edit Order
                          </MenuItem>
                          <MenuItem 
                            onClick={(e) => handleCloneOrderClick(e, shipment)}
                            disabled={cloneState.loading || isBeingCloned}
                          >
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <ContentCopyIcon fontSize="small" sx={{ mr: 1, color: '#388e3c' }} />
                              <span>Clone Order</span>
                              {isBeingCloned && (
                                <CircularProgress size={16} sx={{ ml: 1 }} />
                              )}
                            </Stack>
                          </MenuItem>
                        </Menu>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.manifestedDate || shipment.createdAt}</Typography>
                      {shipment.manifestedTime && (
                        <Typography color="text.secondary">{shipment.manifestedTime}</Typography>
                      )}
                    </TableCell>

                    <TableCell>
                      <PickupDeliveryCell pickup={shipment.pickup} delivery={shipment.delivery} />
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.product || shipment.productDetails}</Typography>
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.company || shipment.companyDetails}</Typography>
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.transport}</Typography>
                    </TableCell>

                    <TableCell>
                      <Typography>{shipment.paymentType || shipment.payment}</Typography>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ShipNow Modal with ShippingPartnerModal */}
      <Dialog
        open={shipModalOpen}
        onClose={() => setShipModalOpen(false)}
        fullWidth
        maxWidth="lg"
        PaperProps={{
          sx: {
            minHeight: '80vh',
            maxHeight: '90vh'
          }
        }}
      >
        <DialogTitle sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight="bold">
              Ship Now
            </Typography>
            <IconButton onClick={() => setShipModalOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          {shipModalShipment && (
            <ShippingPartnerModal
              shipment={shipModalShipment}
              onClose={() => setShipModalOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Clone Order Dialog - from code 1 */}
      {renderCloneDialog()}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
};

export default NewSaveOrderTable;