// // import React, { useState, useEffect } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { useParams } from 'react-router-dom';
// // import {
// //   Box,
// //   Typography,
// //   Button,
// //   Card,
// //   CardContent,
// //   Divider,
// //   Grid,
// //   Paper,
// //   Chip,
// //   Stack,
// //   IconButton,
// //   Link,
// //   TextField,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions
// // } from '@mui/material';
// // import CancelIcon from '@mui/icons-material/Cancel';
// // import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// // import LocalShippingIcon from '@mui/icons-material/LocalShipping';

// // import { fetchOrderDetails, resetOrderDetails } from '../../../api/myOrder/orderDetailsSlice';

// // import ListIcon from '@mui/icons-material/List';
// // import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
// // import LocationOnIcon from '@mui/icons-material/LocationOn';
// // import EditIcon from '@mui/icons-material/Edit';
// // import InventoryIcon from '@mui/icons-material/Inventory';
// // import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// // import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// // import LocalMallIcon from '@mui/icons-material/LocalMall';
// // import PersonIcon from '@mui/icons-material/Person';
// // import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// // import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// // import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
// // import TransitHistory from './MoreInfo';
// // import EditShippingAddressForm from './EditShipingAddress';
// // import EditPaymentDetailsForm from './EditPaymentDetail';
// // import PackageDetailsDialog from './Weight';

// // import { useNavigate, useLocation } from 'react-router-dom';
// // const OrderDetails = () => {
// //     const { orderId } = useParams();
// //     const dispatch = useDispatch();
// //   const navigate = useNavigate();

// //  const { data, loading, error } = useSelector((state) => state.orderDetails);

// //   const [openDialog, setOpenDialog] = useState(false);
// //   const [selectedStep, setSelectedStep] = useState(null);

// //   // Edit shiping address
// //   const [openEditDialog, setOpenEditDialog] = useState(false);
// //   const [selectedEditStep, setSelectedEditStep] = useState(null);

// //   // Edit Payment details
// //   // State for the payment section
// //   const [isEditingPayment, setIsEditingPayment] = useState(false);
// //   const [paymentMode, setPaymentMode] = useState('Pre-Paid');

// //  useEffect(() => {
// //    if (orderId) {
// //      dispatch(fetchOrderDetails(orderId));
// //    }

// //    return () => {
// //      dispatch(resetOrderDetails());
// //    };
// //  }, [dispatch, orderId]);

// //    if (loading) {
// //      return (
// //        <Box p={3}>
// //          <Typography>Loading order details…</Typography>
// //        </Box>
// //      );
// //    }

// //    if (error) {
// //      return (
// //        <Box p={3}>
// //          <Typography color="error">Failed to load order details</Typography>
// //        </Box>
// //      );
// //    }

// //    if (!data) return null;

// //     data.header;
// //     data.deliveryDetails.pickup;
// //     data.deliveryDetails.drop;
// //     data.paymentDetails;
// //     data.sellerDetails;
// //     data.shipmentTracker;

// //   // Handlers for the payment section
// //   const handleOpenEditPayment = () => {
// //     setIsEditingPayment(true);
// //   };

// //   const handleSavePayment = (newMode) => {
// //     setPaymentMode(newMode);
// //     setIsEditingPayment(false);
// //     // You would typically send this data to your backend
// //     console.log('Payment mode saved:', newMode);
// //   };

// //   const handleCancelEditPayment = () => {
// //     setIsEditingPayment(false);
// //   };

// //   // Edit weight
// //   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
// //   const [selectedEditWeightStep, setSelectedEditWeightStep] = useState(null);

// //   // const navigate = useNavigate();
// //   const location = useLocation();
// //   const { status, awb } = location.state || {};
// //   console.log('shipment ', status);
// //   if (!status) {
// //     return (
// //       <Box p={3}>
// //         <Typography>No shipment details found.</Typography>
// //       </Box>
// //     );
// //   }

// //   // inside OrderDetails component

// //   const renderActionButtons = () => {
// //     switch (status) {
// //       case 'New Save Order':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" size="small" color="error" sx={{ whiteSpace: 'nowrap' }} startIcon={<CancelIcon />}>
// //               Cancel Shipment
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );

// //       case 'Ready To Ship':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="contained" color="primary" sx={{ whiteSpace: 'nowrap' }} startIcon={<LocalShippingIcon />}>
// //               Add to Pickup
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} color="error" startIcon={<CancelIcon />}>
// //               Cancel Shipment
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );

// //       case 'Ready for Pickup':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" color="warning" startIcon={<CancelIcon />}>
// //               Cancel Pickup
// //             </Button>
// //             <Button variant="outlined" color="error" startIcon={<CancelIcon />}>
// //               Cancel Shipment
// //             </Button>
// //             <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );

// //       case 'In-transit':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" color="error" sx={{ whiteSpace: 'nowrap' }} startIcon={<CancelIcon />}>
// //               Cancel Shipment
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );

// //       case 'RTO - In Transit':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );
// //       case 'Output Delivery':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );
// //       case 'Delivered':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Print POD
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Initiate Return
// //             </Button>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help?
// //             </Button>
// //           </Box>
// //         );
// //       case 'All Shipments':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );

// //       default:
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="outlined" sx={{ whiteSpace: 'nowrap' }} startIcon={<HelpOutlineIcon />}>
// //               Need Help
// //             </Button>
// //           </Box>
// //         );
// //     }
// //   };

// //   const MoreInfoDialog = ({ open, onClose, data }) => {
// //     return (
// //       <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
// //         {/* Directly render the TransitHistory UI inside the dialog */}
// //         <TransitHistory onClose={onClose} />
// //       </Dialog>
// //     );
// //   };
// //   const EditShipingAddressDialog = ({ open, onClose, data }) => {
// //     return (
// //       <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
// //         {/* Directly render the TransitHistory UI inside the dialog */}
// //         <EditShippingAddressForm onClose={onClose} />
// //       </Dialog>
// //     );
// //   };

// //   // seller details
// //   const [isEditingSeller, setIsEditingSeller] = useState(false);

// //   // seller state
// //   const [seller, setSeller] = useState({
// //     name: 'John Doe',
// //     address: '123 Street, City',
// //     number: '9876543210'
// //   });

// //   const [tempSeller, setTempSeller] = useState(seller);

// //   const handleOpenEditSeller = () => {
// //     setTempSeller(seller); // copy current seller data
// //     setIsEditingSeller(true);
// //   };

// //   const handleCancelEditSeller = () => {
// //     setIsEditingSeller(false);
// //   };

// //   const handleSaveSeller = () => {
// //     setSeller(tempSeller);
// //     setIsEditingSeller(false);
// //   };

// //   return (
// //     <Box p={3} sx={{ background: '#fff', minHeight: '100vh', maxWidth: '130vh' }}>
// //       {/* Back Link */}
// //       <Typography
// //         variant="body1"
// //         onClick={() => navigate(-1)} // 👈 Goes back to previous page
// //         sx={{ mb: 2, cursor: 'pointer' }}
// //       >
// //         ← Order Details
// //       </Typography>

// //       {/* Main Card */}
// //       <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
// //         <CardContent>
// //           {/* Header Section */}
// //           <Grid container spacing={2} alignItems="flex-start" justifyContent="space-between">
// //             {/* Left Top Section (AWB + ID) */}
// //             <Grid item xs={12} md={8}>
// //               <Box>
// //                 <Typography variant="h6" fontWeight={600}>
// //                   AWB# {data.header.awb}
// //                 </Typography>

// //                 <Typography variant="body2" color="text.secondary">
// //                   {data.header.displayOrderId}
// //                 </Typography>
// //               </Box>
// //             </Grid>

// //             {/* Right Top Section (Action Buttons) */}
// //             <Grid
// //               item
// //               xs={12}
// //               md={4}
// //               sx={{
// //                 display: 'flex',
// //                 justifyContent: { xs: 'flex-start', md: 'flex-end' },
// //                 gap: 1
// //               }}
// //             >
// //               {renderActionButtons()}
// //             </Grid>

// //             {/* Chips Section (Full Width on Mobile, 8/12 on Desktop) */}
// //             <Grid item xs={12} md={20}>
// //               <Box
// //                 sx={{
// //                   display: 'flex',
// //                   flexWrap: 'wrap',
// //                   gap: 2
// //                 }}
// //               >
// //                 {/* Delivery Status */}
// //                 <Chip
// //                   label={data.header.status}
// //                   sx={{
// //                     backgroundColor: '#f0f4ff',
// //                     color: '#3b82f6',
// //                     fontWeight: 600
// //                   }}
// //                 />

// //                 <Chip
// //                   icon={<CalendarTodayIcon sx={{ fontSize: 16 }} />}
// //                   label={`Manifested On: ${new Date(data.header.manifestDate).toLocaleDateString()}`}
// //                   sx={{ backgroundColor: '#f3f4f6' }}
// //                 />

// //                 {/* Manifested On */}
// //                 <Chip
// //                   icon={<CalendarTodayIcon sx={{ fontSize: 16 }} />}
// //                   label={`Manifested On: ${new Date(data.header.manifestDate).toLocaleDateString()}`}
// //                   sx={{ backgroundColor: '#f3f4f6' }}
// //                 />

// //                 {/* Surface */}
// //                 <Chip
// //                   icon={<DirectionsCarIcon sx={{ fontSize: 16 }} />}
// //                   label="Surface"
// //                   sx={{
// //                     backgroundColor: '#f3f4f6',
// //                     color: '#374151',
// //                     fontWeight: 500,
// //                     '& .MuiChip-icon': { color: '#374151' }
// //                   }}
// //                 />

// //                 {/* Support Tickets */}
// //                 <Chip
// //                   icon={<ConfirmationNumberOutlinedIcon sx={{ fontSize: 16 }} />}
// //                   label="0 Support Tickets"
// //                   variant="outlined"
// //                   sx={{
// //                     borderColor: '#3b82f6',
// //                     color: '#3b82f6',
// //                     fontWeight: 600,
// //                     '& .MuiChip-icon': { color: '#3b82f6' }
// //                   }}
// //                 />

// //                 {/* Bad Address */}
// //                 <Chip
// //                   icon={<LocationOnIcon sx={{ fontSize: 16 }} />}
// //                   label="Bad Address"
// //                   sx={{
// //                     backgroundColor: '#fee2e2',
// //                     color: '#dc2626',
// //                     fontWeight: 600,
// //                     '& .MuiChip-icon': { color: '#dc2626' }
// //                   }}
// //                 />
// //               </Box>
// //             </Grid>
// //           </Grid>

// //           <Divider sx={{ my: 2 }} />

// //           <Grid container spacing={2}>
// //             {/* Left Column */}
// //             <Grid item xs={12} md={8}>
// //               <Stack spacing={2}>
// //                 {/* Delivery Details */}
// //                 <Card
// //                   sx={{
// //                     borderRadius: 2,
// //                     border: '1px solid #e0e0e0',
// //                     boxShadow: 'none',
// //                     p: 2,
// //                     position: 'relative'
// //                   }}
// //                 >
// //                   <CardContent sx={{ p: 0 }}>
// //                     {/* Header */}
// //                     <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
// //                       <Box
// //                         sx={{
// //                           background: '#f6f8fc',
// //                           borderRadius: '12px',
// //                           p: 1,
// //                           display: 'flex',
// //                           alignItems: 'center',
// //                           justifyContent: 'center',
// //                           mr: 1.5
// //                         }}
// //                       >
// //                         <LocationOnIcon sx={{ color: '#4a5568' }} />
// //                       </Box>
// //                       <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3748' }}>
// //                         Delivery Details
// //                       </Typography>
// //                     </Box>

// //                     {/* Pickup Address */}
// //                     <Box sx={{ mb: 2 }}>
// //                       <Box sx={{ display: 'flex' }}>
// //                         {/* Timeline Line */}
// //                         <Box
// //                           sx={{
// //                             display: 'flex',
// //                             flexDirection: 'column',
// //                             alignItems: 'center',
// //                             mr: 2
// //                           }}
// //                         >
// //                           {/* Orange Circle */}
// //                           <Box
// //                             sx={{
// //                               width: 12,
// //                               height: 12,
// //                               borderRadius: '50%',
// //                               border: '2px solid orange',
// //                               mb: 0.5
// //                             }}
// //                           />
// //                           {/* Dashed Line */}
// //                           <Box
// //                             sx={{
// //                               flex: 1,
// //                               borderLeft: '2px dashed #a0aec0',
// //                               minHeight: '40px',
// //                               mb: 0.5
// //                             }}
// //                           />
// //                           {/* Green Square */}
// //                           <Box
// //                             sx={{
// //                               width: 12,
// //                               height: 12,
// //                               border: '2px solid green',
// //                               borderRadius: '2px'
// //                             }}
// //                           />
// //                         </Box>

// //                         {/* Address Content */}
// //                         <Box>
// //                           <Typography fontWeight={600}>Pickup Address</Typography>
// //                           <Typography variant="body2">
// //                             {data.deliveryDetails.pickup.name}
// //                             <br />
// //                             {data.deliveryDetails.pickup.address}
// //                             <br />
// //                             {data.deliveryDetails.pickup.pincode}
// //                           </Typography>

// //                           <Typography variant="body2">GST : {data.deliveryDetails.pickup.gst || 'N/A'}</Typography>

// //                           {/* Seller Details */}
// //                           {/* <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center' }}>
// //                             <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, mr: 1, color: '#4a5568' }} />
// //                             <Typography variant="body2" sx={{ color: '#4a5568' }}>
// //                               GST : null
// //                             </Typography>
// //                           </Box> */}

// //                           {/* Delivery Address */}
// //                           <Box sx={{ mt: 2 }}>
// //                             <Typography fontWeight={600} mt={2}>
// //                               Delivery Address
// //                             </Typography>

// //                             <Typography variant="body2">
// //                               {data.deliveryDetails.drop.name}
// //                               <br />
// //                               {data.deliveryDetails.drop.address}
// //                               <br />
// //                               {data.deliveryDetails.drop.pincode}
// //                             </Typography>

// //                             {data.header.isBadAddress && (
// //                               <Typography color="error" fontWeight={500}>
// //                                 ⚠ Bad Address
// //                               </Typography>
// //                             )}
// //                           </Box>
// //                         </Box>
// //                       </Box>
// //                     </Box>
// //                   </CardContent>

