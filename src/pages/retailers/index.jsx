
// 'use client';
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
//   TextField,
//   InputAdornment,
//   Button,
//   Chip,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Grid,
//   Card,
//   CardContent,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Avatar,
//   Tooltip,
//   Switch,
//   FormControlLabel,
//   Tabs,
//   Tab,
//   Badge,
//   CircularProgress,
//   Alert,
//   Snackbar
// } from '@mui/material';
// import {
//   Search as SearchIcon,
//   Close as CloseIcon,
//   CheckCircle as CheckCircleIcon,
//   Circle as CircleIcon,
//   Visibility as VisibilityIcon,
//   Edit as EditIcon,
//   Delete as DeleteIcon,
//   FilterList as FilterIcon,
//   Add as AddIcon,
//   LocalShipping as CargoIcon,
//   Home as DomesticIcon,
//   AttachMoney as MoneyIcon,
//   Percent as PercentIcon,
//   Person as PersonIcon,
//   Phone as PhoneIcon,
//   LocationOn as LocationIcon,
//   CurrencyRupee as CurrencyRupeeIcon,
//   Scale as ScaleIcon,
//   Receipt as ReceiptIcon,
//   Numbers as NumbersIcon,
//   PersonOutline as PersonOutlineIcon
// } from '@mui/icons-material';
// import { ShopOutlined } from '@ant-design/icons';
// import { useSelector, useDispatch } from 'react-redux';
// import {
//   createUserAPI,
//   resetAddUser,
//   editUser,
//   resetEditUser,
//   changeUserStatus,  // ✅ Added
//   resetChangeUserStatus,
//   fetchRetailers   // ✅ Added
// } from '../../api/newuser/usersSlice';

// const RetailersList = () => {
//   const dispatch = useDispatch();

//   // Redux selectors
//   const loading = useSelector((s) => s.users.loading);
//   const error = useSelector((s) => s.users.error);
//   const success = useSelector((s) => s.users.success);
//   const createdUser = useSelector((s) => s.users.createdUser);
//   const editLoading = useSelector((s) => s.users.editLoading);
//   const editError = useSelector((s) => s.users.editError);
//   const editSuccess = useSelector((s) => s.users.editSuccess);
//   const editedUser = useSelector((s) => s.users.editedUser);

//   // ✅ Status change selectors
//   const statusChangeLoading = useSelector((s) => s.users.statusChangeLoading);
//   const statusChangeError = useSelector((s) => s.users.statusChangeError);
//   const statusChangeSuccess = useSelector((s) => s.users.statusChangeSuccess);

//   //retailers selectors
//   const retailersFromAPI = useSelector((s) => s.users.retailers);
//   const retailersLoading = useSelector((s) => s.users.retailersLoading);
//   const retailersError = useSelector((s) => s.users.retailersError);


//   const [retailers, setRetailers] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [selectedRetailer, setSelectedRetailer] = useState(null);
//   const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
//   const [openCreateDialog, setOpenCreateDialog] = useState(false);
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [orderTab, setOrderTab] = useState(0);
//   const [orderSearch, setOrderSearch] = useState('');
//   const [orderPage, setOrderPage] = useState(0);
//   const [orderRowsPerPage, setOrderRowsPerPage] = useState(10);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   const [newRetailer, setNewRetailer] = useState({
//     first_name: '',
//     last_name: '',
//     business_name: '',
//     mobile_number: '',
//     alternatePhone: '',
//     email: '',
//     aadhar_card: '',
//     pan_number: '',
//     gst_number: '',
//     role: 'user',
//     userAmount: '',
//     userPercentage: '',
//     address: {
//       street: '',
//       city: '',
//       state: '',
//       pin_code: ''
//     }
//   });

//   const [isEditMode, setIsEditMode] = useState(false);
//   const [editingRetailerId, setEditingRetailerId] = useState(null);
//   const [editingRetailerLocalId, setEditingRetailerLocalId] = useState(null);
//   useEffect(() => {
//     dispatch(fetchRetailers());
//   }, [dispatch]);



//   // fetch retailers
//   useEffect(() => {
//     if (Array.isArray(retailersFromAPI)) {
//       const mappedRetailers = retailersFromAPI.map((u, index) => ({
//         id: index + 1,               // local id
//         _id: u._id,                  // backend mongo id
//         name: `${u.first_name} ${u.last_name}`,
//         firstName: u.first_name,
//         lastName: u.last_name,
//         businessName: u.business_name,
//         userId: u.user_name,
//         phone: u.mobile_number,
//         email: u.email,
//         aadhar: u.aadhar_card,
//         pan: u.pan_number,
//         gstNumber: u.gst_number,
//         city: u.address?.city,
//         state: u.address?.state,
//         pincode: u.address?.pin_code,
//         address: `${u.address?.street}, ${u.address?.city}`,
//         status: u.status || 'active',
//         commission: {
//           amount: u.userAmount || 0,
//           percentage: u.userPercentage || 0
//         },
//         totalOrders: { domestic: 0, cargo: 0, total: 0 },
//         orderAccess: { domestic: false, cargo: false }
//       }));

//       setRetailers(mappedRetailers);
//     }
//   }, [retailersFromAPI]);

//   // ✅ Handle status change notifications
//   useEffect(() => {
//     if (statusChangeSuccess) {
//       setSnackbar({
//         open: true,
//         message: 'Status updated successfully!',
//         severity: 'success'
//       });
//       dispatch(resetChangeUserStatus());
//     }

//     if (statusChangeError) {
//       setSnackbar({
//         open: true,
//         message: statusChangeError,
//         severity: 'error'
//       });
//       dispatch(resetChangeUserStatus());
//     }
//   }, [statusChangeSuccess, statusChangeError, dispatch]);

//   // Handle API response notifications
//   useEffect(() => {
//     if (success && createdUser) {
//       setSnackbar({
//         open: true,
//         message: 'Retailer created successfully!',
//         severity: 'success'
//       });

//       // Add new retailer to the list
//       const newRetailerObj = {
//         id: retailers.length + 1,
//         _id: createdUser.data?._id,
//         name: `${createdUser.data?.first_name || newRetailer.first_name} ${createdUser.data?.last_name || newRetailer.last_name}`,
//         firstName: createdUser.data?.first_name || newRetailer.first_name,
//         lastName: createdUser.data?.last_name || newRetailer.last_name,
//         businessName: createdUser.data?.business_name || newRetailer.business_name,
//         user_name: createdUser.data?.user_name,
//         userId: createdUser.data?.user_name || `RET${String(retailers.length + 1).padStart(3, '0')}`,
//         phone: createdUser.data?.mobile_number || newRetailer.mobile_number,
//         alternatePhone: newRetailer.alternatePhone,
//         email: createdUser.data?.email || newRetailer.email,
//         aadhar: createdUser.data?.aadhar_card || newRetailer.aadhar_card,
//         pan: createdUser.data?.pan_number || newRetailer.pan_number,
//         address: `${newRetailer.address.street}, ${newRetailer.address.city}`,
//         pincode: newRetailer.address.pin_code,
//         city: newRetailer.address.city,
//         district: newRetailer.address.city,
//         state: newRetailer.address.state,
//         commission: {
//           amount: parseFloat(newRetailer.userAmount) || 0,
//           percentage: parseFloat(newRetailer.userPercentage) || 0
//         },
//         totalOrders: {
//           domestic: 0,
//           cargo: 0,
//           total: 0
//         },
//         orderAccess: {
//           cargo: false,
//           domestic: false
//         },
//         status: 'active',
//         registrationDate: new Date().toISOString().split('T')[0],
//         avatarColor: `#${Math.floor(Math.random() * 16777215).toString(16)}`
//       };