// //                   {/* Edit Icon */}
// //                   <IconButton
// //                     sx={{ position: 'absolute', bottom: 8, right: 8, color: '#2d3748' }}
// //                     onClick={() => {
// //                       setSelectedEditStep('Delivery Address'); // or pass needed data
// //                       setOpenEditDialog(true);
// //                     }}
// //                   >
// //                     <EditIcon />
// //                   </IconButton>

// //                   <EditShipingAddressDialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} data={selectedEditStep} />
// //                 </Card>

// //                 {/* Payment Details */}
// //                 {isEditingPayment ? (
// //                   // Show the editable form when `isEditingPayment` is true
// //                   <EditPaymentDetailsForm initialPaymentMode={paymentMode} onSave={handleSavePayment} onCancel={handleCancelEditPayment} />
// //                 ) : (
// //                   // Show the summary view when `isEditingPayment` is false
// //                   <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
// //                     <Box
// //                       sx={{
// //                         display: 'flex',
// //                         justifyContent: 'space-between',
// //                         alignItems: 'center'
// //                       }}
// //                     >
// //                       <Box sx={{ display: 'flex', gap: 2 }}>
// //                         <LocalMallIcon sx={{ color: '#4a5568' }} />
// //                         <Typography variant="subtitle1" fontWeight={600}>
// //                           Payment Details
// //                         </Typography>
// //                       </Box>
// //                       <IconButton sx={{ color: '#2d3748' }} size="small" onClick={handleOpenEditPayment}>
// //                         <EditIcon />
// //                       </IconButton>
// //                     </Box>
// //                     <Divider sx={{ my: 1 }} />
// //                     <Typography>
// //                       Payment Mode: <strong>{data.paymentDetails.mode}</strong>
// //                     </Typography>
// //                     <Typography mt={1} fontWeight={600}>
// //                       Grand Total: ₹{data.paymentDetails.grandTotal} ({data.paymentDetails.itemCount} Items)
// //                     </Typography>
// //                   </Paper>
// //                 )}
// //                 {/* Seller Details */}
// //                 {isEditingSeller ? (
// //                   // Editable Seller Form
// //                   <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
// //                     <Typography variant="subtitle1" fontWeight={600} mb={2}>
// //                       Edit Seller Details
// //                     </Typography>
// //                     <Grid container spacing={3}>
// //                       <Grid item xs={12} sm={4}>
// //                         <Typography variant="body2" color="text.secondary">
// //                           Name*
// //                         </Typography>
// //                         <TextField
// //                           fullWidth
// //                           size="small"
// //                           value={tempSeller.name}
// //                           onChange={(e) => setTempSeller({ ...tempSeller, name: e.target.value })}
// //                         />
// //                       </Grid>
// //                       <Grid item xs={12} sm={4}>
// //                         <Typography variant="body2" color="text.secondary">
// //                           Address*
// //                         </Typography>
// //                         <TextField
// //                           fullWidth
// //                           size="small"
// //                           value={tempSeller.address}
// //                           onChange={(e) => setTempSeller({ ...tempSeller, address: e.target.value })}
// //                         />
// //                       </Grid>
// //                       <Grid item xs={12} sm={4}>
// //                         <Typography variant="body2" color="text.secondary">
// //                           Number*
// //                         </Typography>
// //                         <TextField
// //                           fullWidth
// //                           size="small"
// //                           value={tempSeller.number}
// //                           onChange={(e) => setTempSeller({ ...tempSeller, number: e.target.value })}
// //                         />
// //                       </Grid>
// //                     </Grid>

// //                     <Box mt={2} display="flex" gap={2}>
// //                       <Button variant="contained" onClick={handleSaveSeller}>
// //                         Save
// //                       </Button>
// //                       <Button variant="outlined" onClick={handleCancelEditSeller}>
// //                         Cancel
// //                       </Button>
// //                     </Box>
// //                   </Paper>
// //                 ) : (
// //                   // Summary View
// //                   <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
// //                     <Box
// //                       sx={{
// //                         display: 'flex',
// //                         justifyContent: 'space-between',
// //                         alignItems: 'center'
// //                       }}
// //                     >
// //                       <Box sx={{ display: 'flex', gap: 2 }}>
// //                         <PersonIcon sx={{ color: '#4a5568' }} />
// //                         <Typography variant="subtitle1" fontWeight={600}>
// //                           Seller Details
// //                         </Typography>
// //                       </Box>
// //                       <IconButton sx={{ color: '#2d3748' }} size="small" onClick={handleOpenEditSeller}>
// //                         <EditIcon />
// //                       </IconButton>
// //                     </Box>
// //                     <Divider sx={{ my: 1 }} />
// //                     <Typography>Name: {data.sellerDetails.name}</Typography>
// //                     <Typography>Address: {data.sellerDetails.address}</Typography>
// //                     <Typography>Phone: {data.sellerDetails.phone}</Typography>
// //                   </Paper>
// //                 )}
// //               </Stack>
// //             </Grid>

// //             {/* Right Column - Tracker */}
// //             <Grid item xs={12} md={4}>
// //               <Card
// //                 sx={{
// //                   p: 2,
// //                   borderRadius: '12px',
// //                   boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
// //                 }}
// //               >
// //                 {/* Header */}
// //                 <Stack direction="row" alignItems="center" spacing={1} mb={2}>
// //                   <IconButton size="small">
// //                     <ListIcon />
// //                   </IconButton>
// //                   <Typography variant="h6" fontWeight={600}>
// //                     Shipment Tracker
// //                   </Typography>
// //                 </Stack>

// //                 {/* AWB Info */}
// //                 <Stack spacing={1} mb={2}>
// //                   <Stack direction="row" justifyContent="space-between">
// //                     <Typography variant="body2" color="text.secondary">
// //                       AWB No
// //                     </Typography>
// //                     <Typography variant="body2" fontWeight={500}>
// //                       39173710003511
// //                     </Typography>
// //                   </Stack>

// //                   <Stack direction="row" justifyContent="space-between">
// //                     <Typography variant="body2" color="text.secondary">
// //                       Package Details
// //                     </Typography>
// //                     <Stack direction="row" spacing={1} alignItems="center">
// //                       <InventoryIcon fontSize="small" />
// //                       <Typography variant="body2">20 x 20 x 12 cm</Typography>
// //                     </Stack>
// //                   </Stack>

// //                   {/* <Stack direction="row" justifyContent="space-between">
// //                                             <Typography variant="body2" color="text.secondary">
// //                                                 Weight
// //                                             </Typography>
// //                                             <Typography variant="body2">1000 gm</Typography>

// //                                             <IconButton
// //                                                 sx={{ position: "absolute", bottom: 8, right: 8, color: "#2d3748" }}
// //                                                 onClick={() => {
// //                                                     setSelectedEditStep("Delivery Address"); // or pass needed data
// //                                                     setOpenEditDialog(true);
// //                                                 }}
// //                                             >
// //                                                 <EditIcon />
// //                                             </IconButton>

// //                                             <PackageDetailsDialog
// //                                                 open={openEditDialog}
// //                                                 onClose={() => setOpenEditDialog(false)}
// //                                                 data={selectedEditStep}
// //                                             />

// //                                         </Stack> */}

// //                   <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ position: 'relative' }}>
// //                     <Typography variant="body2" color="text.secondary">
// //                       Weight
// //                     </Typography>
// //                     <Typography variant="body2">1000 gm</Typography>

// //                     {/* Edit Icon */}
// //                     <IconButton
// //                       onClick={() => {
// //                         setSelectedEditWeightStep('Package Details');
// //                         setOpenEditWeightDialog(true);
// //                       }}
// //                       sx={{ ml: 1, color: '#2d3748' }}
// //                     >
// //                       <EditIcon fontSize="small" />
// //                     </IconButton>
// //                   </Stack>

// //                   {/* Dialog */}
// //                   <PackageDetailsDialog
// //                     open={openEditWeightDialog}
// //                     onClose={() => setOpenEditWeightDialog(false)}
// //                     data={selectedEditWeightStep}
// //                   />
// //                 </Stack>

// //                 <Divider sx={{ mb: 2 }} />

// //                 {/* Timeline */}
// //                 <Box sx={{ ml: 4 }}>
// //                   {data.shipmentTracker?.timeline?.map((step, i) => (
// //                     <Stack key={i} spacing={0.5} mb={2} sx={{ position: 'relative' }}>
// //                       <Box
// //                         sx={{
// //                           position: 'absolute',
// //                           left: '-33px',
// //                           bgcolor: step.completed ? '#4f7cff' : 'white',
// //                           border: '2px solid #4f7cff',
// //                           borderRadius: '50%',
// //                           width: 24,
// //                           height: 24,
// //                           display: 'flex',
// //                           alignItems: 'center',
// //                           justifyContent: 'center',
// //                           color: step.completed ? 'white' : '#4f7cff'
// //                         }}
// //                       >
// //                         <LocalShippingIcon fontSize="small" />
// //                       </Box>

// //                       <Typography fontWeight={step.completed ? 600 : 500}>{step.status}</Typography>

// //                       <Typography variant="caption" color="text.secondary">
// //                         {new Date(step.date).toLocaleString()}
// //                       </Typography>
// //                     </Stack>
// //                   ))}
// //                 </Box>
// //               </Card>
// //             </Grid>
// //           </Grid>
// //         </CardContent>
// //       </Card>
// //     </Box>
// //   );
// // };

// // export default OrderDetails;

// // import React, { useState, useEffect, useMemo } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Button,
// //   Card,
// //   CardContent,
// //   Divider,
// //   Grid,
// //   Paper,
// //   Chip,
// //   Stack,
// //   IconButton,
// //   Link,
// //   TextField,
// //   Dialog
// // } from '@mui/material';

// // import CancelIcon from '@mui/icons-material/Cancel';
// // import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// // import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// // import ListIcon from '@mui/icons-material/List';
// // import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
// // import LocationOnIcon from '@mui/icons-material/LocationOn';
// // import EditIcon from '@mui/icons-material/Edit';
// // import InventoryIcon from '@mui/icons-material/Inventory';
// // import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// // import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// // import LocalMallIcon from '@mui/icons-material/LocalMall';
// // import PersonIcon from '@mui/icons-material/Person';
// // import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// // import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// // import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';

// // import TransitHistory from './MoreInfo';
// // import EditShippingAddressForm from './EditShipingAddress';
// // import EditPaymentDetailsForm from './EditPaymentDetail';
// // import PackageDetailsDialog from './Weight';

// // import { useNavigate, useParams } from 'react-router-dom';
// // import { useDispatch, useSelector } from 'react-redux';

// // import { fetchOrderDetails, resetOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';

// // const OrderDetails = () => {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();
// //   const { orderId } = useParams();

// //   const { data, loading, error } = useSelector((state) => state.orderDetails);

// //   /* ================= API CALL ================= */
// //   useEffect(() => {
// //     if (orderId) dispatch(fetchOrderDetails(orderId));
// //     return () => dispatch(resetOrderDetails());
// //   }, [dispatch, orderId]);

// //   /* ================= LOCAL UI STATES ================= */
// //   const [openDialog, setOpenDialog] = useState(false);
// //   const [selectedStep, setSelectedStep] = useState(null);

// //   const [openEditDialog, setOpenEditDialog] = useState(false);
// //   const [isEditingPayment, setIsEditingPayment] = useState(false);

// //   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);

// //   const [isEditingSeller, setIsEditingSeller] = useState(false);

// //   /* ================= SAFE DATA ================= */
// //   const header = data?.header || {};
// //   const pickup = data?.deliveryDetails?.pickup || {};
// //   const drop = data?.deliveryDetails?.drop || {};
// //   const payment = data?.paymentDetails || {};
// //   const sellerApi = data?.sellerDetails || {};
// //   const tracker = data?.shipmentTracker || {};

// //   const status = header.status;

// //   /* ================= SELLER STATE (kept) ================= */
// //   const seller = useMemo(
// //     () => ({
// //       name: sellerApi.name || '',
// //       address: sellerApi.address || '',
// //       number: sellerApi.phone || ''
// //     }),
// //     [sellerApi]
// //   );

// //   /* ================= LOADING / ERROR ================= */
// //   if (loading) {
// //     return (
// //       <Box p={3}>
// //         <Typography>Loading order details…</Typography>
// //       </Box>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <Box p={3}>
// //         <Typography color="error">Failed to load order details</Typography>
// //       </Box>
// //     );
// //   }

// //   if (!data) return null;

// //   /* ================= ACTION BUTTONS (UNCHANGED) ================= */
// //   const renderActionButtons = () => {
// //     switch (status) {
// //       case 'ReadyToShip':
// //         return (
// //           <Box display="flex" gap={1}>
// //             <Button variant="contained" startIcon={<LocalShippingIcon />}>
// //               Add to Pickup
// //             </Button>
// //             <Button variant="outlined" color="error" startIcon={<CancelIcon />}>
// //               Cancel Shipment
// //             </Button>
// //           </Box>
// //         );
// //       default:
// //         return (
// //           <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
// //             Need Help
// //           </Button>
// //         );
// //     }
// //   };

// //   return (
// //     <Box p={3} sx={{ background: '#fff', minHeight: '100vh', maxWidth: '130vh' }}>
// //       {/* BACK */}
// //       <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
// //         ← Order Details
// //       </Typography>

// //       <Card sx={{ borderRadius: 3 }}>
// //         <CardContent>
// //           {/* ================= HEADER ================= */}
// //           <Grid container spacing={2}>
// //             <Grid item xs={12} md={8}>
// //               <Typography variant="h6">AWB# {header.awb}</Typography>
// //               <Typography variant="body2">{header.displayOrderId}</Typography>
// //             </Grid>

// //             <Grid item xs={12} md={4} textAlign="right">
// //               {renderActionButtons()}
// //             </Grid>