//       const updatedRetailers = [...retailers, newRetailerObj];
//       setRetailers(updatedRetailers);
//       localStorage.setItem('Retailers', JSON.stringify(updatedRetailers));

//       // Reset form
//       setNewRetailer({
//         first_name: '',
//         last_name: '',
//         business_name: '',
//         mobile_number: '',
//         alternatePhone: '',
//         email: '',
//         aadhar_card: '',
//         pan_number: '',
//         gst_number: '',
//         role: 'user',
//         userAmount: '',
//         userPercentage: '',
//         address: {
//           street: '',
//           city: '',
//           state: '',
//           pin_code: ''
//         }
//       });

//       setOpenCreateDialog(false);
//       dispatch(resetAddUser());
//     }

//     if (error) {
//       setSnackbar({
//         open: true,
//         message: error,
//         severity: 'error'
//       });
//     }

//     if (editSuccess && editedUser) {
//       setSnackbar({
//         open: true,
//         message: 'Retailer updated successfully!',
//         severity: 'success'
//       });

//       // Update local state
//       const updatedRetailers = retailers.map(retailer => {
//         if (retailer._id === editingRetailerId) {
//           return {
//             ...retailer,
//             name: `${newRetailer.first_name} ${newRetailer.last_name}`,
//             firstName: newRetailer.first_name,
//             lastName: newRetailer.last_name,
//             businessName: newRetailer.business_name,
//             phone: newRetailer.mobile_number,
//             alternatePhone: newRetailer.alternatePhone,
//             email: newRetailer.email,
//             aadhar: newRetailer.aadhar_card,
//             pan: newRetailer.pan_number,
//             address: `${newRetailer.address.street}, ${newRetailer.address.city}`,
//             city: newRetailer.address.city,
//             state: newRetailer.address.state,
//             pincode: newRetailer.address.pin_code,
//             commission: {
//               amount: parseFloat(newRetailer.userAmount) || 0,
//               percentage: parseFloat(newRetailer.userPercentage) || 0
//             }
//           };
//         }
//         return retailer;
//       });

//       setRetailers(updatedRetailers);
//       localStorage.setItem('Retailers', JSON.stringify(updatedRetailers));

//       // Reset form and close dialog
//       setNewRetailer({
//         first_name: '',
//         last_name: '',
//         business_name: '',
//         mobile_number: '',
//         alternatePhone: '',
//         email: '',
//         aadhar_card: '',
//         pan_number: '',
//         gst_number: '',
//         role: 'user',
//         userAmount: '',
//         userPercentage: '',
//         address: {
//           street: '',
//           city: '',
//           state: '',
//           pin_code: ''
//         }
//       });

//       setIsEditMode(false);
//       setEditingRetailerId(null);
//       setEditingRetailerLocalId(null);
//       setOpenCreateDialog(false);
//       dispatch(resetEditUser());
//     }

//     if (editError) {
//       setSnackbar({
//         open: true,
//         message: editError,
//         severity: 'error'
//       });
//     }
//   }, [
//     success,
//     error,
//     createdUser,
//     editSuccess,
//     editError,
//     editedUser,
//     dispatch,
//     retailers.length,
//     editingRetailerId,
//     newRetailer,
//     retailers
//   ]);

//   // Handle create retailer API call
//   const handleCreateRetailer = async () => {
//     // Validate required fields
//     if (!newRetailer.first_name || !newRetailer.last_name ||
//       !newRetailer.mobile_number || !newRetailer.email ||
//       !newRetailer.aadhar_card || !newRetailer.pan_number ||
//       !newRetailer.address.street || !newRetailer.address.city ||
//       !newRetailer.address.state || !newRetailer.address.pin_code) {
//       setSnackbar({
//         open: true,
//         message: 'Please fill all required fields',
//         severity: 'warning'
//       });
//       return;
//     }

//     // Prepare payload according to API specification
//     const payload = {
//       first_name: newRetailer.first_name,
//       last_name: newRetailer.last_name,
//       mobile_number: newRetailer.mobile_number,
//       email: newRetailer.email,
//       business_name: newRetailer.business_name,
//       aadhar_card: newRetailer.aadhar_card,
//       pan_number: newRetailer.pan_number,
//       gst_number: newRetailer.gst_number,
//       role: 'user',
//       userAmount: parseFloat(newRetailer.userAmount) || 0,
//       userPercentage: parseFloat(newRetailer.userPercentage) || 0,
//       address: {
//         street: newRetailer.address.street,
//         city: newRetailer.address.city,
//         state: newRetailer.address.state,
//         pin_code: newRetailer.address.pin_code
//       }
//     };

//     // Dispatch the API call
//     dispatch(createUserAPI(payload));
//   };

//   // Handle update retailer API call
//   const handleUpdateRetailer = async () => {
//     // Validate required fields
//     if (!newRetailer.first_name || !newRetailer.last_name ||
//       !newRetailer.mobile_number || !newRetailer.email ||
//       !newRetailer.aadhar_card || !newRetailer.pan_number ||
//       !newRetailer.address.street || !newRetailer.address.city ||
//       !newRetailer.address.state || !newRetailer.address.pin_code) {
//       setSnackbar({
//         open: true,
//         message: 'Please fill all required fields',
//         severity: 'warning'
//       });
//       return;
//     }

//     // Prepare payload according to API specification
//     const payload = {
//       first_name: newRetailer.first_name,
//       last_name: newRetailer.last_name,
//       mobile_number: newRetailer.mobile_number,
//       email: newRetailer.email,
//       business_name: newRetailer.business_name,
//       aadhar_card: newRetailer.aadhar_card,
//       pan_number: newRetailer.pan_number,
//       gst_number: newRetailer.gst_number,
//       role: 'user',
//       userAmount: parseFloat(newRetailer.userAmount) || 0,
//       userPercentage: parseFloat(newRetailer.userPercentage) || 0,
//       address: {
//         street: newRetailer.address.street,
//         city: newRetailer.address.city,
//         state: newRetailer.address.state,
//         pin_code: newRetailer.address.pin_code
//       }
//     };

//     // Dispatch the update API call
//     dispatch(editUser({
//       id: editingRetailerId,
//       data: payload
//     }));
//   };

//   // ✅ Handle status toggle with API
//   const handleStatusToggle = async (retailer) => {
//     try {
//       const newStatus = retailer.status === 'active' ? 'inactive' : 'active';
//       const userId = retailer._id; // ✅ always Mongo ID
//       // Use backend ID

//       // Make API call to change status
//       const result = await dispatch(
//         changeUserStatus({
//           id: retailer._id,
//           status: newStatus
//         })
//       ).unwrap();

//       if (result) {
//         // Update local state
//         const updatedRetailers = retailers.map(r =>
//           r.id === retailer.id
//             ? { ...r, status: newStatus }
//             : r
//         );

//         setRetailers(updatedRetailers);
//         localStorage.setItem('Retailers', JSON.stringify(updatedRetailers));

//         setSnackbar({
//           open: true,
//           message: `Status updated to ${newStatus} successfully!`,
//           severity: 'success'
//         });
//       }
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: `Failed to update status: ${err}`,
//         severity: 'error'
//       });
//     }
//   };

//   // Handle edit retailer click
//   const handleEditRetailer = (retailer) => {
//     setIsEditMode(true);
//     setEditingRetailerId(retailer._id); // Backend user ID
//     setEditingRetailerLocalId(retailer.id); // Local storage ID

//     setNewRetailer({
//       first_name: retailer.firstName || '',
//       last_name: retailer.lastName || '',
//       business_name: retailer.businessName || '',
//       mobile_number: retailer.phone || '',
//       alternatePhone: retailer.alternatePhone || '',
//       email: retailer.email || '',
//       aadhar_card: retailer.aadhar || '',
//       pan_number: retailer.pan || '',
//       gst_number: retailer.gstNumber || '',
//       role: 'user',
//       userAmount: retailer.commission?.amount?.toString() || '',
//       userPercentage: retailer.commission?.percentage?.toString() || '',
//       address: {
//         street: retailer.address?.split(',')[0]?.trim() || '',
//         city: retailer.city || '',
//         state: retailer.state || '',
//         pin_code: retailer.pincode || ''
//       }
//     });

//     setOpenCreateDialog(true);
//   };

//   // Handle save button click (create or update)
//   const handleSaveRetailer = () => {
//     if (isEditMode) {
//       handleUpdateRetailer();
//     } else {
//       handleCreateRetailer();
//     }
//   };

//   // Filter retailers based on search and status
//   const filteredRetailers = retailers.filter(retailer => {
//     const matchesSearch =
//       retailer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.phone?.includes(searchTerm) ||
//       retailer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       retailer.state?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesStatus = filterStatus === 'all' || retailer.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   // Handle page change
//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   // Handle rows per page change
//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   // Handle view details
//   const handleViewDetails = (retailer) => {
//     setSelectedRetailer(retailer);
//     setOpenDetailsDialog(true);
//     setOrderTab(0);
//     setOrderSearch('');
//     setOrderPage(0);
//   };

//   // Handle close details dialog
//   const handleCloseDetailsDialog = () => {
//     setOpenDetailsDialog(false);
//     setSelectedRetailer(null);
//   };

//   // Handle order tab change
//   const handleOrderTabChange = (event, newValue) => {
//     setOrderTab(newValue);
//     setOrderPage(0);
//   };

//   // Handle order page change
//   const handleOrderPageChange = (event, newPage) => {
//     setOrderPage(newPage);
//   };

//   // Handle order rows per page change
//   const handleOrderRowsPerPageChange = (event) => {
//     setOrderRowsPerPage(parseInt(event.target.value, 10));
//     setOrderPage(0);
//   };

//   // Handle toggle order access
//   const handleToggleOrderAccess = (id, type) => {
//     const updatedRetailers = retailers.map(retailer =>
//       retailer.id === id
//         ? {
//           ...retailer,
//           orderAccess: {
//             ...retailer.orderAccess,
//             [type]: !retailer.orderAccess[type]
//           }
//         }
//         : retailer
//     );

//     setRetailers(updatedRetailers);
//     localStorage.setItem('Retailers', JSON.stringify(updatedRetailers));
//   };

//   // Handle delete retailer
//   const handleDeleteRetailer = (id) => {
//     if (window.confirm('Are you sure you want to delete this retailer?')) {
//       const updatedRetailers = retailers.filter(retailer => retailer.id !== id);
//       setRetailers(updatedRetailers);
//       localStorage.setItem('Retailers', JSON.stringify(updatedRetailers));
//     }
//   };

//   // Handle dialog close
//   const handleDialogClose = () => {
//     setOpenCreateDialog(false);
//     setIsEditMode(false);
//     setEditingRetailerId(null);
//     setEditingRetailerLocalId(null);
//     setNewRetailer({
//       first_name: '',
//       last_name: '',
//       business_name: '',
//       mobile_number: '',
//       alternatePhone: '',
//       email: '',
//       aadhar_card: '',
//       pan_number: '',
//       gst_number: '',
//       role: 'user',
//       userAmount: '',
//       userPercentage: '',
//       address: {
//         street: '',
//         city: '',
//         state: '',
//         pin_code: ''
//       }
//     });
//   };

//   // Get status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'active': return 'success';
//       case 'inactive': return 'error';
//       case 'pending': return 'warning';
//       default: return 'default';
//     }
//   };

//   // Calculate statistics
//   const statistics = {
//     total: retailers.length,
//     active: retailers.filter(r => r.status === 'active').length,
//     pending: retailers.filter(r => r.status === 'pending').length,
//     totalOrders: retailers.reduce((sum, r) => sum + (r.totalOrders?.total || 0), 0),
//     totalCommission: retailers.reduce((sum, r) => sum + (r.commission?.amount || 0), 0)
//   };

//   // Handle snackbar close
//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box sx={{ mb: 4 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
//           <ShopOutlined style={{ fontSize: '32px', color: '#1976d2' }} />
//           <Typography variant="h4" component="h1" fontWeight="bold">
//             All Retailers List
//           </Typography>
//         </Box>
//         <Typography variant="body1" color="textSecondary">
//           Manage all retailer accounts, commissions, and order access
//         </Typography>
//       </Box>

//       {/* Statistics Cards */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ backgroundColor: '#e3f2fd' }}>
//             <CardContent>
//               <Typography variant="h6" color="primary" gutterBottom>
//                 Total Retailers
//               </Typography>
//               <Typography variant="h3" fontWeight="bold">
//                 {statistics.total}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ backgroundColor: '#e8f5e9' }}>
//             <CardContent>
//               <Typography variant="h6" color="success.main" gutterBottom>
//                 Active Retailers
//               </Typography>
//               <Typography variant="h3" fontWeight="bold" color="success.main">
//                 {statistics.active}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ backgroundColor: '#fff3e0' }}>
//             <CardContent>
//               <Typography variant="h6" color="warning.main" gutterBottom>
//                 Pending Retailers
//               </Typography>
//               <Typography variant="h3" fontWeight="bold" color="warning.main">
//                 {statistics.pending}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ backgroundColor: '#f3e5f5' }}>
//             <CardContent>
//               <Typography variant="h6" color="secondary" gutterBottom>
//                 Total Commission
//               </Typography>
//               <Typography variant="h3" fontWeight="bold" color="secondary">
//                 ₹{statistics.totalCommission.toLocaleString()}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Controls Bar */}
//       <Box sx={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         mb: 3,
//         flexWrap: 'wrap',
//         gap: 2
//       }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//           <TextField
//             placeholder="Search retailers..."
//             variant="outlined"
//             size="small"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon />
//                 </InputAdornment>
//               ),
//             }}
//             sx={{ width: 300 }}
//           />

//           <FormControl size="small" sx={{ minWidth: 120 }}>
//             <InputLabel>Status</InputLabel>
//             <Select
//               value={filterStatus}
//               onChange={(e) => setFilterStatus(e.target.value)}
//               label="Status"
//             >
//               <MenuItem value="all">All Status</MenuItem>
//               <MenuItem value="active">Active</MenuItem>
//               <MenuItem value="inactive">Inactive</MenuItem>
//               <MenuItem value="pending">Pending</MenuItem>
//             </Select>
//           </FormControl>

//           <Button
//             startIcon={<FilterIcon />}
//             variant="outlined"
//             size="small"
//           >
//             More Filters
//           </Button>
//         </Box>

//         <Button
//           startIcon={<AddIcon />}
//           variant="contained"
//           color="primary"
//           onClick={() => {
//             setIsEditMode(false);
//             setOpenCreateDialog(true);
//           }}
//         >
//           Add New Retailer
//         </Button>
//       </Box>