// //             {/* ================= CHIPS ================= */}
// //             <Grid item xs={12}>
// //               <Stack direction="row" spacing={2} flexWrap="wrap">
// //                 <Chip label={header.status} />
// //                 <Chip
// //                   icon={<CalendarTodayIcon />}
// //                   label={`Manifested On: ${header.manifestDate ? new Date(header.manifestDate).toLocaleDateString() : '-'}`}
// //                 />
// //                 <Chip icon={<DirectionsCarIcon />} label={header.deliveryType} />
// //                 <Chip icon={<ConfirmationNumberOutlinedIcon />} label={`${header.supportTickets} Support Tickets`} />
// //                 {header.isBadAddress && <Chip icon={<LocationOnIcon />} color="error" label="Bad Address" />}
// //               </Stack>
// //             </Grid>
// //           </Grid>

// //           <Divider sx={{ my: 2 }} />

// //           <Grid container spacing={2}>
// //             {/* ================= LEFT ================= */}
// //             <Grid item xs={12} md={8}>
// //               <Stack spacing={2}>
// //                 {/* DELIVERY DETAILS */}
// //                 <Paper sx={{ p: 2 }} variant="outlined">
// //                   <Typography variant="h6">Delivery Details</Typography>

// //                   <Typography fontWeight={600} mt={1}>
// //                     Pickup
// //                   </Typography>
// //                   <Typography>{pickup.name}</Typography>
// //                   <Typography>{pickup.address}</Typography>
// //                   <Typography>{pickup.pincode}</Typography>

// //                   <Typography fontWeight={600} mt={2}>
// //                     Delivery
// //                   </Typography>
// //                   <Typography>{drop.name}</Typography>
// //                   <Typography>{drop.address}</Typography>
// //                   <Typography>{drop.pincode}</Typography>

// //                   <IconButton onClick={() => setOpenEditDialog(true)} sx={{ float: 'right' }}>
// //                     <EditIcon />
// //                   </IconButton>
// //                 </Paper>

// //                 {/* PAYMENT DETAILS */}
// //                 {isEditingPayment ? (
// //                   <EditPaymentDetailsForm
// //                     initialPaymentMode={payment.mode}
// //                     onSave={() => setIsEditingPayment(false)}
// //                     onCancel={() => setIsEditingPayment(false)}
// //                   />
// //                 ) : (
// //                   <Paper sx={{ p: 2 }} variant="outlined">
// //                     <Stack direction="row" justifyContent="space-between">
// //                       <Typography variant="h6">Payment Details</Typography>
// //                       <IconButton onClick={() => setIsEditingPayment(true)}>
// //                         <EditIcon />
// //                       </IconButton>
// //                     </Stack>
// //                     <Typography>
// //                       Mode: <strong>{payment.mode}</strong>
// //                     </Typography>
// //                     <Typography>
// //                       Grand Total: ₹{payment.grandTotal} ({payment.itemCount} items)
// //                     </Typography>
// //                   </Paper>
// //                 )}

// //                 {/* SELLER DETAILS */}
// //                 <Paper sx={{ p: 2 }} variant="outlined">
// //                   <Stack direction="row" justifyContent="space-between">
// //                     <Typography variant="h6">Seller Details</Typography>
// //                   </Stack>
// //                   <Typography>Name: {seller.name}</Typography>
// //                   <Typography>Address: {seller.address}</Typography>
// //                   <Typography>Phone: {seller.number}</Typography>
// //                 </Paper>
// //               </Stack>
// //             </Grid>

// //             {/* ================= RIGHT ================= */}
// //             <Grid item xs={12} md={4}>
// //               <Card sx={{ p: 2 }}>
// //                 <Typography variant="h6">Shipment Tracker</Typography>

// //                 <Typography>AWB: {tracker.awb}</Typography>
// //                 <Typography>Dimensions: {tracker.dimensions}</Typography>
// //                 <Typography>Weight: {tracker.weight}</Typography>

// //                 <Divider sx={{ my: 2 }} />

// //                 {tracker.timeline?.map((t, i) => (
// //                   <Box key={i} mb={2}>
// //                     <Typography fontWeight={t.completed ? 600 : 400}>{t.status}</Typography>
// //                     <Typography variant="caption">{new Date(t.date).toLocaleString()}</Typography>
// //                   </Box>
// //                 ))}
// //               </Card>
// //             </Grid>
// //           </Grid>
// //         </CardContent>
// //       </Card>

// //       {/* ================= DIALOGS ================= */}
// //       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
// //         <TransitHistory />
// //       </Dialog>

// //       <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
// //         <EditShippingAddressForm />
// //       </Dialog>

// //       <PackageDetailsDialog open={openEditWeightDialog} onClose={() => setOpenEditWeightDialog(false)} />
// //     </Box>
// //   );
// // };

// // export default OrderDetails;

// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';

// import {
//   Box,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   Divider,
//   Grid,
//   Paper,
//   Chip,
//   Stack,
//   IconButton,
//   TextField,
//   Dialog
// } from '@mui/material';

// import CancelIcon from '@mui/icons-material/Cancel';
// import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import ListIcon from '@mui/icons-material/List';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import EditIcon from '@mui/icons-material/Edit';
// import InventoryIcon from '@mui/icons-material/Inventory';
// import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import LocalMallIcon from '@mui/icons-material/LocalMall';
// import PersonIcon from '@mui/icons-material/Person';
// import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
// import TransitHistory from './MoreInfo';
// import EditShippingAddressForm from './EditShipingAddress';
// import EditPaymentDetailsForm from './EditPaymentDetail';
// import PackageDetailsDialog from './Weight';
// import { updateSeller, resetUpdateSeller } from '../../../../api/myOrder/edit-order/updateSellerSlice';
// import { fetchOrderDetails, resetOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { data, loading, error } = useSelector((state) => state.orderDetails);

//   /* ---------------- API CALL ---------------- */
//   useEffect(() => {
//     if (orderId) dispatch(fetchOrderDetails(orderId));
//     return () => dispatch(resetOrderDetails());
//   }, [dispatch, orderId]);

//   /* ---------------- UI STATES ---------------- */
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
//   const [isEditingPayment, setIsEditingPayment] = useState(false);
//   const [isEditingSeller, setIsEditingSeller] = useState(false);

//   const [paymentMode, setPaymentMode] = useState('Prepaid');

//   const { loading: sellerLoading, success: sellerSuccess, error: sellerError } = useSelector((state) => state.updateSeller);

//   useEffect(() => {
//     if (sellerSuccess) {
//       setIsEditingSeller(false);
//       dispatch(fetchOrderDetails(orderId)); // refresh data
//       dispatch(resetUpdateSeller());
//     }
//   }, [sellerSuccess, dispatch, orderId]);

//   const [seller, setSeller] = useState({
//     name: '',
//     address: '',
//     number: ''
//   });
//   const [tempSeller, setTempSeller] = useState(seller);

//   /* ---------------- LOADERS ---------------- */
//   if (loading) {
//     return (
//       <Box p={3}>
//         <Typography>Loading order details…</Typography>
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box p={3}>
//         <Typography color="error">Failed to load order details</Typography>
//       </Box>
//     );
//   }

//   if (!data) return null;

//   /* ---------------- SAFE DATA ---------------- */
//   const header = data.header || {};
//   const pickup = data.deliveryDetails?.pickup || {};
//   const drop = data.deliveryDetails?.drop || {};
//   const payment = data.paymentDetails || {};
//   const sellerApi = data.sellerDetails || {};
//   const tracker = data.shipmentTracker || {};

//   /* ---------------- ACTION BUTTONS ---------------- */
//   const renderActionButtons = () => {
//     switch (header.status) {
//       case 'ReadyToShip':
//         return (
//           <Stack direction="row" spacing={1}>
//             <Button variant="contained" startIcon={<LocalShippingIcon />}>
//               Add to Pickup
//             </Button>
//             <Button variant="outlined" color="error" startIcon={<CancelIcon />}>
//               Cancel Shipment
//             </Button>
//           </Stack>
//         );
//       default:
//         return (
//           <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
//             Need Help
//           </Button>
//         );
//     }
//   };

//   /* ---------------- SELLER EDIT ---------------- */
//   const handleOpenEditSeller = () => {
//     setTempSeller({
//       name: sellerApi.name || '',
//       address: sellerApi.address || '',
//       number: sellerApi.phone || ''
//     });
//     setIsEditingSeller(true);
//   };

//   const handleSaveSeller = () => {
//     dispatch(
//       updateSeller({
//         orderId,
//         sellerName: tempSeller.name,
//         address: tempSeller.address,
//         phone: tempSeller.number
//       })
//     );
//   };

//   return (
//     <Box p={3} sx={{ background: '#fff', minHeight: '100vh', maxWidth: '80vw' }}>
//       <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
//         ← Order Details
//       </Typography>

//       <Card sx={{ borderRadius: 3 }}>
//         <CardContent>
//           {/* ================= HEADER ================= */}
//           <Grid container spacing={2}>
//             <Grid item xs={12} md={8}>
//               <Typography variant="h6">AWB# {header.awb}</Typography>
//               <Typography variant="body2">{header.displayOrderId}</Typography>
//             </Grid>

//             <Grid item xs={12} md={4} textAlign="right">
//               {renderActionButtons()}
//             </Grid>

//             <Grid item xs={12}>
//               <Stack direction="row" spacing={2} flexWrap="wrap">
//                 <Chip
//                   label={header.status}
//                   sx={{
//                     bgcolor: '#e0f2fe',
//                     color: '#0369a1',
//                     fontWeight: 600
//                   }}
//                 />

//                 <Chip
//                   icon={<CalendarTodayIcon />}
//                   label={`Manifested On: ${header.manifestDate ? new Date(header.manifestDate).toLocaleDateString() : '-'}`}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<DirectionsCarIcon />}
//                   label={header.deliveryType}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<ConfirmationNumberOutlinedIcon />}
//                   label={`${header.supportTickets} Support Tickets`}
//                   variant="outlined"
//                   sx={{
//                     borderColor: '#2563eb',
//                     color: '#2563eb',
//                     fontWeight: 600,
//                     '& .MuiChip-icon': { color: '#2563eb' }
//                   }}
//                 />

//                 {header.isBadAddress && (
//                   <Chip
//                     icon={<LocationOnIcon />}
//                     label="Bad Address"
//                     sx={{
//                       bgcolor: '#fee2e2',
//                       color: '#b91c1c',
//                       fontWeight: 600,
//                       '& .MuiChip-icon': { color: '#b91c1c' }
//                     }}
//                   />
//                 )}
//               </Stack>
//             </Grid>
//           </Grid>

//           <Divider sx={{ my: 2 }} />

//           <Grid container spacing={2}>
//             {/* ================= LEFT ================= */}
//             <Grid item xs={12} md={8}>
//               <Stack spacing={2}>
//                 {/* DELIVERY DETAILS */}
//                 <Paper sx={{ p: 2 }} variant="outlined">
//                   <Typography fontWeight={600}>Pickup Address</Typography>
//                   <Typography>{pickup.name}</Typography>
//                   <Typography>{pickup.address}</Typography>
//                   <Typography>{pickup.pincode}</Typography>

//                   <Typography fontWeight={600} mt={2}>
//                     Delivery Address
//                   </Typography>
//                   <Typography>{drop.name}</Typography>
//                   <Typography>{drop.address}</Typography>
//                   <Typography>{drop.pincode}</Typography>

//                   <IconButton sx={{ float: 'right' }} onClick={() => setOpenEditDialog(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Paper>

//                 {/* PAYMENT DETAILS */}
//                 {isEditingPayment ? (
//                   <EditPaymentDetailsForm
//                     initialPaymentMode={payment.mode}
//                     onSave={(m) => {
//                       setPaymentMode(m);
//                       setIsEditingPayment(false);
//                     }}
//                     onCancel={() => setIsEditingPayment(false)}
//                   />
//                 ) : (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <Stack direction="row" justifyContent="space-between">
//                       <Typography fontWeight={600}>Payment Details</Typography>
//                       <IconButton onClick={() => setIsEditingPayment(true)}>
//                         <EditIcon />
//                       </IconButton>
//                     </Stack>
//                     <Typography>Mode: {payment.mode}</Typography>
//                     <Typography fontWeight={600}>
//                       Grand Total: ₹{payment.grandTotal} ({payment.itemCount} items)
//                     </Typography>
//                   </Paper>
//                 )}

//                 {/* SELLER DETAILS */}
//                 {isEditingSeller ? (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <TextField
//                       fullWidth
//                       label="Name"
//                       value={tempSeller.name}
//                       onChange={(e) => setTempSeller({ ...tempSeller, name: e.target.value })}
//                     />
//                     <TextField
//                       fullWidth
//                       label="Address"
//                       sx={{ mt: 2 }}
//                       value={tempSeller.address}
//                       onChange={(e) => setTempSeller({ ...tempSeller, address: e.target.value })}
//                     />
//                     <TextField
//                       fullWidth
//                       label="Phone"
//                       sx={{ mt: 2 }}
//                       value={tempSeller.number}
//                       onChange={(e) => setTempSeller({ ...tempSeller, number: e.target.value })}
//                     />
//                     <Stack direction="row" spacing={2} mt={2}>
//                       <Button variant="contained" onClick={handleSaveSeller} disabled={sellerLoading}>
//                         {sellerLoading ? 'Saving...' : 'Save'}
//                       </Button>
//                       <Button onClick={() => setIsEditingSeller(false)}>Cancel</Button>
//                       {sellerError && (
//                         <Typography color="error" mt={1}>
//                           {sellerError}
//                         </Typography>
//                       )}
//                     </Stack>
//                   </Paper>
//                 ) : (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <Stack direction="row" justifyContent="space-between">
//                       <Typography fontWeight={600}>Seller Details</Typography>
//                       <IconButton onClick={handleOpenEditSeller}>
//                         <EditIcon />
//                       </IconButton>
//                     </Stack>
//                     <Typography>Name: {sellerApi.name}</Typography>
//                     <Typography>Address: {sellerApi.address}</Typography>
//                     <Typography>Phone: {sellerApi.phone}</Typography>
//                   </Paper>
//                 )}
//               </Stack>
//             </Grid>

//             {/* ================= RIGHT ================= */}
//             <Card
//               sx={{
//                 width: 350,
//                 ml: 2,
//                 p: 2,
//                 borderRadius: 2,
//                 boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
//               }}
//             >
//               {/* Header */}
//               <Stack direction="row" spacing={1} alignItems="center" mb={2}>
//                 <ListIcon sx={{ color: '#64748b' }} />
//                 <Typography fontWeight={600}>Shipment Tracker</Typography>
//               </Stack>