//       {/* Table */}
//       <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
//         <Table>
//           <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
//             <TableRow>
//               <TableCell><strong>SR. NO.</strong></TableCell>
//               <TableCell><strong>RETAILER DETAILS</strong></TableCell>
//               <TableCell><strong>CONTACT INFO</strong></TableCell>
//               <TableCell><strong>COMMISSION</strong></TableCell>
//               <TableCell><strong>TOTAL ORDERS</strong></TableCell>
//               <TableCell><strong>ORDER ACCESS</strong></TableCell>
//               <TableCell><strong>STATUS</strong></TableCell>
//               <TableCell><strong>ACTIONS</strong></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredRetailers.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                   <Typography variant="body1" color="textSecondary">
//                     No retailers found. Add your first retailer using the "Add New Retailer" button.
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredRetailers
//                 .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                 .map((retailer, index) => (
//                   <TableRow key={retailer.id} hover>
//                     <TableCell>{page * rowsPerPage + index + 1}</TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar sx={{ bgcolor: retailer.avatarColor }}>
//                           {retailer.name?.charAt(0) || 'R'}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="body1" fontWeight="bold">
//                             {retailer.name}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             ID: {retailer.userId}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             {retailer.businessName}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             {retailer.city},{retailer.state},{retailer.pincode}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
//                           <PhoneIcon fontSize="small" color="action" />
//                           <Typography variant="body1">
//                             {retailer.phone}
//                           </Typography>
//                         </Box>
//                         <Typography variant="body2" color="textSecondary">
//                           {retailer.email}
//                         </Typography>
//                         {retailer.alternatePhone && (
//                           <Typography variant="body2" color="textSecondary">
//                             Alt: {retailer.alternatePhone}
//                           </Typography>
//                         )}
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                           <CurrencyRupeeIcon fontSize="small" color="primary" />
//                           <Typography variant="body1" fontWeight="bold" color="primary">
//                             ₹{retailer.commission?.amount?.toLocaleString() || '0'}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
//                           <PercentIcon fontSize="small" sx={{ color: '#1976d2' }} />
//                           <Typography variant="body2" color="primary">
//                             {retailer.commission?.percentage || '0'}%
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Button
//                         variant="outlined"
//                         size="small"
//                         startIcon={<VisibilityIcon />}
//                         onClick={() => handleViewDetails(retailer)}
//                         sx={{ mb: 1 }}
//                         disabled={!retailer.totalOrders?.total}
//                       >
//                         View Orders
//                       </Button>
//                       <Box>
//                         <Typography variant="body2">
//                           <strong>Total:</strong> {retailer.totalOrders?.total || 0}
//                         </Typography>
//                         <Typography variant="body2" color="textSecondary">
//                           Domestic: {retailer.totalOrders?.domestic || 0} | Cargo: {retailer.totalOrders?.cargo || 0}
//                         </Typography>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                         <Tooltip title={retailer.orderAccess?.cargo ? "Disable Cargo Access" : "Enable Cargo Access"}>
//                           <Chip
//                             icon={retailer.orderAccess?.cargo ? <CheckCircleIcon /> : <CircleIcon />}
//                             label="Cargo"
//                             color={retailer.orderAccess?.cargo ? "primary" : "default"}
//                             size="small"
//                             onClick={() => handleToggleOrderAccess(retailer.id, 'cargo')}
//                             clickable
//                             variant={retailer.orderAccess?.cargo ? "filled" : "outlined"}
//                           />
//                         </Tooltip>
//                         <Tooltip title={retailer.orderAccess?.domestic ? "Disable Domestic Access" : "Enable Domestic Access"}>
//                           <Chip
//                             icon={retailer.orderAccess?.domestic ? <CheckCircleIcon /> : <CircleIcon />}
//                             label="Domestic"
//                             color={retailer.orderAccess?.domestic ? "success" : "default"}
//                             size="small"
//                             onClick={() => handleToggleOrderAccess(retailer.id, 'domestic')}
//                             clickable
//                             variant={retailer.orderAccess?.domestic ? "filled" : "outlined"}
//                           />
//                         </Tooltip>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <Chip
//                           label={retailer.status?.toUpperCase() || 'ACTIVE'}
//                           color={getStatusColor(retailer.status)}
//                           size="small"
//                         />
//                         {/* ✅ Status switch with API call */}
//                         <Switch
//                           checked={retailer.status === 'active'}
//                           onChange={() => handleStatusToggle(retailer)}
//                           color="primary"
//                           size="small"
//                           disabled={statusChangeLoading}
//                         />
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', gap: 1 }}>
//                         <Tooltip title="View Details">
//                           <IconButton
//                             color="primary"
//                             size="small"
//                             onClick={() => handleViewDetails(retailer)}
//                           >
//                             <VisibilityIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Edit">
//                           <IconButton
//                             color="info"
//                             size="small"
//                             onClick={() => handleEditRetailer(retailer)}
//                             disabled={editLoading}
//                           >
//                             <EditIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Delete">
//                           <IconButton
//                             color="error"
//                             size="small"
//                             onClick={() => handleDeleteRetailer(retailer.id)}
//                           >
//                             <DeleteIcon />
//                           </IconButton>
//                         </Tooltip>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Pagination */}
//       {filteredRetailers.length > 0 && (
//         <TablePagination
//           component="div"
//           count={filteredRetailers.length}
//           page={page}
//           onPageChange={handleChangePage}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//           rowsPerPageOptions={[5, 10, 25, 50]}
//           sx={{ mt: 2 }}
//         />
//       )}

//       {/* Create/Edit Retailer Dialog */}
//       <Dialog
//         open={openCreateDialog}
//         onClose={handleDialogClose}
//         maxWidth="md"
//         fullWidth
//         scroll="paper"
//       >
//         <DialogTitle>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <Typography variant="h6">
//               {isEditMode ? 'Edit Retailer' : 'Add New Retailer'}
//             </Typography>
//             <IconButton onClick={handleDialogClose} size="small">
//               <CloseIcon />
//             </IconButton>
//           </Box>
//         </DialogTitle>

//         <DialogContent dividers>
//           {(loading || editLoading) && (
//             <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
//               <CircularProgress />
//             </Box>
//           )}

//           <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
//             <Typography variant="subtitle1" fontWeight="bold" color="primary">
//               Personal Information
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="First Name *"
//                   required
//                   value={newRetailer.first_name}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, first_name: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PersonIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Last Name *"
//                   required
//                   value={newRetailer.last_name}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, last_name: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PersonIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="Business Name *"
//               required
//               value={newRetailer.business_name}
//               onChange={(e) => setNewRetailer({ ...newRetailer, business_name: e.target.value })}
//               disabled={loading || editLoading}
//             />

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Contact Information
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Mobile Number *"
//                   required
//                   type="tel"
//                   value={newRetailer.mobile_number}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, mobile_number: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PhoneIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   helperText="10-digit mobile number"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Alternate Number"
//                   type="tel"
//                   value={newRetailer.alternatePhone}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, alternatePhone: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PhoneIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   helperText="Optional"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="Email Address *"
//               type="email"
//               required
//               value={newRetailer.email}
//               onChange={(e) => setNewRetailer({ ...newRetailer, email: e.target.value })}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <PersonIcon fontSize="small" />
//                   </InputAdornment>
//                 ),
//               }}
//               disabled={loading || editLoading}
//             />

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Identity Documents
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Aadhar Card Number *"
//                   required
//                   value={newRetailer.aadhar_card}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, aadhar_card: e.target.value })}
//                   inputProps={{ maxLength: 12, inputMode: 'numeric' }}
//                   helperText="12-digit number"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="PAN Card Number *"
//                   required
//                   value={newRetailer.pan_number}
//                   onChange={(e) => setNewRetailer({ ...newRetailer, pan_number: e.target.value.toUpperCase() })}
//                   inputProps={{ maxLength: 10 }}
//                   helperText="10-character alphanumeric"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="GST Number"
//               value={newRetailer.gst_number}
//               onChange={(e) => setNewRetailer({ ...newRetailer, gst_number: e.target.value.toUpperCase() })}
//               helperText="Optional"
//               disabled={loading || editLoading}
//             />

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Address Details
//             </Typography>

//             <TextField
//               fullWidth
//               label="Street *"
//               required
//               value={newRetailer.address.street}
//               onChange={(e) => setNewRetailer({
//                 ...newRetailer,
//                 address: { ...newRetailer.address, street: e.target.value }
//               })}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <LocationIcon fontSize="small" />
//                   </InputAdornment>
//                 ),
//               }}
//               disabled={loading || editLoading}
//             />

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="City *"
//                   required
//                   value={newRetailer.address.city}
//                   onChange={(e) => setNewRetailer({
//                     ...newRetailer,
//                     address: { ...newRetailer.address, city: e.target.value }
//                   })}
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="State *"
//                   required
//                   value={newRetailer.address.state}
//                   onChange={(e) => setNewRetailer({
//                     ...newRetailer,
//                     address: { ...newRetailer.address, state: e.target.value }
//                   })}
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="PIN Code *"
//                   required
//                   value={newRetailer.address.pin_code}
//                   onChange={(e) => setNewRetailer({
//                     ...newRetailer,
//                     address: { ...newRetailer.address, pin_code: e.target.value }
//                   })}
//                   inputProps={{ maxLength: 6, inputMode: 'numeric' }}
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//             </Grid>

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Commission Settings
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Commission Amount (₹)"
//                   type="number"
//                   value={newRetailer.userAmount}
//                   onChange={(e) => setNewRetailer({
//                     ...newRetailer,
//                     userAmount: e.target.value
//                   })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <CurrencyRupeeIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   helperText="Optional"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Commission Percentage (%)"
//                   type="number"
//                   value={newRetailer.userPercentage}
//                   onChange={(e) => setNewRetailer({
//                     ...newRetailer,
//                     userPercentage: e.target.value
//                   })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PercentIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                     inputProps: { max: 100, min: 0, step: 0.1 }
//                   }}
//                   helperText="0-100% (Optional)"
//                   disabled={loading || editLoading}
//                 />
//               </Grid>
//             </Grid>

//             <Typography variant="caption" color="textSecondary" sx={{ mt: 2 }}>
//               * Required fields
//             </Typography>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{ p: 3, pt: 2 }}>
//           <Button onClick={handleDialogClose} color="inherit" disabled={loading || editLoading}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleSaveRetailer}
//             color="primary"
//             variant="contained"
//             size="large"
//             disabled={loading || editLoading}
//             startIcon={(loading || editLoading) ? <CircularProgress size={20} color="inherit" /> : null}
//           >
//             {(loading || editLoading)
//               ? (isEditMode ? 'Updating...' : 'Creating...')
//               : (isEditMode ? 'Update Retailer' : 'Save Retailer')
//             }
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <Alert
//           onClose={handleCloseSnackbar}
//           severity={snackbar.severity}
//           variant="filled"
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// export default RetailersList;