//               {/* AWB + Package */}
//               <Stack spacing={1} mb={2}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography variant="body2" color="text.secondary">
//                     AWB No
//                   </Typography>
//                   <Typography fontWeight={500}>{data.shipmentTracker.awb}</Typography>
//                 </Stack>

//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography variant="body2" color="text.secondary">
//                     Package Details
//                   </Typography>
//                   <Stack direction="row" spacing={1} alignItems="center">
//                     <InventoryIcon fontSize="small" />
//                     <Typography variant="body2">{data.shipmentTracker.dimensions}</Typography>
//                   </Stack>
//                 </Stack>

//                 <Stack direction="row" justifyContent="space-between" alignItems="center">
//                   <Typography variant="body2" color="text.secondary">
//                     Weight
//                   </Typography>
//                   <Stack direction="row" spacing={1} alignItems="center">
//                     <Typography variant="body2">{data.shipmentTracker.weight}</Typography>
//                     {/* <IconButton size="small">
//                       <EditIcon fontSize="small" />
//                     </IconButton> */}
//                   </Stack>
//                 </Stack>
//               </Stack>

//               <Divider sx={{ my: 2 }} />

//               {/* ================= TIMELINE ================= */}
//               <Box sx={{ ml: 1 }}>
//                 {data.shipmentTracker.timeline.map((step, index, arr) => {
//                   const iconsMap = {
//                     'Ready To Ship': <LocalMallIcon fontSize="small" />,
//                     ReadyToShip: <LocalMallIcon fontSize="small" />,
//                     'Scheduled for Pickup': <InventoryIcon fontSize="small" />,
//                     'In-transit': <LocalShippingIcon fontSize="small" />,
//                     'Out for delivery': <DirectionsBikeIcon fontSize="small" />,
//                     Delivered: <CheckCircleIcon fontSize="small" />
//                   };

//                   return (
//                     <Box key={index} sx={{ position: 'relative', pl: 4, pb: 3 }}>
//                       {/* Connector line */}
//                       {index !== arr.length - 1 && (
//                         <Box
//                           sx={{
//                             position: 'absolute',
//                             left: 14,
//                             top: 32,
//                             width: 2,
//                             height: '100%',
//                             bgcolor: step.completed ? '#2563eb' : '#e5e7eb'
//                           }}
//                         />
//                       )}

//                       {/* Circle Icon */}
//                       <Box
//                         sx={{
//                           position: 'absolute',
//                           left: 0,
//                           top: 0,
//                           width: 32,
//                           height: 32,
//                           borderRadius: '50%',
//                           bgcolor: step.completed ? '#2563eb' : '#fff',
//                           border: '2px solid #2563eb',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           color: step.completed ? '#fff' : '#2563eb'
//                         }}
//                       >
//                         {iconsMap[step.status] || <LocalShippingIcon fontSize="small" />}
//                       </Box>

//                       {/* Text */}
//                       <Typography fontWeight={step.completed ? 600 : 500}>{step.status}</Typography>

//                       {step.date && (
//                         <Typography variant="caption" color="text.secondary">
//                           {new Date(step.date).toLocaleString()}
//                         </Typography>
//                       )}

//                       {step.sub && (
//                         <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block' }}>
//                           {step.sub}
//                         </Typography>
//                       )}

//                       {/* Actions */}
//                       {step.actions && (
//                         <Stack direction="row" spacing={2} mt={0.5}>
//                           {step.actions.map((action, i) => (
//                             <Typography
//                               key={i}
//                               variant="caption"
//                               sx={{
//                                 color: '#2563eb',
//                                 cursor: 'pointer',
//                                 fontWeight: 500
//                               }}
//                               onClick={() => {
//                                 if (action.label === 'More info') {
//                                   setOpenDialog(true);
//                                 }
//                               }}
//                             >
//                               {action.label}
//                             </Typography>
//                           ))}
//                         </Stack>
//                       )}
//                     </Box>
//                   );
//                 })}
//               </Box>
//             </Card>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* ================= DIALOGS ================= */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <TransitHistory />
//       </Dialog>

//       <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
//         <EditShippingAddressForm onClose={() => setOpenEditDialog(false)} />
//       </Dialog>

//       <PackageDetailsDialog open={openEditWeightDialog} onClose={() => setOpenEditWeightDialog(false)} />
//     </Box>
//   );
// };

// export default OrderDetails;



// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import {
//   Box,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   Divider,
//   Grid,
//   Paper,
//   Chip,
//   Stack,
//   IconButton,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogContentText,
//   DialogActions,
//   CircularProgress
// } from '@mui/material';

// import CancelIcon from '@mui/icons-material/Cancel';
// import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import ListIcon from '@mui/icons-material/List';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import EditIcon from '@mui/icons-material/Edit';
// import InventoryIcon from '@mui/icons-material/Inventory';
// import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import LocalMallIcon from '@mui/icons-material/LocalMall';
// import PersonIcon from '@mui/icons-material/Person';
// import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
// import TransitHistory from './MoreInfo';
// import EditShippingAddressForm from './EditShipingAddress';
// import EditPaymentDetailsForm from './EditPaymentDetail';
// import PackageDetailsDialog from './Weight';
// import { updateSeller, resetUpdateSeller } from '../../../../api/myOrder/edit-order/updateSellerSlice';
// import { fetchOrderDetails, resetOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';
// import { cancelOrder, resetCancelOrderState } from '../../../../api/myOrder/cancelOrderSlice'; // Import cancel slice
// import AddToPickupDialog from '../../AddToPickupDialog';



// //  ADD THESE IMPORTS
// import { updateDeliveryAddress, resetUpdateDelivery } from '../../../../api/myOrder/edit-order/updateDeliverySlice';
// import { updatePaymentDetails, resetUpdatePayment } from '../../../../api/myOrder/edit-order/updatePaymentSlice';
// import { updateWeight, resetUpdateWeight } from '../../../../api/myOrder/edit-order/updateWeightSlice';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { data, loading, error } = useSelector((state) => state.orderDetails);

//   //  ADD THESE SELECTORS
//   const updateSellerState = useSelector((state) => state.updateSeller || {});
//   const [openPickupDialog, setOpenPickupDialog] = useState(false);
//   const [selectedShipments, setSelectedShipments] = useState([]);
//   const updateDeliveryState = useSelector((state) => state.updateDelivery || {});
//   const updatePaymentState = useSelector((state) => state.updatePayment || {});
//   const updateWeightState = useSelector((state) => state.updateWeight || {});
//   const cancelOrderState = useSelector((state) => state.cancelOrder || {}); // Cancel order state

//   //  ADD THESE STATES FOR SELLER EDIT
//   const [isEditingSeller, setIsEditingSeller] = useState(false);
//   const [sellerForm, setSellerForm] = useState({
//     name: '',
//     address: '',
//     gstin: '',
//     phone: '',
//     invoiceNumber: '',
//     ewaybilNumber: ''
//   });

//   //  ADD STATE FOR CANCEL DIALOG
//   const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

//   /* ---------------- API CALL ---------------- */
//   useEffect(() => {
//     if (orderId) dispatch(fetchOrderDetails(orderId));
//      setOpenPickupDialog(false);
//     return () => {
//       dispatch(resetOrderDetails());
//       dispatch(resetCancelOrderState()); // Reset cancel state on unmount
//     };
//   }, [dispatch, orderId]);

//   useEffect(() => {
//   if (orderId) {
//     setSelectedShipments([orderId]);
//   }
// }, [orderId]);


//   /* ---------------- INITIALIZE SELLER FORM ---------------- */
//   useEffect(() => {
//     if (data?.sellerDetails) {
//       setSellerForm({
//         name: data.sellerDetails.name || '',
//         address: data.sellerDetails.address || '',
//         gstin: data.sellerDetails.gstin || '',
//         phone: data.sellerDetails.phone || '',
//         invoiceNumber: data.sellerDetails.invoiceNumber || '',
//         ewaybilNumber: data.sellerDetails.ewaybilNumber || ''
//       });
//     }
//   }, [data]);

//   /* ---------------- AUTO-REFRESH AFTER EDITS ---------------- */
//   useEffect(() => {
//     if (updateSellerState.success) {
//       // Refresh data
//       dispatch(fetchOrderDetails(orderId));

//       // Show success toast
//       toast.success('Seller details updated successfully!');

//       // Close edit mode
//       setIsEditingSeller(false);

//       // Reset success state after delay
//       setTimeout(() => {
//         dispatch(resetUpdateSeller());
//       }, 2000);
//     }
//   }, [updateSellerState.success, orderId, dispatch]);

//   useEffect(() => {
//     if (updateDeliveryState.success || updatePaymentState.success || updateWeightState.success) {
//       // Refresh data
//       dispatch(fetchOrderDetails(orderId));

//       // Reset success states
//       setTimeout(() => {
//         dispatch(resetUpdateDelivery());
//         dispatch(resetUpdatePayment());
//         dispatch(resetUpdateWeight());
//       }, 1000);
//     }
//   }, [
//     updateDeliveryState.success,
//     updatePaymentState.success,
//     updateWeightState.success,
//     orderId,
//     dispatch
//   ]);

//   /* ---------------- AUTO-REFRESH AFTER CANCELLATION ---------------- */
//   useEffect(() => {
//     if (cancelOrderState.success) {
//       // Show success toast
//       toast.success(cancelOrderState.message || 'Order cancelled successfully!');

//       // Close cancel dialog
//       setCancelDialogOpen(false);

//       // Refresh order details
//       dispatch(fetchOrderDetails(orderId));

//       // Reset cancel state after delay
//       setTimeout(() => {
//         dispatch(resetCancelOrderState());
//       }, 2000);
//     }

//     if (cancelOrderState.error) {
//       toast.error(cancelOrderState.error);
//     }
//   }, [cancelOrderState.success, cancelOrderState.error, cancelOrderState.message, orderId, dispatch]);

//   /* ---------------- UI STATES ---------------- */
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
//   const [isEditingPayment, setIsEditingPayment] = useState(false);

//   const [paymentMode, setPaymentMode] = useState('Prepaid');

//   /* ---------------- CANCEL ORDER HANDLERS ---------------- */
//   const handleCancelOrderClick = () => {
//     setCancelDialogOpen(true);
//   };

//   const handleConfirmCancel = () => {
//     dispatch(cancelOrder({ orderId }));
//   };

//   const handleCloseCancelDialog = () => {
//     setCancelDialogOpen(false);
//     dispatch(resetCancelOrderState());
//   };

//   /* ---------------- LOADERS ---------------- */
//   if (loading) {
//     return (
//       <Box p={3} display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box p={3}>
//         <Typography color="error">Failed to load order details: {error}</Typography>
//         <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
//           Go Back
//         </Button>
//       </Box>
//     );
//   }

//   if (!data) return null;

//   /* ---------------- SAFE DATA ---------------- */
//   const header = data.header || {};
//   const pickup = data.deliveryDetails?.pickup || {};
//   const drop = data.deliveryDetails?.drop || {};
//   const payment = data.paymentDetails || {};
//   const sellerApi = data.sellerDetails || {};
//   const tracker = data.shipmentTracker || {};

//   /* ---------------- ACTION BUTTONS ---------------- */
//   const renderActionButtons = () => {
//     switch (header.status) {
//       case 'ReadyToShip':
//         return (
//           <Stack direction="row" spacing={1}>
//             <Button variant="contained" startIcon={<LocalShippingIcon />} onClick={() => setOpenPickupDialog(true)}>
//               Add to Pickup
//             </Button>
//             <AddToPickupDialog
//               open={openPickupDialog}
//               onClose={() => setOpenPickupDialog(false)}
//               selectedShipments={selectedShipments}
//             />
//             <Button
//               variant="outlined"
//               color="error"
//               startIcon={<CancelIcon />}
//               onClick={handleCancelOrderClick}
//               disabled={cancelOrderState.loading}
//             >
//               {cancelOrderState.loading ? 'Cancelling...' : 'Cancel Shipment'}
//             </Button>
//           </Stack>
//         );
//       default:
//         return (
//           <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
//             Need Help
//           </Button>
//         );
//     }
//   };

//   /* ---------------- SELLER FORM HANDLERS ---------------- */
//   const handleSellerFieldChange = (field, value) => {
//     setSellerForm(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const handleSaveSeller = () => {
//     dispatch(
//       updateSeller({
//         orderId,
//         ...sellerForm
//       })
//     ).then((action) => {
//       if (action.type === 'updateSeller/rejected') {
//         toast.error(`Failed to update seller: ${action.payload}`);
//       }
//     });
//   };

//   return (
//     <Box p={3} sx={{ background: '#fff', minHeight: '100vh', maxWidth: '80vw' }}>
//       <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
//         ← Order Details
//       </Typography>

//       <Card sx={{ borderRadius: 3 }}>
//         <CardContent>
//           {/* ================= HEADER ================= */}
//           <Grid container spacing={2}>
//             <Grid item xs={12} md={8}>
//               <Typography variant="h6">AWB# {header.awb}</Typography>
//               <Typography variant="body2">{header.displayOrderId}</Typography>
//             </Grid>

//             <Grid item xs={12} md={4} textAlign="right">
//               {renderActionButtons()}
//             </Grid>

//             <Grid item xs={12}>
//               <Stack direction="row" spacing={2} flexWrap="wrap">
//                 <Chip
//                   label={header.status}
//                   sx={{
//                     bgcolor: '#e0f2fe',
//                     color: '#0369a1',
//                     fontWeight: 600
//                   }}
//                 />

//                 <Chip
//                   icon={<CalendarTodayIcon />}
//                   label={`Manifested On: ${header.manifestDate ? new Date(header.manifestDate).toLocaleDateString() : '-'}`}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<DirectionsCarIcon />}
//                   label={header.deliveryType}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<ConfirmationNumberOutlinedIcon />}
//                   label={`${header.supportTickets} Support Tickets`}
//                   variant="outlined"
//                   sx={{
//                     borderColor: '#2563eb',
//                     color: '#2563eb',
//                     fontWeight: 600,
//                     '& .MuiChip-icon': { color: '#2563eb' }
//                   }}
//                 />