'use client';
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Tooltip,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  Badge,
  CircularProgress,
  Alert,
  Snackbar
} from '@mui/material';
import {
  Search as SearchIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Circle as CircleIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  LocalShipping as CargoIcon,
  Home as DomesticIcon,
  AttachMoney as MoneyIcon,
  Percent as PercentIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CurrencyRupee as CurrencyRupeeIcon,
  Scale as ScaleIcon,
  Receipt as ReceiptIcon,
  Numbers as NumbersIcon,
  PersonOutline as PersonOutlineIcon
} from '@mui/icons-material';
import { ShopOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import {
  createUserAPI,
  resetAddUser,
  editUser,
  resetEditUser,
  changeUserStatus,
  resetChangeUserStatus,
  deleteUser,
  resetDeleteUser,
  fetchRetailers,
  selectRetailers,
  selectRetailersLoading,
  selectRetailersError,
  selectRetailersPagination,
  selectDeleteUserLoading, // Add this
  selectDeleteUserSuccess, // Add this
  selectDeleteUserError // Add this
} from '../../api/newuser/usersSlice';

const RetailersList = () => {
  const dispatch = useDispatch();

  const deleteLoading = useSelector(selectDeleteUserLoading);
  const deleteSuccess = useSelector(selectDeleteUserSuccess);
  const deleteError = useSelector(selectDeleteUserError);
  // Redux selectors
  const loading = useSelector((s) => s.users.loading);
  const error = useSelector((s) => s.users.error);
  const success = useSelector((s) => s.users.success);
  const createdUser = useSelector((s) => s.users.createdUser);
  const editLoading = useSelector((s) => s.users.editLoading);
  const editError = useSelector((s) => s.users.editError);
  const editSuccess = useSelector((s) => s.users.editSuccess);
  const editedUser = useSelector((s) => s.users.editedUser);

  //  Status change selectors
  const statusChangeLoading = useSelector((s) => s.users.statusChangeLoading);
  const statusChangeError = useSelector((s) => s.users.statusChangeError);
  const statusChangeSuccess = useSelector((s) => s.users.statusChangeSuccess);

  // Retailers selectors with pagination
  const retailersFromAPI = useSelector(selectRetailers);
  const retailersLoading = useSelector(selectRetailersLoading);
  const retailersError = useSelector(selectRetailersError);
  const retailersPagination = useSelector(selectRetailersPagination);

  // Local state
  const [retailers, setRetailers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0); // MUI TablePagination uses 0-based index
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedRetailer, setSelectedRetailer] = useState(null);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [orderTab, setOrderTab] = useState(0);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderPage, setOrderPage] = useState(0);
  const [orderRowsPerPage, setOrderRowsPerPage] = useState(10);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [newRetailer, setNewRetailer] = useState({
    first_name: '',
    last_name: '',
    business_name: '',
    mobile_number: '',
    alternatePhone: '',
    email: '',
    aadhar_card: '',
    pan_number: '',
    gst_number: '',
    role: 'user',
    userAmount: '',
    userPercentage: '',
    address: {
      street: '',
      city: '',
      state: '',
      pin_code: ''
    }
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [editingRetailerId, setEditingRetailerId] = useState(null);
  const [editingRetailerLocalId, setEditingRetailerLocalId] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  // Fetch retailers with pagination and filters
  const fetchRetailersData = (pageNumber = 1, pageSize = rowsPerPage, search = searchTerm, status = filterStatus) => {
    setIsFetching(true);
    dispatch(fetchRetailers({
      page: pageNumber,
      pageSize: pageSize,
      search: search,
      status: status === 'all' ? '' : status
    })).finally(() => {
      setIsFetching(false);
    });
  };

  // Initial fetch and on filter changes
  useEffect(() => {
    fetchRetailersData(1, rowsPerPage, searchTerm, filterStatus);
  }, []); // Initial fetch only

  // Map retailers from API
  useEffect(() => {
    if (Array.isArray(retailersFromAPI)) {
      const mappedRetailers = retailersFromAPI.map((u, index) => ({
        id: index + 1,               // local id
        _id: u._id,                  // backend mongo id
        name: `${u.first_name} ${u.last_name}`,
        firstName: u.first_name,
        lastName: u.last_name,
        businessName: u.business_name,
        userId: u.user_name,
        phone: u.mobile_number,
        email: u.email,
        aadhar: u.aadhar_card,
        pan: u.pan_number,
        gstNumber: u.gst_number,
        city: u.address?.city,
        state: u.address?.state,
        pincode: u.address?.pin_code,
        address: `${u.address?.street}, ${u.address?.city}`,
        status: u.status || 'active',
        commission: {
          amount: u.userAmount || 0,
          percentage: u.userPercentage || 0
        },
        totalOrders: { domestic: 0, cargo: 0, total: 0 },
        orderAccess: { domestic: false, cargo: false }
      }));

      setRetailers(mappedRetailers);
    }
  }, [retailersFromAPI]);

  // Handle search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRetailersData(1, rowsPerPage, searchTerm, filterStatus);
      setPage(0); // Reset to first page on search
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchTerm, filterStatus]);

  //  Handle status change notifications
  useEffect(() => {
    if (statusChangeSuccess) {
      setSnackbar({
        open: true,
        message: 'Status updated successfully!',
        severity: 'success'
      });
      // Refresh the current page after status change
      fetchRetailersData(retailersPagination.page, rowsPerPage, searchTerm, filterStatus);
      dispatch(resetChangeUserStatus());
    }

    if (statusChangeError) {
      setSnackbar({
        open: true,
        message: statusChangeError,
        severity: 'error'
      });
      dispatch(resetChangeUserStatus());
    }
  }, [statusChangeSuccess, statusChangeError, dispatch]);

  // Handle API response notifications
  useEffect(() => {
    if (success && createdUser) {
      setSnackbar({
        open: true,
        message: 'Retailer created successfully!',
        severity: 'success'
      });

      // Refresh retailers list
      fetchRetailersData(retailersPagination.page, rowsPerPage, searchTerm, filterStatus);

      // Reset form
      setNewRetailer({
        first_name: '',
        last_name: '',
        business_name: '',
        mobile_number: '',
        alternatePhone: '',
        email: '',
        aadhar_card: '',
        pan_number: '',
        gst_number: '',
        role: 'user',
        userAmount: '',
        userPercentage: '',
        address: {
          street: '',
          city: '',
          state: '',
          pin_code: ''
        }
      });

      setOpenCreateDialog(false);
      dispatch(resetAddUser());
    }

    if (error) {
      setSnackbar({
        open: true,
        message: error,
        severity: 'error'
      });
    }

    if (editSuccess && editedUser) {
      setSnackbar({
        open: true,
        message: 'Retailer updated successfully!',
        severity: 'success'
      });

      // Refresh retailers list
      fetchRetailersData(retailersPagination.page, rowsPerPage, searchTerm, filterStatus);

      // Reset form and close dialog
      setNewRetailer({
        first_name: '',
        last_name: '',
        business_name: '',
        mobile_number: '',
        alternatePhone: '',
        email: '',
        aadhar_card: '',
        pan_number: '',
        gst_number: '',
        role: 'user',
        userAmount: '',
        userPercentage: '',
        address: {
          street: '',
          city: '',
          state: '',
          pin_code: ''
        }
      });

      setIsEditMode(false);
      setEditingRetailerId(null);
      setEditingRetailerLocalId(null);
      setOpenCreateDialog(false);
      dispatch(resetEditUser());
    }

    if (editError) {
      setSnackbar({
        open: true,
        message: editError,
        severity: 'error'
      });
    }
  }, [
    success,
    error,
    createdUser,
    editSuccess,
    editError,
    editedUser,
    dispatch
  ]);

  // Handle page change for MUI TablePagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    // Convert MUI's 0-based page to 1-based for API
    const apiPage = newPage + 1;
    fetchRetailersData(apiPage, rowsPerPage, searchTerm, filterStatus);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0); // Reset to first page
    fetchRetailersData(1, newRowsPerPage, searchTerm, filterStatus);
  };

  // Handle create retailer API call
  const handleCreateRetailer = async () => {
    // Validate required fields
    if (!newRetailer.first_name || !newRetailer.last_name ||
      !newRetailer.mobile_number || !newRetailer.email ||
      !newRetailer.aadhar_card || !newRetailer.pan_number ||
      !newRetailer.address.street || !newRetailer.address.city ||
      !newRetailer.address.state || !newRetailer.address.pin_code) {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'warning'
      });
      return;
    }

    // Prepare payload according to API specification
    const payload = {
      first_name: newRetailer.first_name,
      last_name: newRetailer.last_name,
      mobile_number: newRetailer.mobile_number,
      email: newRetailer.email,
      business_name: newRetailer.business_name,
      aadhar_card: newRetailer.aadhar_card,
      pan_number: newRetailer.pan_number,
      gst_number: newRetailer.gst_number,
      role: 'user',
      userAmount: parseFloat(newRetailer.userAmount) || 0,
      userPercentage: parseFloat(newRetailer.userPercentage) || 0,
      address: {
        street: newRetailer.address.street,
        city: newRetailer.address.city,
        state: newRetailer.address.state,
        pin_code: newRetailer.address.pin_code
      }
    };

    // Dispatch the API call
    dispatch(createUserAPI(payload));
  };

  // Handle update retailer API call
  const handleUpdateRetailer = async () => {
    // Validate required fields
    if (!newRetailer.first_name || !newRetailer.last_name ||
      !newRetailer.mobile_number || !newRetailer.email ||
      !newRetailer.aadhar_card || !newRetailer.pan_number ||
      !newRetailer.address.street || !newRetailer.address.city ||
      !newRetailer.address.state || !newRetailer.address.pin_code) {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'warning'
      });
      return;
    }

    // Prepare payload according to API specification
    const payload = {
      first_name: newRetailer.first_name,
      last_name: newRetailer.last_name,
      mobile_number: newRetailer.mobile_number,
      email: newRetailer.email,
      business_name: newRetailer.business_name,
      aadhar_card: newRetailer.aadhar_card,
      pan_number: newRetailer.pan_number,
      gst_number: newRetailer.gst_number,
      role: 'user',
      userAmount: parseFloat(newRetailer.userAmount) || 0,
      userPercentage: parseFloat(newRetailer.userPercentage) || 0,
      address: {
        street: newRetailer.address.street,
        city: newRetailer.address.city,
        state: newRetailer.address.state,
        pin_code: newRetailer.address.pin_code
      }
    };

    // Dispatch the update API call
    dispatch(editUser({
      id: editingRetailerId,
      data: payload
    }));
  };

  //  Handle status toggle with API
  const handleStatusToggle = async (retailer) => {
    try {
      const newStatus = retailer.status === 'active' ? 'inactive' : 'active';

      // Make API call to change status
      const result = await dispatch(
        changeUserStatus({
          id: retailer._id,
          status: newStatus
        })
      ).unwrap();

      if (result) {
        setSnackbar({
          open: true,
          message: `Status updated to ${newStatus} successfully!`,
          severity: 'success'
        });
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: `Failed to update status: ${err}`,
        severity: 'error'
      });
    }
  };

  // Handle edit retailer click
  const handleEditRetailer = (retailer) => {
    setIsEditMode(true);
    setEditingRetailerId(retailer._id); // Backend user ID
    setEditingRetailerLocalId(retailer.id); // Local storage ID

    setNewRetailer({
      first_name: retailer.firstName || '',
      last_name: retailer.lastName || '',
      business_name: retailer.businessName || '',
      mobile_number: retailer.phone || '',
      alternatePhone: retailer.alternatePhone || '',
      email: retailer.email || '',
      aadhar_card: retailer.aadhar || '',
      pan_number: retailer.pan || '',
      gst_number: retailer.gstNumber || '',
      role: 'user',
      userAmount: retailer.commission?.amount?.toString() || '',
      userPercentage: retailer.commission?.percentage?.toString() || '',
      address: {
        street: retailer.address?.split(',')[0]?.trim() || '',
        city: retailer.city || '',
        state: retailer.state || '',
        pin_code: retailer.pincode || ''
      }
    });

    setOpenCreateDialog(true);
  };

  // Handle save button click (create or update)
  const handleSaveRetailer = () => {
    if (isEditMode) {
      handleUpdateRetailer();
    } else {
      handleCreateRetailer();
    }
  };

  // Handle view details
  const handleViewDetails = (retailer) => {
    setSelectedRetailer(retailer);
    setOpenDetailsDialog(true);
    setOrderTab(0);
    setOrderSearch('');
    setOrderPage(0);
  };

  // Handle close details dialog
  const handleCloseDetailsDialog = () => {
    setOpenDetailsDialog(false);
    setSelectedRetailer(null);
  };

  // Handle order tab change
  const handleOrderTabChange = (event, newValue) => {
    setOrderTab(newValue);
    setOrderPage(0);
  };

  // Handle order page change
  const handleOrderPageChange = (event, newPage) => {
    setOrderPage(newPage);
  };

  // Handle order rows per page change
  const handleOrderRowsPerPageChange = (event) => {
    setOrderRowsPerPage(parseInt(event.target.value, 10));
    setOrderPage(0);
  };

  // Handle toggle order access
  const handleToggleOrderAccess = (id, type) => {
    const updatedRetailers = retailers.map(retailer =>
      retailer.id === id
        ? {
          ...retailer,
          orderAccess: {
            ...retailer.orderAccess,
            [type]: !retailer.orderAccess[type]
          }
        }
        : retailer
    );

    setRetailers(updatedRetailers);
  };

  // Handle delete retailer
  const handleDeleteRetailer = async (retailer) => {
    if (window.confirm('Are you sure you want to delete this retailer?')) {
      try {
        const result = await dispatch(deleteUser(retailer._id)).unwrap();

        if (result) {
          setSnackbar({
            open: true,
            message: 'Retailer deleted successfully!',
            severity: 'success'
          });
        }
      } catch (err) {
        setSnackbar({
          open: true,
          message: `Failed to delete retailer: ${err}`,
          severity: 'error'
        });
      }
    }
  };
  useEffect(() => {
    if (deleteSuccess) {
      setSnackbar({
        open: true,
        message: 'Retailer deleted successfully!',
        severity: 'success'
      });
      dispatch(resetDeleteUser());
    }

    if (deleteError) {
      setSnackbar({
        open: true,
        message: deleteError,
        severity: 'error'
      });
      dispatch(resetDeleteUser());
    }
  }, [deleteSuccess, deleteError, dispatch]);

  // Handle dialog close
  const handleDialogClose = () => {
    setOpenCreateDialog(false);
    setIsEditMode(false);
    setEditingRetailerId(null);
    setEditingRetailerLocalId(null);
    setNewRetailer({
      first_name: '',
      last_name: '',
      business_name: '',
      mobile_number: '',
      alternatePhone: '',
      email: '',
      aadhar_card: '',
      pan_number: '',
      gst_number: '',
      role: 'user',
      userAmount: '',
      userPercentage: '',
      address: {
        street: '',
        city: '',
        state: '',
        pin_code: ''
      }
    });
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  // Calculate statistics
  const statistics = {
    total: retailersPagination.totalCount || 0,
    active: retailers.filter(r => r.status === 'active').length,
    pending: retailers.filter(r => r.status === 'pending').length,
    totalOrders: retailers.reduce((sum, r) => sum + (r.totalOrders?.total || 0), 0),
    totalCommission: retailers.reduce((sum, r) => sum + (r.commission?.amount || 0), 0)
  };

  // Handle snackbar close
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Loading overlay for table
  const renderLoadingOverlay = () => {
    if (retailersLoading || isFetching) {
      return (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10
          }}
        >
          <CircularProgress />
        </Box>
      );
    }
    return null;
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <ShopOutlined style={{ fontSize: '32px', color: '#1976d2' }} />
          <Typography variant="h4" component="h1" fontWeight="bold">
            All Retailers List
          </Typography>
        </Box>
        <Typography variant="body1" color="textSecondary">
          Manage all retailer accounts, commissions, and order access
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h6" color="primary" gutterBottom>
                Total Retailers
              </Typography>
              <Typography variant="h3" fontWeight="bold">
                {statistics.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h6" color="success.main" gutterBottom>
                Active Retailers
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="success.main">
                {statistics.active}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h6" color="warning.main" gutterBottom>
                Pending Retailers
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="warning.main">
                {statistics.pending}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h6" color="secondary" gutterBottom>
                Total Commission
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="secondary">
                ₹{statistics.totalCommission.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Controls Bar */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
        flexWrap: 'wrap',
        gap: 2
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            placeholder="Search retailers..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ width: 300 }}
          />

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              label="Status"
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
            </Select>
          </FormControl>

          <Button
            startIcon={<FilterIcon />}
            variant="outlined"
            size="small"
          >
            More Filters
          </Button>
        </Box>

        <Button
          startIcon={<AddIcon />}
          variant="contained"
          color="primary"
          onClick={() => {
            setIsEditMode(false);
            setOpenCreateDialog(true);
          }}
        >
          Add New Retailer
        </Button>
      </Box>

      {/* Table with loading overlay */}
      <Box sx={{ position: 'relative' }}>
        {renderLoadingOverlay()}
        <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>SR. NO.</strong></TableCell>
                <TableCell><strong>RETAILER DETAILS</strong></TableCell>
                <TableCell><strong>CONTACT INFO</strong></TableCell>
                <TableCell><strong>COMMISSION</strong></TableCell>
                <TableCell><strong>TOTAL ORDERS</strong></TableCell>
                <TableCell><strong>ORDER ACCESS</strong></TableCell>
                <TableCell><strong>STATUS</strong></TableCell>
                <TableCell><strong>ACTIONS</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {retailers.length === 0 && !retailersLoading ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                    <Typography variant="body1" color="textSecondary">
                      {retailersError || 'No retailers found. Add your first retailer using the "Add New Retailer" button.'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                retailers.map((retailer, index) => (
                  <TableRow key={retailer.id} hover>
                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: retailer.avatarColor }}>
                          {retailer.name?.charAt(0) || 'R'}
                        </Avatar>
                        <Box>
                          <Typography variant="body1" fontWeight="bold">
                            {retailer.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            ID: {retailer.userId}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {retailer.businessName}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {retailer.city},{retailer.state},{retailer.pincode}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <PhoneIcon fontSize="small" color="action" />
                          <Typography variant="body1">
                            {retailer.phone}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="textSecondary">
                          {retailer.email}
                        </Typography>
                        {retailer.alternatePhone && (
                          <Typography variant="body2" color="textSecondary">
                            Alt: {retailer.alternatePhone}
                          </Typography>
                        )}
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CurrencyRupeeIcon fontSize="small" color="primary" />
                          <Typography variant="body1" fontWeight="bold" color="primary">
                            ₹{retailer.commission?.amount?.toLocaleString() || '0'}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <PercentIcon fontSize="small" sx={{ color: '#1976d2' }} />
                          <Typography variant="body2" color="primary">
                            {retailer.commission?.percentage || '0'}%
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewDetails(retailer)}
                        sx={{ mb: 1 }}
                        disabled={!retailer.totalOrders?.total}
                      >
                        View Orders
                      </Button>
                      <Box>
                        <Typography variant="body2">
                          <strong>Total:</strong> {retailer.totalOrders?.total || 0}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Domestic: {retailer.totalOrders?.domestic || 0} | Cargo: {retailer.totalOrders?.cargo || 0}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Tooltip title={retailer.orderAccess?.cargo ? "Disable Cargo Access" : "Enable Cargo Access"}>
                          <Chip
                            icon={retailer.orderAccess?.cargo ? <CheckCircleIcon /> : <CircleIcon />}
                            label="Cargo"
                            color={retailer.orderAccess?.cargo ? "primary" : "default"}
                            size="small"
                            onClick={() => handleToggleOrderAccess(retailer.id, 'cargo')}
                            clickable
                            variant={retailer.orderAccess?.cargo ? "filled" : "outlined"}
                          />
                        </Tooltip>
                        <Tooltip title={retailer.orderAccess?.domestic ? "Disable Domestic Access" : "Enable Domestic Access"}>
                          <Chip
                            icon={retailer.orderAccess?.domestic ? <CheckCircleIcon /> : <CircleIcon />}
                            label="Domestic"
                            color={retailer.orderAccess?.domestic ? "success" : "default"}
                            size="small"
                            onClick={() => handleToggleOrderAccess(retailer.id, 'domestic')}
                            clickable
                            variant={retailer.orderAccess?.domestic ? "filled" : "outlined"}
                          />
                        </Tooltip>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={retailer.status?.toUpperCase() || 'ACTIVE'}
                          color={getStatusColor(retailer.status)}
                          size="small"
                        />
                        {/* ✅ Status switch with API call */}
                        <Switch
                          checked={retailer.status === 'active'}
                          onChange={() => handleStatusToggle(retailer)}
                          color="primary"
                          size="small"
                          disabled={statusChangeLoading}
                        />
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleViewDetails(retailer)}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            color="info"
                            size="small"
                            onClick={() => handleEditRetailer(retailer)}
                            disabled={editLoading}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDeleteRetailer(retailer)}
                            disabled={deleteLoading}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Pagination */}
      {retailersPagination.totalCount > 0 && (
        <TablePagination
          component="div"
          count={retailersPagination.totalCount || 0}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{ mt: 2 }}
          labelRowsPerPage="Rows per page:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} of ${count !== -1 ? count : `more than ${to}`}`
          }
        />
      )}

      {/* Create/Edit Retailer Dialog - Keep as is */}
      <Dialog
        open={openCreateDialog}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
        scroll="paper"
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">
              {isEditMode ? 'Edit Retailer' : 'Add New Retailer'}
            </Typography>
            <IconButton onClick={handleDialogClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {(loading || editLoading) && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
              <CircularProgress />
            </Box>
          )}

          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* ... Keep all the form fields exactly as they were ... */}
            {/* Personal Information */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary">
              Personal Information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name *"
                  required
                  value={newRetailer.first_name}
                  onChange={(e) => setNewRetailer({ ...newRetailer, first_name: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name *"
                  required
                  value={newRetailer.last_name}
                  onChange={(e) => setNewRetailer({ ...newRetailer, last_name: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  disabled={loading || editLoading}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Business Name *"
              required
              value={newRetailer.business_name}
              onChange={(e) => setNewRetailer({ ...newRetailer, business_name: e.target.value })}
              disabled={loading || editLoading}
            />

            {/* Contact Information */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Contact Information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Mobile Number *"
                  required
                  type="tel"
                  value={newRetailer.mobile_number}
                  onChange={(e) => setNewRetailer({ ...newRetailer, mobile_number: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  helperText="10-digit mobile number"
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Alternate Number"
                  type="tel"
                  value={newRetailer.alternatePhone}
                  onChange={(e) => setNewRetailer({ ...newRetailer, alternatePhone: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  helperText="Optional"
                  disabled={loading || editLoading}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Email Address *"
              type="email"
              required
              value={newRetailer.email}
              onChange={(e) => setNewRetailer({ ...newRetailer, email: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              disabled={loading || editLoading}
            />

            {/* Identity Documents */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Identity Documents
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Aadhar Card Number *"
                  required
                  value={newRetailer.aadhar_card}
                  onChange={(e) => setNewRetailer({ ...newRetailer, aadhar_card: e.target.value })}
                  inputProps={{ maxLength: 12, inputMode: 'numeric' }}
                  helperText="12-digit number"
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="PAN Card Number *"
                  required
                  value={newRetailer.pan_number}
                  onChange={(e) => setNewRetailer({ ...newRetailer, pan_number: e.target.value.toUpperCase() })}
                  inputProps={{ maxLength: 10 }}
                  helperText="10-character alphanumeric"
                  disabled={loading || editLoading}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="GST Number"
              value={newRetailer.gst_number}
              onChange={(e) => setNewRetailer({ ...newRetailer, gst_number: e.target.value.toUpperCase() })}
              helperText="Optional"
              disabled={loading || editLoading}
            />

            {/* Address Details */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Address Details
            </Typography>

            <TextField
              fullWidth
              label="Street *"
              required
              value={newRetailer.address.street}
              onChange={(e) => setNewRetailer({
                ...newRetailer,
                address: { ...newRetailer.address, street: e.target.value }
              })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              disabled={loading || editLoading}
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City *"
                  required
                  value={newRetailer.address.city}
                  onChange={(e) => setNewRetailer({
                    ...newRetailer,
                    address: { ...newRetailer.address, city: e.target.value }
                  })}
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State *"
                  required
                  value={newRetailer.address.state}
                  onChange={(e) => setNewRetailer({
                    ...newRetailer,
                    address: { ...newRetailer.address, state: e.target.value }
                  })}
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="PIN Code *"
                  required
                  value={newRetailer.address.pin_code}
                  onChange={(e) => setNewRetailer({
                    ...newRetailer,
                    address: { ...newRetailer.address, pin_code: e.target.value }
                  })}
                  inputProps={{ maxLength: 6, inputMode: 'numeric' }}
                  disabled={loading || editLoading}
                />
              </Grid>
            </Grid>

            {/* Commission Settings */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Commission Settings
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Commission Amount (₹)"
                  type="number"
                  value={newRetailer.userAmount}
                  onChange={(e) => setNewRetailer({
                    ...newRetailer,
                    userAmount: e.target.value
                  })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CurrencyRupeeIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  helperText="Optional"
                  disabled={loading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Commission Percentage (%)"
                  type="number"
                  value={newRetailer.userPercentage}
                  onChange={(e) => setNewRetailer({
                    ...newRetailer,
                    userPercentage: e.target.value
                  })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PercentIcon fontSize="small" />
                      </InputAdornment>
                    ),
                    inputProps: { max: 100, min: 0, step: 0.1 }
                  }}
                  helperText="0-100% (Optional)"
                  disabled={loading || editLoading}
                />
              </Grid>
            </Grid>

            <Typography variant="caption" color="textSecondary" sx={{ mt: 2 }}>
              * Required fields
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button onClick={handleDialogClose} color="inherit" disabled={loading || editLoading}>
            Cancel
          </Button>
          <Button
            onClick={handleSaveRetailer}
            color="primary"
            variant="contained"
            size="large"
            disabled={loading || editLoading}
            startIcon={(loading || editLoading) ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {(loading || editLoading)
              ? (isEditMode ? 'Updating...' : 'Creating...')
              : (isEditMode ? 'Update Retailer' : 'Save Retailer')
            }
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default RetailersList;