//                 {header.isBadAddress && (
//                   <Chip
//                     icon={<LocationOnIcon />}
//                     label="Bad Address"
//                     sx={{
//                       bgcolor: '#fee2e2',
//                       color: '#b91c1c',
//                       fontWeight: 600,
//                       '& .MuiChip-icon': { color: '#b91c1c' }
//                     }}
//                   />
//                 )}
//               </Stack>
//             </Grid>
//           </Grid>

//           <Divider sx={{ my: 2 }} />

//           <Grid container spacing={2}>
//             {/* ================= LEFT ================= */}
//             <Grid item xs={12} md={8}>
//               <Stack spacing={2}>
//                 {/* DELIVERY DETAILS */}
//                 <Paper sx={{ p: 2 }} variant="outlined">
//                   <Typography fontWeight={600}>Pickup Address</Typography>
//                   <Typography>{pickup.name}</Typography>
//                   <Typography>{pickup.address}</Typography>
//                   <Typography>{pickup.pincode}</Typography>

//                   <Typography fontWeight={600} mt={2}>
//                     Delivery Address
//                   </Typography>
//                   <Typography>{drop.name}</Typography>
//                   <Typography>{drop.address}</Typography>
//                   <Typography>{drop.pincode}</Typography>

//                   <IconButton sx={{ float: 'right' }} onClick={() => setOpenEditDialog(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Paper>

//                 {/* PAYMENT DETAILS */}
//                 {isEditingPayment ? (
//                   <EditPaymentDetailsForm
//                     initialPaymentMode={payment.mode}
//                     onSave={(m) => {
//                       setPaymentMode(m);
//                       setIsEditingPayment(false);
//                     }}
//                     onCancel={() => setIsEditingPayment(false)}
//                   />
//                 ) : (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <Stack direction="row" justifyContent="space-between">
//                       <Typography fontWeight={600}>Payment Details</Typography>
//                       <IconButton onClick={() => setIsEditingPayment(true)}>
//                         <EditIcon />
//                       </IconButton>
//                     </Stack>
//                     <Typography>Mode: {payment.mode}</Typography>
//                     <Typography fontWeight={600}>
//                       Grand Total: ₹{payment.grandTotal} ({payment.itemCount} items)
//                     </Typography>
//                   </Paper>
//                 )}

//                 {/*  SELLER DETAILS - UPDATED VERSION */}
//                 {isEditingSeller ? (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <Typography variant="subtitle1" fontWeight={600} mb={2}>
//                       Edit Seller Details
//                     </Typography>

//                     <TextField
//                       fullWidth
//                       label="Seller Name"
//                       value={sellerForm.name}
//                       onChange={(e) => handleSellerFieldChange('name', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Seller Address"
//                       value={sellerForm.address}
//                       onChange={(e) => handleSellerFieldChange('address', e.target.value)}
//                       margin="normal"
//                       size="small"
//                       multiline
//                       rows={2}
//                     />

//                     <TextField
//                       fullWidth
//                       label="GSTIN"
//                       value={sellerForm.gstin}
//                       onChange={(e) => handleSellerFieldChange('gstin', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Mobile Number"
//                       value={sellerForm.phone}
//                       onChange={(e) => handleSellerFieldChange('phone', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Invoice Number"
//                       value={sellerForm.invoiceNumber}
//                       onChange={(e) => handleSellerFieldChange('invoiceNumber', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="E-Way Bill Number"
//                       value={sellerForm.ewaybilNumber}
//                       onChange={(e) => handleSellerFieldChange('ewaybilNumber', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <Stack direction="row" spacing={2} mt={3} justifyContent="flex-end">
//                       <Button
//                         variant="outlined"
//                         onClick={() => setIsEditingSeller(false)}
//                         disabled={updateSellerState.loading}
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         variant="contained"
//                         onClick={handleSaveSeller}
//                         disabled={updateSellerState.loading}
//                       >
//                         {updateSellerState.loading ? 'Saving...' : 'Save Changes'}
//                       </Button>
//                     </Stack>

//                     {updateSellerState.error && (
//                       <Typography color="error" mt={2} variant="body2">
//                         Error: {updateSellerState.error}
//                       </Typography>
//                     )}
//                   </Paper>
//                 ) : (
//                   <Paper sx={{ p: 2 }} variant="outlined">
//                     <Stack direction="row" justifyContent="space-between" alignItems="center">
//                       <Typography variant="subtitle1" fontWeight={600}>
//                         Seller Details
//                       </Typography>
//                       <IconButton
//                         size="small"
//                         onClick={() => setIsEditingSeller(true)}
//                       >
//                         <EditIcon fontSize="small" />
//                       </IconButton>
//                     </Stack>

//                     <Stack spacing={1} mt={2}>
//                       <Stack direction="row" justifyContent="space-between">
//                         <Typography variant="body2" color="text.secondary">Name:</Typography>
//                         <Typography variant="body2" fontWeight={500}>{sellerForm.name || '-'}</Typography>
//                       </Stack>

//                       <Stack direction="row" justifyContent="space-between">
//                         <Typography variant="body2" color="text.secondary">Address:</Typography>
//                         <Typography variant="body2" textAlign="right">{sellerForm.address || '-'}</Typography>
//                       </Stack>

//                       <Stack direction="row" justifyContent="space-between">
//                         <Typography variant="body2" color="text.secondary">GSTIN:</Typography>
//                         <Typography variant="body2">{sellerForm.gstin || '-'}</Typography>
//                       </Stack>

//                       <Stack direction="row" justifyContent="space-between">
//                         <Typography variant="body2" color="text.secondary">Phone:</Typography>
//                         <Typography variant="body2">{sellerForm.phone || '-'}</Typography>
//                       </Stack>

//                       {sellerForm.invoiceNumber && (
//                         <Stack direction="row" justifyContent="space-between">
//                           <Typography variant="body2" color="text.secondary">Invoice No:</Typography>
//                           <Typography variant="body2">{sellerForm.invoiceNumber}</Typography>
//                         </Stack>
//                       )}

//                       {sellerForm.ewaybilNumber && (
//                         <Stack direction="row" justifyContent="space-between">
//                           <Typography variant="body2" color="text.secondary">E-Way Bill:</Typography>
//                           <Typography variant="body2">{sellerForm.ewaybilNumber}</Typography>
//                         </Stack>
//                       )}
//                     </Stack>
//                   </Paper>
//                 )}
//               </Stack>
//             </Grid>

//             {/* ================= RIGHT ================= */}
//             <Card
//               sx={{
//                 width: 350,
//                 ml: 2,
//                 p: 2,
//                 borderRadius: 2,
//                 boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
//               }}
//             >
//               {/* Header */}
//               <Stack direction="row" spacing={1} alignItems="center" mb={2}>
//                 <ListIcon sx={{ color: '#64748b' }} />
//                 <Typography fontWeight={600}>Shipment Tracker</Typography>
//               </Stack>

//               {/* AWB + Package */}
//               <Stack spacing={1} mb={2}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography variant="body2" color="text.secondary">
//                     AWB No
//                   </Typography>
//                   <Typography fontWeight={500}>{tracker.awb}</Typography>
//                 </Stack>

//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography variant="body2" color="text.secondary">
//                     Package Details
//                   </Typography>
//                   <Stack direction="row" spacing={1} alignItems="center">
//                     <InventoryIcon fontSize="small" />
//                     <Typography variant="body2">{tracker.dimensions}</Typography>
//                   </Stack>
//                 </Stack>

//                 {/*  UPDATE WEIGHT SECTION WITH EDIT BUTTON */}
//                 <Stack direction="row" justifyContent="space-between" alignItems="center">
//                   <Typography variant="body2" color="text.secondary">
//                     Weight
//                   </Typography>
//                   <Stack direction="row" spacing={1} alignItems="center">
//                     <Typography variant="body2">{tracker.weight}</Typography>
//                     <IconButton
//                       size="small"
//                       onClick={() => setOpenEditWeightDialog(true)}
//                     >
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                   </Stack>
//                 </Stack>
//               </Stack>

//               <Divider sx={{ my: 2 }} />

//               {/* ================= TIMELINE ================= */}
//               <Box sx={{ ml: 1 }}>
//                 {tracker.timeline && tracker.timeline.map((step, index, arr) => {
//                   const iconsMap = {
//                     'Ready To Ship': <LocalMallIcon fontSize="small" />,
//                     ReadyToShip: <LocalMallIcon fontSize="small" />,
//                     'Scheduled for Pickup': <InventoryIcon fontSize="small" />,
//                     'In-transit': <LocalShippingIcon fontSize="small" />,
//                     'Out for delivery': <DirectionsBikeIcon fontSize="small" />,
//                     Delivered: <CheckCircleIcon fontSize="small" />
//                   };

//                   return (
//                     <Box key={index} sx={{ position: 'relative', pl: 4, pb: 3 }}>
//                       {/* Connector line */}
//                       {index !== arr.length - 1 && (
//                         <Box
//                           sx={{
//                             position: 'absolute',
//                             left: 14,
//                             top: 32,
//                             width: 2,
//                             height: '100%',
//                             bgcolor: step.completed ? '#2563eb' : '#e5e7eb'
//                           }}
//                         />
//                       )}

//                       {/* Circle Icon */}
//                       <Box
//                         sx={{
//                           position: 'absolute',
//                           left: 0,
//                           top: 0,
//                           width: 32,
//                           height: 32,
//                           borderRadius: '50%',
//                           bgcolor: step.completed ? '#2563eb' : '#fff',
//                           border: '2px solid #2563eb',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           color: step.completed ? '#fff' : '#2563eb'
//                         }}
//                       >
//                         {iconsMap[step.status] || <LocalShippingIcon fontSize="small" />}
//                       </Box>

//                       {/* Text */}
//                       <Typography fontWeight={step.completed ? 600 : 500}>{step.status}</Typography>

//                       {step.date && (
//                         <Typography variant="caption" color="text.secondary">
//                           {new Date(step.date).toLocaleString()}
//                         </Typography>
//                       )}

//                       {step.sub && (
//                         <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block' }}>
//                           {step.sub}
//                         </Typography>
//                       )}

//                       {/* Actions */}
//                       {step.actions && (
//                         <Stack direction="row" spacing={2} mt={0.5}>
//                           {step.actions.map((action, i) => (
//                             <Typography
//                               key={i}
//                               variant="caption"
//                               sx={{
//                                 color: '#2563eb',
//                                 cursor: 'pointer',
//                                 fontWeight: 500
//                               }}
//                               onClick={() => {
//                                 if (action.label === 'More info') {
//                                   setOpenDialog(true);
//                                 }
//                               }}
//                             >
//                               {action.label}
//                             </Typography>
//                           ))}
//                         </Stack>
//                       )}
//                     </Box>
//                   );
//                 })}
//               </Box>
//             </Card>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* ================= DIALOGS ================= */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <TransitHistory />
//       </Dialog>

//       <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
//         <EditShippingAddressForm onClose={() => setOpenEditDialog(false)} />
//       </Dialog>

//       {/*  UPDATE PACKAGE DETAILS DIALOG */}
//       <PackageDetailsDialog
//         open={openEditWeightDialog}
//         onClose={() => setOpenEditWeightDialog(false)}
//         orderId={orderId}
//         initialData={{
//           length: 15,
//           width: 5,
//           height: 15,
//           weight: tracker.weight ? parseInt(tracker.weight.replace(' gm', '')) : 1000
//         }}
//       />

//       {/*  CANCEL ORDER CONFIRMATION DIALOG */}
//       <Dialog
//         open={cancelDialogOpen}
//         onClose={handleCloseCancelDialog}
//         aria-labelledby="cancel-order-dialog-title"
//         aria-describedby="cancel-order-dialog-description"
//       >
//         <DialogTitle id="cancel-order-dialog-title">
//           Cancel Order Confirmation
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="cancel-order-dialog-description">
//             Are you sure you want to cancel order <strong>{header.displayOrderId}</strong>?
//             This action cannot be undone.
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button
//             onClick={handleCloseCancelDialog}
//             disabled={cancelOrderState.loading}
//           >
//             No, Keep Order
//           </Button>
//           <Button
//             onClick={handleConfirmCancel}
//             color="error"
//             variant="contained"
//             disabled={cancelOrderState.loading}
//             startIcon={cancelOrderState.loading ? <CircularProgress size={20} /> : <CancelIcon />}
//           >
//             {cancelOrderState.loading ? 'Cancelling...' : 'Yes, Cancel Order'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default OrderDetails;


// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import {
//   Box,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   Divider,
//   Grid,
//   Paper,
//   Chip,
//   Stack,
//   IconButton,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogContentText,
//   DialogActions,
//   CircularProgress
// } from '@mui/material';

// import CancelIcon from '@mui/icons-material/Cancel';
// import EditIcon from '@mui/icons-material/Edit';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import InventoryIcon from '@mui/icons-material/Inventory';
// import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import LocalMallIcon from '@mui/icons-material/LocalMall';

// import TransitHistory from './MoreInfo';
// import EditShippingAddressForm from './EditShipingAddress';
// import EditPaymentDetailsForm from './EditPaymentDetail';
// import PackageDetailsDialog from './Weight';

// import { fetchOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { data, loading } = useSelector((state) => state.orderDetails);

//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
//   const [isEditingPayment, setIsEditingPayment] = useState(false);

//   useEffect(() => {
//     if (orderId) dispatch(fetchOrderDetails(orderId));
//   }, [orderId, dispatch]);

//   if (loading) {
//     return (
//       <Box minHeight="60vh" display="flex" justifyContent="center" alignItems="center">
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (!data) return null;

//   const pickup = data.deliveryDetails?.pickup || {};
//   const drop = data.deliveryDetails?.drop || {};
//   const payment = data.paymentDetails || {};
//   const tracker = data.shipmentTracker || {};

//   return (
//     <Box p={3}>
//       <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
//         ← Order Details
//       </Typography>

//       <Card>
//         <CardContent>

//           {/* ================= ROW 1 ================= */}
//           <Grid container spacing={2}>

//             {/* PAYMENT DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography fontWeight={600}>Payment Details</Typography>
//                   <IconButton onClick={() => setIsEditingPayment(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Stack>

//                 <Typography>Mode: {payment.mode}</Typography>
//                 <Typography fontWeight={600}>
//                   ₹{payment.grandTotal} ({payment.itemCount} items)
//                 </Typography>
//               </Paper>
//             </Grid>

//             {/* DELIVERY DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography fontWeight={600}>Delivery Details</Typography>
//                   <IconButton onClick={() => setOpenEditDialog(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Stack>

//                 <Typography fontWeight={500} mt={1}>Pickup</Typography>
//                 <Typography>{pickup.name}</Typography>
//                 <Typography>{pickup.address}</Typography>

//                 <Divider sx={{ my: 1 }} />

//                 <Typography fontWeight={500}>Drop</Typography>
//                 <Typography>{drop.name}</Typography>
//                 <Typography>{drop.address}</Typography>
//               </Paper>
//             </Grid>
//           </Grid>

//           {/* ================= ROW 2 ================= */}
//           <Grid container spacing={2} mt={1}>

//             {/* WEIGHT DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography fontWeight={600}>Package / Weight</Typography>
//                   <IconButton onClick={() => setOpenEditWeightDialog(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Stack>

//                 <Typography mt={1}>Dimensions: {tracker.dimensions}</Typography>
//                 <Typography>Weight: {tracker.weight}</Typography>
//               </Paper>
//             </Grid>

//             {/* SHIPMENT TRACKER */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2 }}>
//                 <Typography fontWeight={600} mb={2}>Shipment Tracker</Typography>

//                 {tracker.timeline?.map((step, index) => (
//                   <Box key={index} mb={2}>
//                     <Stack direction="row" spacing={1} alignItems="center">
//                       {step.completed ? (
//                         <CheckCircleIcon color="success" fontSize="small" />
//                       ) : (
//                         <LocalShippingIcon fontSize="small" />
//                       )}
//                       <Typography fontWeight={500}>{step.status}</Typography>
//                     </Stack>

//                     {step.date && (
//                       <Typography variant="caption" color="text.secondary">
//                         {new Date(step.date).toLocaleString()}
//                       </Typography>
//                     )}
//                   </Box>
//                 ))}
//               </Paper>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* ===== DIALOGS ===== */}
//       <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} fullWidth>
//         <EditShippingAddressForm onClose={() => setOpenEditDialog(false)} />
//       </Dialog>

//       <PackageDetailsDialog
//         open={openEditWeightDialog}
//         onClose={() => setOpenEditWeightDialog(false)}
//         orderId={orderId}
//       />

//       <Dialog open={isEditingPayment} onClose={() => setIsEditingPayment(false)}>
//         <EditPaymentDetailsForm onCancel={() => setIsEditingPayment(false)} />
//       </Dialog>
//     </Box>
//   );
// };

// export default OrderDetails;

// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import {
//   Box,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   Divider,
//   Grid,
//   Paper,
//   Chip,
//   Stack,
//   IconButton,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogContentText,
//   DialogActions,
//   CircularProgress
// } from '@mui/material';

// import CancelIcon from '@mui/icons-material/Cancel';
// import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import ListIcon from '@mui/icons-material/List';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import EditIcon from '@mui/icons-material/Edit';
// import InventoryIcon from '@mui/icons-material/Inventory';
// import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import LocalMallIcon from '@mui/icons-material/LocalMall';
// import PersonIcon from '@mui/icons-material/Person';
// import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
// import StoreIcon from '@mui/icons-material/Store';

// import TransitHistory from './MoreInfo';
// import EditShippingAddressForm from './EditShipingAddress';
// import EditPaymentDetailsForm from './EditPaymentDetail';
// import PackageDetailsDialog from './Weight';
// import AddToPickupDialog from '../../AddToPickupDialog';

// // API slices
// import { updateSeller, resetUpdateSeller } from '../../../../api/myOrder/edit-order/updateSellerSlice';
// import { fetchOrderDetails, resetOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';
// import { cancelOrder, resetCancelOrderState } from '../../../../api/myOrder/cancelOrderSlice';
// import { updateDeliveryAddress, resetUpdateDelivery } from '../../../../api/myOrder/edit-order/updateDeliverySlice';
// import { updatePaymentDetails, resetUpdatePayment } from '../../../../api/myOrder/edit-order/updatePaymentSlice';
// import { updateWeight, resetUpdateWeight } from '../../../../api/myOrder/edit-order/updateWeightSlice';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { data, loading, error } = useSelector((state) => state.orderDetails);

//   // API states
//   const updateSellerState = useSelector((state) => state.updateSeller || {});
//   const updateDeliveryState = useSelector((state) => state.updateDelivery || {});
//   const updatePaymentState = useSelector((state) => state.updatePayment || {});
//   const updateWeightState = useSelector((state) => state.updateWeight || {});
//   const cancelOrderState = useSelector((state) => state.cancelOrder || {});

//   // Dialog states
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
//   const [openPickupDialog, setOpenPickupDialog] = useState(false);
//   const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
//   const [selectedShipments, setSelectedShipments] = useState([]);

//   // Edit states
//   const [isEditingPayment, setIsEditingPayment] = useState(false);
//   const [isEditingSeller, setIsEditingSeller] = useState(false);
   

//   // Seller form state
//   const [sellerForm, setSellerForm] = useState({
//     name: '',
//     address: '',
//     gstin: '',
//     phone: '',
//     invoiceNumber: '',
//     ewaybilNumber: ''
//   });

//   /* ---------------- API CALL ---------------- */
//   useEffect(() => {
//     if (orderId) dispatch(fetchOrderDetails(orderId));
//     setOpenPickupDialog(false);
    
//     return () => {
//       dispatch(resetOrderDetails());
//       dispatch(resetCancelOrderState());
//     };
//   }, [dispatch, orderId]);

//   useEffect(() => {
//     if (orderId) {
//       setSelectedShipments([orderId]);
//     }
//   }, [orderId]);

//   /* ---------------- INITIALIZE SELLER FORM ---------------- */
//   useEffect(() => {
//     if (data?.sellerDetails) {
//       setSellerForm({
//         name: data.sellerDetails.name || '',
//         address: data.sellerDetails.address || '',
//         gstin: data.sellerDetails.gstin || '',
//         phone: data.sellerDetails.phone || '',
//         invoiceNumber: data.sellerDetails.invoiceNumber || '',
//         ewaybilNumber: data.sellerDetails.ewaybilNumber || ''
//       });
//     }
//   }, [data]);

//   /* ---------------- AUTO-REFRESH AFTER EDITS ---------------- */
//   useEffect(() => {
//     if (updateSellerState.success) {
//       dispatch(fetchOrderDetails(orderId));
//       toast.success('Seller details updated successfully!');
//       setIsEditingSeller(false);
//       setTimeout(() => {
//         dispatch(resetUpdateSeller());
//       }, 2000);
//     }
//   }, [updateSellerState.success, orderId, dispatch]);

//   useEffect(() => {
//     if (updateDeliveryState.success || updatePaymentState.success || updateWeightState.success) {
//       dispatch(fetchOrderDetails(orderId));
//       setTimeout(() => {
//         dispatch(resetUpdateDelivery());
//         dispatch(resetUpdatePayment());
//         dispatch(resetUpdateWeight());
//       }, 1000);
//     }
//   }, [
//     updateDeliveryState.success,
//     updatePaymentState.success,
//     updateWeightState.success,
//     orderId,
//     dispatch
//   ]);

//   /* ---------------- AUTO-REFRESH AFTER CANCELLATION ---------------- */
//   useEffect(() => {
//     if (cancelOrderState.success) {
//       toast.success(cancelOrderState.message || 'Order cancelled successfully!');
//       setCancelDialogOpen(false);
//       dispatch(fetchOrderDetails(orderId));
//       setTimeout(() => {
//         dispatch(resetCancelOrderState());
//       }, 2000);
//     }

//     if (cancelOrderState.error) {
//       toast.error(cancelOrderState.error);
//     }
//   }, [cancelOrderState.success, cancelOrderState.error, cancelOrderState.message, orderId, dispatch]);

//   /* ---------------- CANCEL ORDER HANDLERS ---------------- */
//   const handleCancelOrderClick = () => {
//     setCancelDialogOpen(true);
//   };

//   const handleConfirmCancel = () => {
//     dispatch(cancelOrder({ orderId }));
//   };

//   const handleCloseCancelDialog = () => {
//     setCancelDialogOpen(false);
//     dispatch(resetCancelOrderState());
//   };

//   /* ---------------- SELLER FORM HANDLERS ---------------- */
//   const handleSellerFieldChange = (field, value) => {
//     setSellerForm(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const handleSaveSeller = () => {
//     dispatch(
//       updateSeller({
//         orderId,
//         ...sellerForm
//       })
//     ).then((action) => {
//       if (action.type === 'updateSeller/rejected') {
//         toast.error(`Failed to update seller: ${action.payload}`);
//       }
//     });
//   };

//   /* ---------------- LOADERS ---------------- */
//   if (loading) {
//     return (
//       <Box p={3} display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box p={3}>
//         <Typography color="error">Failed to load order details: {error}</Typography>
//         <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
//           Go Back
//         </Button>
//       </Box>
//     );
//   }

//   if (!data) return null;

//   /* ---------------- SAFE DATA ---------------- */
//   const header = data.header || {};
//   const pickup = data.deliveryDetails?.pickup || {};
//   const drop = data.deliveryDetails?.drop || {};
//   const payment = data.paymentDetails || {};
//   const sellerApi = data.sellerDetails || {};
//   const tracker = data.shipmentTracker || {};

//   /* ---------------- ACTION BUTTONS ---------------- */
//   const renderActionButtons = () => {
//     switch (header.status) {
//       case 'ReadyToShip':
//         return (
//           <Stack direction="row" spacing={1}>
//             <Button variant="contained" startIcon={<LocalShippingIcon />} onClick={() => setOpenPickupDialog(true)}>
//               Add to Pickup
//             </Button>
//             <Button
//               variant="outlined"
//               color="error"
//               startIcon={<CancelIcon />}
//               onClick={handleCancelOrderClick}
//               disabled={cancelOrderState.loading}
//             >
//               {cancelOrderState.loading ? 'Cancelling...' : 'Cancel Shipment'}
//             </Button>
//           </Stack>
//         );
//       default:
//         return (
//           <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
//             Need Help
//           </Button>
//         );
//     }
//   };

//   return (
//     <Box p={3}>
//       <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
//         ← Order Details
//       </Typography>

//       {/* ================= HEADER SECTION ================= */}
//       <Card sx={{ mb: 2, borderRadius: 3 }}>
//         <CardContent>
//           <Grid container spacing={2}>
//             <Grid item xs={12} md={8}>
//               <Typography variant="h6">AWB# {header.awb}</Typography>
//               <Typography variant="body2">{header.displayOrderId}</Typography>
//             </Grid>

//             <Grid item xs={12} md={4} textAlign="right">
//               {renderActionButtons()}
//             </Grid>

//             <Grid item xs={12}>
//               <Stack direction="row" spacing={2} flexWrap="wrap">
//                 <Chip
//                   label={header.status}
//                   sx={{
//                     bgcolor: '#e0f2fe',
//                     color: '#0369a1',
//                     fontWeight: 600
//                   }}
//                 />

//                 <Chip
//                   icon={<CalendarTodayIcon />}
//                   label={`Manifested On: ${header.manifestDate ? new Date(header.manifestDate).toLocaleDateString() : '-'}`}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<DirectionsCarIcon />}
//                   label={header.deliveryType}
//                   sx={{
//                     bgcolor: '#f1f5f9',
//                     color: '#334155',
//                     fontWeight: 500,
//                     '& .MuiChip-icon': { color: '#334155' }
//                   }}
//                 />

//                 <Chip
//                   icon={<ConfirmationNumberOutlinedIcon />}
//                   label={`${header.supportTickets} Support Tickets`}
//                   variant="outlined"
//                   sx={{
//                     borderColor: '#2563eb',
//                     color: '#2563eb',
//                     fontWeight: 600,
//                     '& .MuiChip-icon': { color: '#2563eb' }
//                   }}
//                 />

//                 {header.isBadAddress && (
//                   <Chip
//                     icon={<LocationOnIcon />}
//                     label="Bad Address"
//                     sx={{
//                       bgcolor: '#fee2e2',
//                       color: '#b91c1c',
//                       fontWeight: 600,
//                       '& .MuiChip-icon': { color: '#b91c1c' }
//                     }}
//                   />
//                 )}
//               </Stack>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardContent>
//           {/* ================= ROW 1 ================= */}
//           <Grid container spacing={2}>
//             {/* PAYMENT DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography fontWeight={600}>Payment Details</Typography>
//                   <IconButton onClick={() => setIsEditingPayment(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Stack>

//                 {isEditingPayment ? (
//                   <EditPaymentDetailsForm
//                     initialPaymentMode={payment.mode}
//                     onSave={() => {
//                       setIsEditingPayment(false);
//                     }}
//                     onCancel={() => setIsEditingPayment(false)}
//                   />
//                 ) : (
//                   <>
//                     <Typography>Mode: {payment.mode}</Typography>
//                     <Typography fontWeight={600}>
//                       ₹{payment.grandTotal} ({payment.itemCount} items)
//                     </Typography>
//                   </>
//                 )}
//               </Paper>
//             </Grid>

//             {/* DELIVERY DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Typography fontWeight={600} mb={2}>Delivery Details</Typography>

//                 {/* PICKUP ADDRESS */}
//                 <Stack direction="row" spacing={1} alignItems="center">
//                   <LocationOnIcon fontSize="small" color="primary" />
//                   <Typography fontWeight={600}>Pickup Address</Typography>
//                 </Stack>
//                 <Typography>{pickup.name}</Typography>
//                 <Typography>{pickup.address}</Typography>
//                 <Typography>{pickup.pincode}</Typography>

//                 <Divider sx={{ my: 2 }} />

//                 {/* SELLER DETAILS */}
//                 {isEditingSeller ? (
//                   <Box>
//                     <Typography variant="subtitle1" fontWeight={600} mb={2}>
//                       Edit Seller Details
//                     </Typography>

//                     <TextField
//                       fullWidth
//                       label="Seller Name"
//                       value={sellerForm.name}
//                       onChange={(e) => handleSellerFieldChange('name', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Seller Address"
//                       value={sellerForm.address}
//                       onChange={(e) => handleSellerFieldChange('address', e.target.value)}
//                       margin="normal"
//                       size="small"
//                       multiline
//                       rows={2}
//                     />

//                     <TextField
//                       fullWidth
//                       label="GSTIN"
//                       value={sellerForm.gstin}
//                       onChange={(e) => handleSellerFieldChange('gstin', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Mobile Number"
//                       value={sellerForm.phone}
//                       onChange={(e) => handleSellerFieldChange('phone', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="Invoice Number"
//                       value={sellerForm.invoiceNumber}
//                       onChange={(e) => handleSellerFieldChange('invoiceNumber', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <TextField
//                       fullWidth
//                       label="E-Way Bill Number"
//                       value={sellerForm.ewaybilNumber}
//                       onChange={(e) => handleSellerFieldChange('ewaybilNumber', e.target.value)}
//                       margin="normal"
//                       size="small"
//                     />

//                     <Stack direction="row" spacing={2} mt={3} justifyContent="flex-end">
//                       <Button
//                         variant="outlined"
//                         onClick={() => setIsEditingSeller(false)}
//                         disabled={updateSellerState.loading}
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         variant="contained"
//                         onClick={handleSaveSeller}
//                         disabled={updateSellerState.loading}
//                       >
//                         {updateSellerState.loading ? 'Saving...' : 'Save Changes'}
//                       </Button>
//                     </Stack>

//                     {updateSellerState.error && (
//                       <Typography color="error" mt={2} variant="body2">
//                         Error: {updateSellerState.error}
//                       </Typography>
//                     )}
//                   </Box>
//                 ) : (
//                   <>
//                     <Stack direction="row" justifyContent="space-between" alignItems="center">
//                       <Stack direction="row" spacing={1} alignItems="center">
//                         <StoreIcon fontSize="small" color="primary" />
//                         <Typography fontWeight={600}>Seller Details</Typography>
//                       </Stack>
//                       <IconButton
//                         size="small"
//                         onClick={() => setIsEditingSeller(true)}
//                       >
//                         <EditIcon fontSize="small" />
//                       </IconButton>
//                     </Stack>

//                     <Typography>{sellerForm.name}</Typography>
//                     <Typography>{sellerForm.address}</Typography>
//                     <Typography>{sellerForm.phone}</Typography>
                    
//                     {sellerForm.gstin && <Typography>GSTIN: {sellerForm.gstin}</Typography>}
//                     {sellerForm.invoiceNumber && <Typography>Invoice: {sellerForm.invoiceNumber}</Typography>}
//                     {sellerForm.ewaybilNumber && <Typography>E-Way Bill: {sellerForm.ewaybilNumber}</Typography>}
//                   </>
//                 )}

//                 <Divider sx={{ my: 2 }} />

//                 {/* DELIVERY ADDRESS */}
//                 <Stack direction="row" spacing={1} alignItems="center">
//                   <LocalShippingIcon fontSize="small" color="primary" />
//                   <Typography fontWeight={600}>Delivery Address</Typography>
//                 </Stack>
//                 <Typography>{drop.name}</Typography>
//                 <Typography>{drop.address}</Typography>
//                 <Typography>{drop.pincode}</Typography>

//                 <IconButton 
//                   sx={{ float: 'right', mt: 1 }} 
//                   onClick={() => setOpenEditDialog(true)}
//                 >
//                   <EditIcon />
//                 </IconButton>
//               </Paper>
//             </Grid>
//           </Grid>

//           {/* ================= ROW 2 ================= */}
//           <Grid container spacing={2} mt={1}>
//             {/* WEIGHT DETAILS */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" justifyContent="space-between">
//                   <Typography fontWeight={600}>Package / Weight</Typography>
//                   <IconButton onClick={() => setOpenEditWeightDialog(true)}>
//                     <EditIcon />
//                   </IconButton>
//                 </Stack>

//                 <Typography mt={1}>Dimensions: {tracker.dimensions}</Typography>
//                 <Typography>Weight: {tracker.weight}</Typography>
//               </Paper>
//             </Grid>

//             {/* SHIPMENT TRACKER */}
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
//                 <Stack direction="row" spacing={1} alignItems="center" mb={2}>
//                   <ListIcon sx={{ color: '#64748b' }} />
//                   <Typography fontWeight={600}>Shipment Tracker</Typography>
//                 </Stack>

//                 {/* Timeline */}
//                 <Box sx={{ ml: 1 }}>
//                   {tracker.timeline && tracker.timeline.map((step, index, arr) => {
//                     const iconsMap = {
//                       'Ready To Ship': <LocalMallIcon fontSize="small" />,
//                       ReadyToShip: <LocalMallIcon fontSize="small" />,
//                       'Scheduled for Pickup': <InventoryIcon fontSize="small" />,
//                       'In-transit': <LocalShippingIcon fontSize="small" />,
//                       'Out for delivery': <DirectionsBikeIcon fontSize="small" />,
//                       Delivered: <CheckCircleIcon fontSize="small" />
//                     };

//                     return (
//                       <Box key={index} sx={{ position: 'relative', pl: 4, pb: 3 }}>
//                         {/* Connector line */}
//                         {index !== arr.length - 1 && (
//                           <Box
//                             sx={{
//                               position: 'absolute',
//                               left: 14,
//                               top: 32,
//                               width: 2,
//                               height: '100%',
//                               bgcolor: step.completed ? '#2563eb' : '#e5e7eb'
//                             }}
//                           />
//                         )}

//                         {/* Circle Icon */}
//                         <Box
//                           sx={{
//                             position: 'absolute',
//                             left: 0,
//                             top: 0,
//                             width: 32,
//                             height: 32,
//                             borderRadius: '50%',
//                             bgcolor: step.completed ? '#2563eb' : '#fff',
//                             border: '2px solid #2563eb',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             color: step.completed ? '#fff' : '#2563eb'
//                           }}
//                         >
//                           {iconsMap[step.status] || <LocalShippingIcon fontSize="small" />}
//                         </Box>

//                         {/* Text */}
//                         <Typography fontWeight={step.completed ? 600 : 500}>{step.status}</Typography>

//                         {step.date && (
//                           <Typography variant="caption" color="text.secondary">
//                             {new Date(step.date).toLocaleString()}
//                           </Typography>
//                         )}

//                         {step.sub && (
//                           <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block' }}>
//                             {step.sub}
//                           </Typography>
//                         )}

//                         {/* Actions */}
//                         {step.actions && (
//                           <Stack direction="row" spacing={2} mt={0.5}>
//                             {step.actions.map((action, i) => (
//                               <Typography
//                                 key={i}
//                                 variant="caption"
//                                 sx={{
//                                   color: '#2563eb',
//                                   cursor: 'pointer',
//                                   fontWeight: 500
//                                 }}
//                                 onClick={() => {
//                                   if (action.label === 'More info') {
//                                     setOpenDialog(true);
//                                   }
//                                 }}
//                               >
//                                 {action.label}
//                               </Typography>
//                             ))}
//                           </Stack>
//                         )}
//                       </Box>
//                     );
//                   })}
//                 </Box>
//               </Paper>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* ================= DIALOGS ================= */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <TransitHistory />
//       </Dialog>

//       <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
//         <EditShippingAddressForm onClose={() => setOpenEditDialog(false)} />
//       </Dialog>

//       <PackageDetailsDialog
//         open={openEditWeightDialog}
//         onClose={() => setOpenEditWeightDialog(false)}
//         orderId={orderId}
//         initialData={{
//           length: 15,
//           width: 5,
//           height: 15,
//           weight: tracker.weight ? parseInt(tracker.weight.replace(' gm', '')) : 1000
//         }}
//       />

//       <AddToPickupDialog
//         open={openPickupDialog}
//         onClose={() => setOpenPickupDialog(false)}
//         selectedShipments={selectedShipments}
//       />

//       {/* CANCEL ORDER CONFIRMATION DIALOG */}
//       <Dialog
//         open={cancelDialogOpen}
//         onClose={handleCloseCancelDialog}
//         aria-labelledby="cancel-order-dialog-title"
//         aria-describedby="cancel-order-dialog-description"
//       >
//         <DialogTitle id="cancel-order-dialog-title">
//           Cancel Order Confirmation
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="cancel-order-dialog-description">
//             Are you sure you want to cancel order <strong>{header.displayOrderId}</strong>?
//             This action cannot be undone.
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button
//             onClick={handleCloseCancelDialog}
//             disabled={cancelOrderState.loading}
//           >
//             No, Keep Order
//           </Button>
//           <Button
//             onClick={handleConfirmCancel}
//             color="error"
//             variant="contained"
//             disabled={cancelOrderState.loading}
//             startIcon={cancelOrderState.loading ? <CircularProgress size={20} /> : <CancelIcon />}
//           >
//             {cancelOrderState.loading ? 'Cancelling...' : 'Yes, Cancel Order'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default OrderDetails;



import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Paper,
  Chip,
  Stack,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress
} from '@mui/material';

import CancelIcon from '@mui/icons-material/Cancel';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ListIcon from '@mui/icons-material/List';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EditIcon from '@mui/icons-material/Edit';
import InventoryIcon from '@mui/icons-material/Inventory';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import StoreIcon from '@mui/icons-material/Store';

import TransitHistory from './MoreInfo';
import EditShippingAddressForm from './EditShipingAddress';
import EditPaymentDetailsForm from './EditPaymentDetail';
import PackageDetailsDialog from './Weight';
import AddToPickupDialog from '../../AddToPickupDialog';

// API slices
import { updateSeller, resetUpdateSeller } from '../../../../api/myOrder/edit-order/updateSellerSlice';
import { fetchOrderDetails, resetOrderDetails } from '../../../../api/myOrder/edit-order/orderDetailsSlice';
import { cancelOrder, resetCancelOrderState } from '../../../../api/myOrder/cancelOrderSlice';
import { updateDeliveryAddress, resetUpdateDelivery } from '../../../../api/myOrder/edit-order/updateDeliverySlice';
import { updatePaymentDetails, resetUpdatePayment } from '../../../../api/myOrder/edit-order/updatePaymentSlice';
import { updateWeight, resetUpdateWeight } from '../../../../api/myOrder/edit-order/updateWeightSlice';

const OrderDetails = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, loading, error } = useSelector((state) => state.orderDetails);

  // API states
  const updateSellerState = useSelector((state) => state.updateSeller || {});
  const updateDeliveryState = useSelector((state) => state.updateDelivery || {});
  const updatePaymentState = useSelector((state) => state.updatePayment || {});
  const updateWeightState = useSelector((state) => state.updateWeight || {});
  const cancelOrderState = useSelector((state) => state.cancelOrder || {});

  // Dialog states
  const [openDialog, setOpenDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openEditWeightDialog, setOpenEditWeightDialog] = useState(false);
  const [openPickupDialog, setOpenPickupDialog] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedShipments, setSelectedShipments] = useState([]);

  // Edit states
  const [isEditingPayment, setIsEditingPayment] = useState(false);
  const [isEditingSeller, setIsEditingSeller] = useState(false);
  const [isEditingPickup, setIsEditingPickup] = useState(false);

  // Form states
  const [sellerForm, setSellerForm] = useState({
    name: '',
    address: '',
    gstin: '',
    phone: '',
    invoiceNumber: '',
    ewaybilNumber: ''
  });

  const [pickupForm, setPickupForm] = useState({
    name: '',
    address: '',
    pincode: ''
  });

  /* ---------------- API CALL ---------------- */
  useEffect(() => {
    if (orderId) dispatch(fetchOrderDetails(orderId));
    setOpenPickupDialog(false);
    
    return () => {
      dispatch(resetOrderDetails());
      dispatch(resetCancelOrderState());
    };
  }, [dispatch, orderId]);

  useEffect(() => {
    if (orderId) {
      setSelectedShipments([orderId]);
    }
  }, [orderId]);

  /* ---------------- INITIALIZE FORMS ---------------- */
  useEffect(() => {
    if (data) {
      // Initialize seller form
      if (data.sellerDetails) {
        setSellerForm({
          name: data.sellerDetails.name || '',
          address: data.sellerDetails.address || '',
          gstin: data.sellerDetails.gstin || '',
          phone: data.sellerDetails.phone || '',
          invoiceNumber: data.sellerDetails.invoiceNumber || '',
          ewaybilNumber: data.sellerDetails.ewaybilNumber || ''
        });
      }

      // Initialize pickup form
      if (data.deliveryDetails?.pickup) {
        setPickupForm({
          name: data.deliveryDetails.pickup.name || '',
          address: data.deliveryDetails.pickup.address || '',
          pincode: data.deliveryDetails.pickup.pincode || ''
        });
      }
    }
  }, [data]);

  /* ---------------- AUTO-REFRESH AFTER EDITS ---------------- */
  useEffect(() => {
    if (updateSellerState.success) {
      dispatch(fetchOrderDetails(orderId));
      toast.success('Seller details updated successfully!');
      setIsEditingSeller(false);
      setTimeout(() => {
        dispatch(resetUpdateSeller());
      }, 2000);
    }
  }, [updateSellerState.success, orderId, dispatch]);

  useEffect(() => {
    if (updateDeliveryState.success || updatePaymentState.success || updateWeightState.success) {
      dispatch(fetchOrderDetails(orderId));
      setTimeout(() => {
        dispatch(resetUpdateDelivery());
        dispatch(resetUpdatePayment());
        dispatch(resetUpdateWeight());
      }, 1000);
    }
  }, [
    updateDeliveryState.success,
    updatePaymentState.success,
    updateWeightState.success,
    orderId,
    dispatch
  ]);

  /* ---------------- AUTO-REFRESH AFTER CANCELLATION ---------------- */
  useEffect(() => {
    if (cancelOrderState.success) {
      toast.success(cancelOrderState.message || 'Order cancelled successfully!');
      setCancelDialogOpen(false);
      dispatch(fetchOrderDetails(orderId));
      setTimeout(() => {
        dispatch(resetCancelOrderState());
      }, 2000);
    }

    if (cancelOrderState.error) {
      toast.error(cancelOrderState.error);
    }
  }, [cancelOrderState.success, cancelOrderState.error, cancelOrderState.message, orderId, dispatch]);

  /* ---------------- CANCEL ORDER HANDLERS ---------------- */
  const handleCancelOrderClick = () => {
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = () => {
    dispatch(cancelOrder({ orderId }));
  };

  const handleCloseCancelDialog = () => {
    setCancelDialogOpen(false);
    dispatch(resetCancelOrderState());
  };

  /* ---------------- SELLER FORM HANDLERS ---------------- */
  const handleSellerFieldChange = (field, value) => {
    setSellerForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSeller = () => {
    dispatch(
      updateSeller({
        orderId,
        ...sellerForm
      })
    ).then((action) => {
      if (action.type === 'updateSeller/rejected') {
        toast.error(`Failed to update seller: ${action.payload}`);
      }
    });
  };

  /* ---------------- PICKUP ADDRESS FORM HANDLERS ---------------- */
  const handlePickupFieldChange = (field, value) => {
    setPickupForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSavePickup = () => {
    // Here you would dispatch an action to update pickup address
    // For now, we'll just show a success message and exit edit mode
    toast.success('Pickup address updated successfully!');
    setIsEditingPickup(false);
  };

  /* ---------------- LOADERS ---------------- */
  if (loading) {
    return (
      <Box p={3} display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography color="error">Failed to load order details: {error}</Typography>
        <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Box>
    );
  }

  if (!data) return null;

  /* ---------------- SAFE DATA ---------------- */
  const header = data.header || {};
  const pickup = data.deliveryDetails?.pickup || {};
  const drop = data.deliveryDetails?.drop || {};
  const payment = data.paymentDetails || {};
  const tracker = data.shipmentTracker || {};

  /* ---------------- ACTION BUTTONS ---------------- */
  const renderActionButtons = () => {
    switch (header.status) {
      case 'ReadyToShip':
        return (
          <Stack direction="row" spacing={1}>
            <Button variant="contained" startIcon={<LocalShippingIcon />} onClick={() => setOpenPickupDialog(true)}>
              Add to Pickup
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<CancelIcon />}
              onClick={handleCancelOrderClick}
              disabled={cancelOrderState.loading}
            >
              {cancelOrderState.loading ? 'Cancelling...' : 'Cancel Shipment'}
            </Button>
          </Stack>
        );
      default:
        return (
          <Button variant="outlined" startIcon={<HelpOutlineIcon />}>
            Need Help
          </Button>
        );
    }
  };

  return (
    <Box p={3}>
      <Typography sx={{ mb: 2, cursor: 'pointer' }} onClick={() => navigate(-1)}>
        ← Order Details
      </Typography>

      {/* ================= HEADER SECTION ================= */}
      <Card sx={{ mb: 2, borderRadius: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6">AWB# {header.awb}</Typography>
              <Typography variant="body2">{header.displayOrderId}</Typography>
            </Grid>

            <Grid item xs={12} md={4} textAlign="right">
              {renderActionButtons()}
            </Grid>

            <Grid item xs={12}>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={header.status}
                  sx={{
                    bgcolor: '#e0f2fe',
                    color: '#0369a1',
                    fontWeight: 600
                  }}
                />

                <Chip
                  icon={<CalendarTodayIcon />}
                  label={`Manifested On: ${header.manifestDate ? new Date(header.manifestDate).toLocaleDateString() : '-'}`}
                  sx={{
                    bgcolor: '#f1f5f9',
                    color: '#334155',
                    fontWeight: 500,
                    '& .MuiChip-icon': { color: '#334155' }
                  }}
                />

                <Chip
                  icon={<DirectionsCarIcon />}
                  label={header.deliveryType}
                  sx={{
                    bgcolor: '#f1f5f9',
                    color: '#334155',
                    fontWeight: 500,
                    '& .MuiChip-icon': { color: '#334155' }
                  }}
                />

                <Chip
                  icon={<ConfirmationNumberOutlinedIcon />}
                  label={`${header.supportTickets} Support Tickets`}
                  variant="outlined"
                  sx={{
                    borderColor: '#2563eb',
                    color: '#2563eb',
                    fontWeight: 600,
                    '& .MuiChip-icon': { color: '#2563eb' }
                  }}
                />

                {header.isBadAddress && (
                  <Chip
                    icon={<LocationOnIcon />}
                    label="Bad Address"
                    sx={{
                      bgcolor: '#fee2e2',
                      color: '#b91c1c',
                      fontWeight: 600,
                      '& .MuiChip-icon': { color: '#b91c1c' }
                    }}
                  />
                )}
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          {/* ================= ROW 1 ================= */}
          <Grid container spacing={2}>
            {/* PAYMENT DETAILS */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography fontWeight={600}>Payment Details</Typography>
                  <IconButton onClick={() => setIsEditingPayment(true)}>
                    <EditIcon />
                  </IconButton>
                </Stack>

                {isEditingPayment ? (
                  <EditPaymentDetailsForm
                    initialPaymentMode={payment.mode}
                    onSave={() => {
                      setIsEditingPayment(false);
                    }}
                    onCancel={() => setIsEditingPayment(false)}
                  />
                ) : (
                  <>
                    <Typography>Mode: {payment.mode}</Typography>
                    <Typography fontWeight={600}>
                      ₹{payment.grandTotal} ({payment.itemCount} items)
                    </Typography>
                  </>
                )}
              </Paper>
            </Grid>

            {/* DELIVERY DETAILS */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Typography fontWeight={600} mb={2}>Delivery Details</Typography>

                {/* PICKUP ADDRESS - WITH EDIT FUNCTIONALITY */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LocationOnIcon fontSize="small" color="primary" />
                    <Typography fontWeight={600}>Pickup Address</Typography>
                  </Stack>
                  <IconButton
                    size="small"
                    onClick={() => setIsEditingPickup(true)}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Stack>

                {isEditingPickup ? (
                  <Box mt={2}>
                    <TextField
                      fullWidth
                      label="Name"
                      value={pickupForm.name}
                      onChange={(e) => handlePickupFieldChange('name', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="Address"
                      value={pickupForm.address}
                      onChange={(e) => handlePickupFieldChange('address', e.target.value)}
                      margin="dense"
                      size="small"
                      multiline
                      rows={2}
                    />
                    <TextField
                      fullWidth
                      label="Pincode"
                      value={pickupForm.pincode}
                      onChange={(e) => handlePickupFieldChange('pincode', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    
                    <Stack direction="row" spacing={2} mt={2} justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        onClick={() => setIsEditingPickup(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="contained"
                        onClick={handleSavePickup}
                      >
                        Save Changes
                      </Button>
                    </Stack>
                  </Box>
                ) : (
                  <>
                    <Typography>{pickup.name}</Typography>
                    <Typography>{pickup.address}</Typography>
                    <Typography>{pickup.pincode}</Typography>
                  </>
                )}

                <Divider sx={{ my: 2 }} />

                {/* SELLER DETAILS */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <StoreIcon fontSize="small" color="primary" />
                    <Typography fontWeight={600}>Seller Details</Typography>
                  </Stack>
                  <IconButton
                    size="small"
                    onClick={() => setIsEditingSeller(true)}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Stack>

                {isEditingSeller ? (
                  <Box mt={2}>
                    <TextField
                      fullWidth
                      label="Seller Name"
                      value={sellerForm.name}
                      onChange={(e) => handleSellerFieldChange('name', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="Seller Address"
                      value={sellerForm.address}
                      onChange={(e) => handleSellerFieldChange('address', e.target.value)}
                      margin="dense"
                      size="small"
                      multiline
                      rows={2}
                    />
                    <TextField
                      fullWidth
                      label="GSTIN"
                      value={sellerForm.gstin}
                      onChange={(e) => handleSellerFieldChange('gstin', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="Mobile Number"
                      value={sellerForm.phone}
                      onChange={(e) => handleSellerFieldChange('phone', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="Invoice Number"
                      value={sellerForm.invoiceNumber}
                      onChange={(e) => handleSellerFieldChange('invoiceNumber', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="E-Way Bill Number"
                      value={sellerForm.ewaybilNumber}
                      onChange={(e) => handleSellerFieldChange('ewaybilNumber', e.target.value)}
                      margin="dense"
                      size="small"
                    />
                    
                    <Stack direction="row" spacing={2} mt={2} justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        onClick={() => setIsEditingSeller(false)}
                        disabled={updateSellerState.loading}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="contained"
                        onClick={handleSaveSeller}
                        disabled={updateSellerState.loading}
                      >
                        {updateSellerState.loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </Stack>
                    
                    {updateSellerState.error && (
                      <Typography color="error" variant="body2" mt={1}>
                        Error: {updateSellerState.error}
                      </Typography>
                    )}
                  </Box>
                ) : (
                  <>
                    <Typography>{sellerForm.name}</Typography>
                    <Typography>{sellerForm.address}</Typography>
                    <Typography>{sellerForm.phone}</Typography>
                    {sellerForm.gstin && <Typography>GSTIN: {sellerForm.gstin}</Typography>}
                    {sellerForm.invoiceNumber && <Typography>Invoice: {sellerForm.invoiceNumber}</Typography>}
                    {sellerForm.ewaybilNumber && <Typography>E-Way Bill: {sellerForm.ewaybilNumber}</Typography>}
                  </>
                )}

                <Divider sx={{ my: 2 }} />

                {/* DELIVERY ADDRESS */}
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocalShippingIcon fontSize="small" color="primary" />
                  <Typography fontWeight={600}>Delivery Address</Typography>
                </Stack>
                <Typography>{drop.name}</Typography>
                <Typography>{drop.address}</Typography>
                <Typography>{drop.pincode}</Typography>

                <IconButton 
                  sx={{ float: 'right', mt: 1 }} 
                  onClick={() => setOpenEditDialog(true)}
                >
                  <EditIcon />
                </IconButton>
              </Paper>
            </Grid>
          </Grid>

          {/* ================= ROW 2 ================= */}
          <Grid container spacing={2} mt={1}>
            {/* WEIGHT DETAILS */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography fontWeight={600}>Package / Weight</Typography>
                  <IconButton onClick={() => setOpenEditWeightDialog(true)}>
                    <EditIcon />
                  </IconButton>
                </Stack>

                <Typography mt={1}>Dimensions: {tracker.dimensions}</Typography>
                <Typography>Weight: {tracker.weight}</Typography>
              </Paper>
            </Grid>

            {/* SHIPMENT TRACKER */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                  <ListIcon sx={{ color: '#64748b' }} />
                  <Typography fontWeight={600}>Shipment Tracker</Typography>
                </Stack>

                {/* Timeline */}
                <Box sx={{ ml: 1 }}>
                  {tracker.timeline && tracker.timeline.map((step, index, arr) => {
                    const iconsMap = {
                      'Ready To Ship': <LocalMallIcon fontSize="small" />,
                      ReadyToShip: <LocalMallIcon fontSize="small" />,
                      'Scheduled for Pickup': <InventoryIcon fontSize="small" />,
                      'In-transit': <LocalShippingIcon fontSize="small" />,
                      'Out for delivery': <DirectionsBikeIcon fontSize="small" />,
                      Delivered: <CheckCircleIcon fontSize="small" />
                    };

                    return (
                      <Box key={index} sx={{ position: 'relative', pl: 4, pb: 3 }}>
                        {/* Connector line */}
                        {index !== arr.length - 1 && (
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 14,
                              top: 32,
                              width: 2,
                              height: '100%',
                              bgcolor: step.completed ? '#2563eb' : '#e5e7eb'
                            }}
                          />
                        )}

                        {/* Circle Icon */}
                        <Box
                          sx={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            bgcolor: step.completed ? '#2563eb' : '#fff',
                            border: '2px solid #2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: step.completed ? '#fff' : '#2563eb'
                          }}
                        >
                          {iconsMap[step.status] || <LocalShippingIcon fontSize="small" />}
                        </Box>

                        {/* Text */}
                        <Typography fontWeight={step.completed ? 600 : 500}>{step.status}</Typography>

                        {step.date && (
                          <Typography variant="caption" color="text.secondary">
                            {new Date(step.date).toLocaleString()}
                          </Typography>
                        )}

                        {step.sub && (
                          <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block' }}>
                            {step.sub}
                          </Typography>
                        )}

                        {/* Actions */}
                        {step.actions && (
                          <Stack direction="row" spacing={2} mt={0.5}>
                            {step.actions.map((action, i) => (
                              <Typography
                                key={i}
                                variant="caption"
                                sx={{
                                  color: '#2563eb',
                                  cursor: 'pointer',
                                  fontWeight: 500
                                }}
                                onClick={() => {
                                  if (action.label === 'More info') {
                                    setOpenDialog(true);
                                  }
                                }}
                              >
                                {action.label}
                              </Typography>
                            ))}
                          </Stack>
                        )}
                      </Box>
                    );
                  })}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* ================= DIALOGS ================= */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <TransitHistory />
      </Dialog>

      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
        <EditShippingAddressForm onClose={() => setOpenEditDialog(false)} />
      </Dialog>

      <PackageDetailsDialog
        open={openEditWeightDialog}
        onClose={() => setOpenEditWeightDialog(false)}
        orderId={orderId}
        initialData={{
          length: 15,
          width: 5,
          height: 15,
          weight: tracker.weight ? parseInt(tracker.weight.replace(' gm', '')) : 1000
        }}
      />

      <AddToPickupDialog
        open={openPickupDialog}
        onClose={() => setOpenPickupDialog(false)}
        selectedShipments={selectedShipments}
      />

      {/* CANCEL ORDER CONFIRMATION DIALOG */}
      <Dialog
        open={cancelDialogOpen}
        onClose={handleCloseCancelDialog}
        aria-labelledby="cancel-order-dialog-title"
        aria-describedby="cancel-order-dialog-description"
      >
        <DialogTitle id="cancel-order-dialog-title">
          Cancel Order Confirmation
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="cancel-order-dialog-description">
            Are you sure you want to cancel order <strong>{header.displayOrderId}</strong>?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseCancelDialog}
            disabled={cancelOrderState.loading}
          >
            No, Keep Order
          </Button>
          <Button
            onClick={handleConfirmCancel}
            color="error"
            variant="contained"
            disabled={cancelOrderState.loading}
            startIcon={cancelOrderState.loading ? <CircularProgress size={20} /> : <CancelIcon />}
          >
            {cancelOrderState.loading ? 'Cancelling...' : 'Yes, Cancel Order'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderDetails;