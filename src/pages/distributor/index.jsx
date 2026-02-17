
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
//   Add as AddIcon,
//   AttachMoney as MoneyIcon,
//   Percent as PercentIcon,
//   Person as PersonIcon,
//   Phone as PhoneIcon,
//   LocationOn as LocationIcon,
//   CurrencyRupee as CurrencyRupeeIcon
// } from '@mui/icons-material';
// import { ShopOutlined } from '@ant-design/icons';
// import { useSelector, useDispatch } from 'react-redux';
// import { 
//   createUserAPI, 
//   resetAddDistributor,
//    fetchRetailers,  
//    fetchDistributors
// } from '../../api/newuser/usersSlice'; // Adjust the path as needed

// const DistributorList = () => {
//   const dispatch = useDispatch();

//   // Redux selectors
//   const distributorLoading = useSelector((s) => s.users.distributorLoading);
//   const distributorError = useSelector((s) => s.users.distributorError);
//   const distributorSuccess = useSelector((s) => s.users.distributorSuccess);
//   const createdDistributor = useSelector((s) => s.users.createdDistributor);

//   //distributors selectors
//   const distributorsFromAPI = useSelector((s) => s.users.distributors);
// const distributorsLoading = useSelector((s) => s.users.distributorsLoading);
// const distributorsError = useSelector((s) => s.users.distributorsError);

//   const [distributors, setDistributors] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [selectedDistributor, setSelectedDistributor] = useState(null);
//   const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
//   const [openCreateDialog, setOpenCreateDialog] = useState(false);
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   const [newDistributor, setNewDistributor] = useState({
//     first_name: '',
//     last_name: '',
//     business_name: '',
//     mobile_number: '',
//     email: '',
//     aadhar_card: '',
//     pan_number: '',
//     gst_number: '',
//     role: 'distributor',
//     userAmount: '',
//     userPercentage: '',
//     address: {
//       street: '',
//       city: '',
//       state: '',
//       pin_code: ''
//     }
//   });


//   useEffect(() => {
//   dispatch(fetchDistributors());
// }, [dispatch]);

//  useEffect(() => {
//     if (Array.isArray(distributorsFromAPI)) {
//       const mappedDistributors = distributorsFromAPI.map((u, index) => ({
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

//        setDistributors(mappedDistributors);
//     }
//   }, [distributorsFromAPI]);


//   // Handle API response notifications
//   useEffect(() => {
//     if (distributorSuccess && createdDistributor) {
//       setSnackbar({
//         open: true,
//         message: 'Distributor created successfully!',
//         severity: 'success'
//       });

//       // Add new distributor to the list
//       const newDistributorObj = {
//         id: distributors.length + 1,
//         name: `${createdDistributor.data?.first_name || newDistributor.first_name} ${createdDistributor.data?.last_name || newDistributor.last_name}`,
//         firstName: createdDistributor.data?.first_name || newDistributor.first_name,
//         lastName: createdDistributor.data?.last_name || newDistributor.last_name,
//         businessName: createdDistributor.data?.business_name || newDistributor.business_name,
//         user_name: createdDistributor.data?.user_name,
//         userId: createdDistributor.data?.user_name || `DIST${String(distributors.length + 1).padStart(3, '0')}`,
//         phone: createdDistributor.data?.mobile_number || newDistributor.mobile_number,
//         email: createdDistributor.data?.email || newDistributor.email,
//         aadhar: createdDistributor.data?.aadhar_card || newDistributor.aadhar_card,
//         pan: createdDistributor.data?.pan_number || newDistributor.pan_number,
//         gst: createdDistributor.data?.gst_number || newDistributor.gst_number,
//         address: `${newDistributor.address.street}, ${newDistributor.address.city}`,
//         pincode: newDistributor.address.pin_code,
//         city: newDistributor.address.city,
//         district: newDistributor.address.city,
//         state: newDistributor.address.state,
//         commission: {
//           amount: parseFloat(newDistributor.userAmount) || 0,
//           percentage: parseFloat(newDistributor.userPercentage) || 0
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

//       const updatedDistributors = [...distributors, newDistributorObj];
//       setDistributors(updatedDistributors);
//       localStorage.setItem('Distributors', JSON.stringify(updatedDistributors));

//       // Reset form
//       setNewDistributor({
//         first_name: '',
//         last_name: '',
//         business_name: '',
//         mobile_number: '',
//         email: '',
//         aadhar_card: '',
//         pan_number: '',
//         gst_number: '',
//         role: 'distributor',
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
//       dispatch(resetAddDistributor());
//     }

//     if (distributorError) {
//       setSnackbar({
//         open: true,
//         message: distributorError,
//         severity: 'error'
//       });
//     }
//   }, [distributorSuccess, distributorError, createdDistributor, dispatch, distributors.length]);

//   // Handle create distributor API call
//   const handleCreateDistributor = async () => {
//     // Validate required fields
//     if (!newDistributor.first_name || !newDistributor.last_name ||
//       !newDistributor.mobile_number || !newDistributor.email ||
//       !newDistributor.aadhar_card || !newDistributor.pan_number ||
//       !newDistributor.address.street || !newDistributor.address.city ||
//       !newDistributor.address.state || !newDistributor.address.pin_code) {
//       setSnackbar({
//         open: true,
//         message: 'Please fill all required fields',
//         severity: 'warning'
//       });
//       return;
//     }

//     // Prepare payload according to API specification for distributor
//     const payload = {
//       first_name: newDistributor.first_name,
//       last_name: newDistributor.last_name,
//       mobile_number: newDistributor.mobile_number,
//       email: newDistributor.email,
//       business_name: newDistributor.business_name,
//       aadhar_card: newDistributor.aadhar_card,
//       pan_number: newDistributor.pan_number,
//       gst_number: newDistributor.gst_number,
//       role: 'distributor', // Changed from 'user' to 'distributor'
//       userAmount: parseFloat(newDistributor.userAmount) || 0,
//       userPercentage: parseFloat(newDistributor.userPercentage) || 0,
//       address: {
//         street: newDistributor.address.street,
//         city: newDistributor.address.city,
//         state: newDistributor.address.state,
//         pin_code: newDistributor.address.pin_code
//       }
//     };

//     // Dispatch the API call
//     dispatch(createUserAPI(payload));
//   };

//   // Filter distributors based on search and status
//   const filteredDistributors = distributors.filter(distributor => {
//     const matchesSearch =
//       distributor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.phone?.includes(searchTerm) ||
//       distributor.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       distributor.state?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesStatus = filterStatus === 'all' || distributor.status === filterStatus;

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
//   const handleViewDetails = (distributor) => {
//     setSelectedDistributor(distributor);
//     setOpenDetailsDialog(true);
//   };

//   // Handle close details dialog
//   const handleCloseDetailsDialog = () => {
//     setOpenDetailsDialog(false);
//     setSelectedDistributor(null);
//   };

//   // Handle status toggle
//   const handleStatusToggle = (id) => {
//     const updatedDistributors = distributors.map(distributor =>
//       distributor.id === id
//         ? { ...distributor, status: distributor.status === 'active' ? 'inactive' : 'active' }
//         : distributor
//     );

//     setDistributors(updatedDistributors);
//     localStorage.setItem('Distributors', JSON.stringify(updatedDistributors));
//   };

//   // Handle toggle order access
//   const handleToggleOrderAccess = (id, type) => {
//     const updatedDistributors = distributors.map(distributor =>
//       distributor.id === id
//         ? {
//           ...distributor,
//           orderAccess: {
//             ...distributor.orderAccess,
//             [type]: !distributor.orderAccess[type]
//           }
//         }
//         : distributor
//     );

//     setDistributors(updatedDistributors);
//     localStorage.setItem('Distributors', JSON.stringify(updatedDistributors));
//   };

//   // Handle delete distributor
//   const handleDeleteDistributor = (id) => {
//     if (window.confirm('Are you sure you want to delete this distributor?')) {
//       const updatedDistributors = distributors.filter(distributor => distributor.id !== id);
//       setDistributors(updatedDistributors);
//       localStorage.setItem('Distributors', JSON.stringify(updatedDistributors));
//     }
//   };

//   // Handle edit distributor
//   const handleEditDistributor = (distributor) => {
//     setNewDistributor({
//       first_name: distributor.firstName || '',
//       last_name: distributor.lastName || '',
//       business_name: distributor.businessName || '',
//       mobile_number: distributor.phone || '',
//       email: distributor.email || '',
//       aadhar_card: distributor.aadhar || '',
//       pan_number: distributor.pan || '',
//       gst_number: distributor.gst || '',
//       role: 'distributor',
//       userAmount: distributor.commission?.amount?.toString() || '',
//       userPercentage: distributor.commission?.percentage?.toString() || '',
//       address: {
//         street: distributor.address?.split(',')[0]?.trim() || '',
//         city: distributor.city || '',
//         state: distributor.state || '',
//         pin_code: distributor.pincode || ''
//       }
//     });

//     setOpenCreateDialog(true);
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
//     total: distributors.length,
//     active: distributors.filter(d => d.status === 'active').length,
//     pending: distributors.filter(d => d.status === 'pending').length,
//     totalOrders: distributors.reduce((sum, d) => sum + (d.totalOrders?.total || 0), 0),
//     totalCommission: distributors.reduce((sum, d) => sum + (d.commission?.amount || 0), 0)
//   };

//   // Handle snackbar close
//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   // Handle form input changes
//   const handleInputChange = (field, value) => {
//     if (field.includes('.')) {
//       const [parent, child] = field.split('.');
//       setNewDistributor({
//         ...newDistributor,
//         [parent]: {
//           ...newDistributor[parent],
//           [child]: value
//         }
//       });
//     } else {
//       setNewDistributor({
//         ...newDistributor,
//         [field]: value
//       });
//     }
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box sx={{ mb: 4 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
//           <ShopOutlined style={{ fontSize: '32px', color: '#1976d2' }} />
//           <Typography variant="h4" component="h1" fontWeight="bold">
//             All Distributors List
//           </Typography>
//         </Box>
//         <Typography variant="body1" color="textSecondary">
//           Manage all distributor accounts, commissions, and order access
//         </Typography>
//       </Box>

//       {/* Statistics Cards */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ backgroundColor: '#e3f2fd' }}>
//             <CardContent>
//               <Typography variant="h6" color="primary" gutterBottom>
//                 Total Distributors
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
//                 Active Distributors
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
//                 Pending Distributors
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
//             placeholder="Search distributors..."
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
//         </Box>

//         <Button
//           startIcon={<AddIcon />}
//           variant="contained"
//           color="primary"
//           onClick={() => setOpenCreateDialog(true)}
//         >
//           Add New Distributor
//         </Button>
//       </Box>

//       {/* Table */}
//       <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
//         <Table>
//           <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
//             <TableRow>
//               <TableCell><strong>SR. NO.</strong></TableCell>
//               <TableCell><strong>DISTRIBUTOR DETAILS</strong></TableCell>
//               <TableCell><strong>CONTACT INFO</strong></TableCell>
//               <TableCell><strong>COMMISSION</strong></TableCell>
//               <TableCell><strong>TOTAL ORDERS</strong></TableCell>
//               <TableCell><strong>ORDER ACCESS</strong></TableCell>
//               <TableCell><strong>STATUS</strong></TableCell>
//               <TableCell><strong>ACTIONS</strong></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredDistributors.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                   <Typography variant="body1" color="textSecondary">
//                     No distributors found. Add your first distributor using the "Add New Distributor" button.
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredDistributors
//                 .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                 .map((distributor, index) => (
//                   <TableRow key={distributor.id} hover>
//                     <TableCell>{page * rowsPerPage + index + 1}</TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar sx={{ bgcolor: distributor.avatarColor }}>
//                           {distributor.name?.charAt(0) || 'D'}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="body1" fontWeight="bold">
//                             {distributor.name}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             ID: {distributor.userId}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             {distributor.businessName}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             {distributor.city},{distributor.state},{distributor.pincode}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
//                           <PhoneIcon fontSize="small" color="action" />
//                           <Typography variant="body1">
//                             {distributor.phone}
//                           </Typography>
//                         </Box>
//                         <Typography variant="body2" color="textSecondary">
//                           {distributor.email}
//                         </Typography>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                           <CurrencyRupeeIcon fontSize="small" color="primary" />
//                           <Typography variant="body1" fontWeight="bold" color="primary">
//                             ₹{distributor.commission?.amount?.toLocaleString() || '0'}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
//                           <PercentIcon fontSize="small" sx={{ color: '#1976d2' }} />
//                           <Typography variant="body2" color="primary">
//                             {distributor.commission?.percentage || '0'}%
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Button
//                         variant="outlined"
//                         size="small"
//                         startIcon={<VisibilityIcon />}
//                         onClick={() => handleViewDetails(distributor)}
//                         sx={{ mb: 1 }}
//                         disabled={!distributor.totalOrders?.total}
//                       >
//                         View Orders
//                       </Button>
//                       <Box>
//                         <Typography variant="body2">
//                           <strong>Total:</strong> {distributor.totalOrders?.total || 0}
//                         </Typography>
//                         <Typography variant="body2" color="textSecondary">
//                           Domestic: {distributor.totalOrders?.domestic || 0} | Cargo: {distributor.totalOrders?.cargo || 0}
//                         </Typography>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                         <Tooltip title={distributor.orderAccess?.cargo ? "Disable Cargo Access" : "Enable Cargo Access"}>
//                           <Chip
//                             icon={distributor.orderAccess?.cargo ? <CheckCircleIcon /> : <CircleIcon />}
//                             label="Cargo"
//                             color={distributor.orderAccess?.cargo ? "primary" : "default"}
//                             size="small"
//                             onClick={() => handleToggleOrderAccess(distributor.id, 'cargo')}
//                             clickable
//                             variant={distributor.orderAccess?.cargo ? "filled" : "outlined"}
//                           />
//                         </Tooltip>
//                         <Tooltip title={distributor.orderAccess?.domestic ? "Disable Domestic Access" : "Enable Domestic Access"}>
//                           <Chip
//                             icon={distributor.orderAccess?.domestic ? <CheckCircleIcon /> : <CircleIcon />}
//                             label="Domestic"
//                             color={distributor.orderAccess?.domestic ? "success" : "default"}
//                             size="small"
//                             onClick={() => handleToggleOrderAccess(distributor.id, 'domestic')}
//                             clickable
//                             variant={distributor.orderAccess?.domestic ? "filled" : "outlined"}
//                           />
//                         </Tooltip>
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <Chip
//                           label={distributor.status?.toUpperCase() || 'ACTIVE'}
//                           color={getStatusColor(distributor.status)}
//                           size="small"
//                         />
//                         <Switch
//                           checked={distributor.status === 'active'}
//                           onChange={() => handleStatusToggle(distributor.id)}
//                           color="primary"
//                           size="small"
//                         />
//                       </Box>
//                     </TableCell>

//                     <TableCell>
//                       <Box sx={{ display: 'flex', gap: 1 }}>
//                         <Tooltip title="View Details">
//                           <IconButton
//                             color="primary"
//                             size="small"
//                             onClick={() => handleViewDetails(distributor)}
//                           >
//                             <VisibilityIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Edit">
//                           <IconButton
//                             color="info"
//                             size="small"
//                             onClick={() => handleEditDistributor(distributor)}
//                           >
//                             <EditIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Delete">
//                           <IconButton
//                             color="error"
//                             size="small"
//                             onClick={() => handleDeleteDistributor(distributor.id)}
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
//       {filteredDistributors.length > 0 && (
//         <TablePagination
//           component="div"
//           count={filteredDistributors.length}
//           page={page}
//           onPageChange={handleChangePage}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//           rowsPerPageOptions={[5, 10, 25, 50]}
//           sx={{ mt: 2 }}
//         />
//       )}

//       {/* Create/Edit Distributor Dialog */}
//       <Dialog
//         open={openCreateDialog}
//         onClose={() => setOpenCreateDialog(false)}
//         maxWidth="md"
//         fullWidth
//         scroll="paper"
//       >
//         <DialogTitle>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <Typography variant="h6">Add New Distributor</Typography>
//             <IconButton onClick={() => setOpenCreateDialog(false)} size="small">
//               <CloseIcon />
//             </IconButton>
//           </Box>
//         </DialogTitle>

//         <DialogContent dividers>
//           {distributorLoading && (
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
//                   value={newDistributor.first_name}
//                   onChange={(e) => handleInputChange('first_name', e.target.value)}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PersonIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Last Name *"
//                   required
//                   value={newDistributor.last_name}
//                   onChange={(e) => handleInputChange('last_name', e.target.value)}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PersonIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="Business Name *"
//               required
//               value={newDistributor.business_name}
//               onChange={(e) => handleInputChange('business_name', e.target.value)}
//               disabled={distributorLoading}
//             />

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Contact Information
//             </Typography>

//             <TextField
//               fullWidth
//               label="Mobile Number *"
//               required
//               type="tel"
//               value={newDistributor.mobile_number}
//               onChange={(e) => handleInputChange('mobile_number', e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <PhoneIcon fontSize="small" />
//                   </InputAdornment>
//                 ),
//               }}
//               helperText="10-digit mobile number"
//               disabled={distributorLoading}
//             />

//             <TextField
//               fullWidth
//               label="Email Address *"
//               type="email"
//               required
//               value={newDistributor.email}
//               onChange={(e) => handleInputChange('email', e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <PersonIcon fontSize="small" />
//                   </InputAdornment>
//                 ),
//               }}
//               disabled={distributorLoading}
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
//                   value={newDistributor.aadhar_card}
//                   onChange={(e) => handleInputChange('aadhar_card', e.target.value)}
//                   inputProps={{ maxLength: 12, inputMode: 'numeric' }}
//                   helperText="12-digit number"
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="PAN Card Number *"
//                   required
//                   value={newDistributor.pan_number}
//                   onChange={(e) => handleInputChange('pan_number', e.target.value.toUpperCase())}
//                   inputProps={{ maxLength: 10 }}
//                   helperText="10-character alphanumeric"
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="GST Number"
//               value={newDistributor.gst_number}
//               onChange={(e) => handleInputChange('gst_number', e.target.value.toUpperCase())}
//               helperText="Optional"
//               disabled={distributorLoading}
//             />

//             <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
//               Address Details
//             </Typography>

//             <TextField
//               fullWidth
//               label="Street *"
//               required
//               value={newDistributor.address.street}
//               onChange={(e) => handleInputChange('address.street', e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <LocationIcon fontSize="small" />
//                   </InputAdornment>
//                 ),
//               }}
//               disabled={distributorLoading}
//             />

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="City *"
//                   required
//                   value={newDistributor.address.city}
//                   onChange={(e) => handleInputChange('address.city', e.target.value)}
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="State *"
//                   required
//                   value={newDistributor.address.state}
//                   onChange={(e) => handleInputChange('address.state', e.target.value)}
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="PIN Code *"
//                   required
//                   value={newDistributor.address.pin_code}
//                   onChange={(e) => handleInputChange('address.pin_code', e.target.value)}
//                   inputProps={{ maxLength: 6, inputMode: 'numeric' }}
//                   disabled={distributorLoading}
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
//                   value={newDistributor.userAmount}
//                   onChange={(e) => handleInputChange('userAmount', e.target.value)}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <CurrencyRupeeIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                   helperText="Optional"
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6}>
//                 <TextField
//                   fullWidth
//                   label="Commission Percentage (%)"
//                   type="number"
//                   value={newDistributor.userPercentage}
//                   onChange={(e) => handleInputChange('userPercentage', e.target.value)}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PercentIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                     inputProps: { max: 100, min: 0, step: 0.1 }
//                   }}
//                   helperText="0-100% (Optional)"
//                   disabled={distributorLoading}
//                 />
//               </Grid>
//             </Grid>

//             <Typography variant="caption" color="textSecondary" sx={{ mt: 2 }}>
//               * Required fields
//             </Typography>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{ p: 3, pt: 2 }}>
//           <Button onClick={() => setOpenCreateDialog(false)} color="inherit" disabled={distributorLoading}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleCreateDistributor}
//             color="primary"
//             variant="contained"
//             size="large"
//             disabled={distributorLoading}
//             startIcon={distributorLoading ? <CircularProgress size={20} color="inherit" /> : null}
//           >
//             {distributorLoading ? 'Creating...' : 'Save Distributor'}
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

// export default DistributorList;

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
  Add as AddIcon,
  AttachMoney as MoneyIcon,
  Percent as PercentIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CurrencyRupee as CurrencyRupeeIcon
} from '@mui/icons-material';
import { ShopOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import {
  createUserAPI,
  resetAddDistributor,
  editUser,
  resetEditUser,
  changeUserStatus,
  deleteUser,
  resetDeleteUser,
  resetChangeUserStatus,
  fetchDistributors,
  selectDistributors,
  selectDistributorsLoading,
  selectDistributorsError,
  selectDistributorsPagination,
  selectDeleteUserLoading,
  selectDeleteUserSuccess,
  selectDeleteUserError
} from '../../api/newuser/usersSlice'; // Adjust the path as needed

const DistributorList = () => {
  const dispatch = useDispatch();

  const deleteLoading = useSelector(selectDeleteUserLoading);
  const deleteSuccess = useSelector(selectDeleteUserSuccess);
  const deleteError = useSelector(selectDeleteUserError);


  // Redux selectors
  const distributorLoading = useSelector((s) => s.users.distributorLoading);
  const distributorError = useSelector((s) => s.users.distributorError);
  const distributorSuccess = useSelector((s) => s.users.distributorSuccess);
  const createdDistributor = useSelector((s) => s.users.createdDistributor);

  // Edit selectors
  const editLoading = useSelector((s) => s.users.editLoading);
  const editError = useSelector((s) => s.users.editError);
  const editSuccess = useSelector((s) => s.users.editSuccess);
  const editedUser = useSelector((s) => s.users.editedUser);

  // Status change selectors
  const statusChangeLoading = useSelector((s) => s.users.statusChangeLoading);
  const statusChangeError = useSelector((s) => s.users.statusChangeError);
  const statusChangeSuccess = useSelector((s) => s.users.statusChangeSuccess);

  // Distributors selectors with pagination
  const distributorsFromAPI = useSelector(selectDistributors);
  const distributorsLoading = useSelector(selectDistributorsLoading);
  const distributorsError = useSelector(selectDistributorsError);
  const distributorsPagination = useSelector(selectDistributorsPagination);

  const [distributors, setDistributors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedDistributor, setSelectedDistributor] = useState(null);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [newDistributor, setNewDistributor] = useState({
    first_name: '',
    last_name: '',
    business_name: '',
    mobile_number: '',
    email: '',
    aadhar_card: '',
    pan_number: '',
    gst_number: '',
    role: 'distributor',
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
  const [editingDistributorId, setEditingDistributorId] = useState(null);
  const [editingDistributorLocalId, setEditingDistributorLocalId] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  // Fetch distributors with pagination and filters
  const fetchDistributorsData = (pageNumber = 1, pageSize = rowsPerPage, search = searchTerm, status = filterStatus) => {
    setIsFetching(true);
    dispatch(fetchDistributors({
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
    fetchDistributorsData(1, rowsPerPage, searchTerm, filterStatus);
  }, []);

  // Map distributors from API
  useEffect(() => {
    if (Array.isArray(distributorsFromAPI)) {
      const mappedDistributors = distributorsFromAPI.map((u, index) => ({
        id: index + 1,
        _id: u._id,
        name: `${u.first_name} ${u.last_name}`,
        firstName: u.first_name,
        lastName: u.last_name,
        businessName: u.business_name,
        userId: u.user_name,
        phone: u.mobile_number,
        email: u.email,
        aadhar: u.aadhar_card,
        pan: u.pan_number,
        gst: u.gst_number,
        city: u.address?.city,
        state: u.address?.state,
        pincode: u.address?.pin_code,
        address: `${u.address?.street}, ${u.address?.city}`,
        street: u.address?.street,
        status: u.status || 'active',
        commission: {
          amount: u.userAmount || 0,
          percentage: u.userPercentage || 0
        },
        totalOrders: { domestic: 0, cargo: 0, total: 0 },
        orderAccess: { domestic: false, cargo: false }
      }));

      setDistributors(mappedDistributors);
    }
  }, [distributorsFromAPI]);

  // Handle search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDistributorsData(1, rowsPerPage, searchTerm, filterStatus);
      setPage(0);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, filterStatus]);

  // Handle status change notifications
  useEffect(() => {
    if (statusChangeSuccess) {
      setSnackbar({
        open: true,
        message: 'Status updated successfully!',
        severity: 'success'
      });
      fetchDistributorsData(distributorsPagination.page, rowsPerPage, searchTerm, filterStatus);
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
    if (distributorSuccess && createdDistributor) {
      setSnackbar({
        open: true,
        message: 'Distributor created successfully!',
        severity: 'success'
      });
      fetchDistributorsData(distributorsPagination.page, rowsPerPage, searchTerm, filterStatus);
      setNewDistributor({
        first_name: '',
        last_name: '',
        business_name: '',
        mobile_number: '',
        email: '',
        aadhar_card: '',
        pan_number: '',
        gst_number: '',
        role: 'distributor',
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
      dispatch(resetAddDistributor());
    }

    if (distributorError) {
      setSnackbar({
        open: true,
        message: distributorError,
        severity: 'error'
      });
    }

    if (editSuccess && editedUser) {
      setSnackbar({
        open: true,
        message: 'Distributor updated successfully!',
        severity: 'success'
      });
      fetchDistributorsData(distributorsPagination.page, rowsPerPage, searchTerm, filterStatus);
      setNewDistributor({
        first_name: '',
        last_name: '',
        business_name: '',
        mobile_number: '',
        email: '',
        aadhar_card: '',
        pan_number: '',
        gst_number: '',
        role: 'distributor',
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
      setEditingDistributorId(null);
      setEditingDistributorLocalId(null);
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
    distributorSuccess,
    distributorError,
    createdDistributor,
    editSuccess,
    editError,
    editedUser,
    dispatch
  ]);

  // Handle page change for MUI TablePagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    const apiPage = newPage + 1;
    fetchDistributorsData(apiPage, rowsPerPage, searchTerm, filterStatus);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchDistributorsData(1, newRowsPerPage, searchTerm, filterStatus);
  };

  // Handle create distributor API call
  const handleCreateDistributor = async () => {
    if (!newDistributor.first_name || !newDistributor.last_name ||
      !newDistributor.mobile_number || !newDistributor.email ||
      !newDistributor.aadhar_card || !newDistributor.pan_number ||
      !newDistributor.address.street || !newDistributor.address.city ||
      !newDistributor.address.state || !newDistributor.address.pin_code) {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'warning'
      });
      return;
    }

    const payload = {
      first_name: newDistributor.first_name,
      last_name: newDistributor.last_name,
      mobile_number: newDistributor.mobile_number,
      email: newDistributor.email,
      business_name: newDistributor.business_name,
      aadhar_card: newDistributor.aadhar_card,
      pan_number: newDistributor.pan_number,
      gst_number: newDistributor.gst_number,
      role: 'distributor',
      userAmount: parseFloat(newDistributor.userAmount) || 0,
      userPercentage: parseFloat(newDistributor.userPercentage) || 0,
      address: {
        street: newDistributor.address.street,
        city: newDistributor.address.city,
        state: newDistributor.address.state,
        pin_code: newDistributor.address.pin_code
      }
    };

    dispatch(createUserAPI(payload));
  };

  // Handle update distributor API call
  const handleUpdateDistributor = async () => {
    if (!newDistributor.first_name || !newDistributor.last_name ||
      !newDistributor.mobile_number || !newDistributor.email ||
      !newDistributor.aadhar_card || !newDistributor.pan_number ||
      !newDistributor.address.street || !newDistributor.address.city ||
      !newDistributor.address.state || !newDistributor.address.pin_code) {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'warning'
      });
      return;
    }

    const payload = {
      first_name: newDistributor.first_name,
      last_name: newDistributor.last_name,
      mobile_number: newDistributor.mobile_number,
      email: newDistributor.email,
      business_name: newDistributor.business_name,
      aadhar_card: newDistributor.aadhar_card,
      pan_number: newDistributor.pan_number,
      gst_number: newDistributor.gst_number,
      role: 'distributor',
      userAmount: parseFloat(newDistributor.userAmount) || 0,
      userPercentage: parseFloat(newDistributor.userPercentage) || 0,
      address: {
        street: newDistributor.address.street,
        city: newDistributor.address.city,
        state: newDistributor.address.state,
        pin_code: newDistributor.address.pin_code
      }
    };

    dispatch(editUser({
      id: editingDistributorId,
      data: payload
    }));
  };

  // Handle status toggle with API
  const handleStatusToggle = async (distributor) => {
    try {
      const newStatus = distributor.status === 'active' ? 'inactive' : 'active';

      const result = await dispatch(
        changeUserStatus({
          id: distributor._id,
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

  // Handle edit distributor click
  const handleEditDistributor = (distributor) => {
    setIsEditMode(true);
    setEditingDistributorId(distributor._id);
    setEditingDistributorLocalId(distributor.id);

    setNewDistributor({
      first_name: distributor.firstName || '',
      last_name: distributor.lastName || '',
      business_name: distributor.businessName || '',
      mobile_number: distributor.phone || '',
      email: distributor.email || '',
      aadhar_card: distributor.aadhar || '',
      pan_number: distributor.pan || '',
      gst_number: distributor.gst || '',
      role: 'distributor',
      userAmount: distributor.commission?.amount?.toString() || '',
      userPercentage: distributor.commission?.percentage?.toString() || '',
      address: {
        street: distributor.street || distributor.address?.split(',')[0]?.trim() || '',
        city: distributor.city || '',
        state: distributor.state || '',
        pin_code: distributor.pincode || ''
      }
    });

    setOpenCreateDialog(true);
  };

  // Handle save button click (create or update)
  const handleSaveDistributor = () => {
    if (isEditMode) {
      handleUpdateDistributor();
    } else {
      handleCreateDistributor();
    }
  };

  // Handle view details
  const handleViewDetails = (distributor) => {
    setSelectedDistributor(distributor);
    setOpenDetailsDialog(true);
  };

  // Handle dialog close
  const handleDialogClose = () => {
    setOpenCreateDialog(false);
    setIsEditMode(false);
    setEditingDistributorId(null);
    setEditingDistributorLocalId(null);
    setNewDistributor({
      first_name: '',
      last_name: '',
      business_name: '',
      mobile_number: '',
      email: '',
      aadhar_card: '',
      pan_number: '',
      gst_number: '',
      role: 'distributor',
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

  // Handle toggle order access
  const handleToggleOrderAccess = (id, type) => {
    const updatedDistributors = distributors.map(distributor =>
      distributor.id === id
        ? {
          ...distributor,
          orderAccess: {
            ...distributor.orderAccess,
            [type]: !distributor.orderAccess[type]
          }
        }
        : distributor
    );

    setDistributors(updatedDistributors);
  };

  // Handle delete distributor
  const handleDeleteDistributor = async (distributor) => {
  if (window.confirm('Are you sure you want to delete this distributor?')) {
    try {
      const result = await dispatch(deleteUser(distributor._id)).unwrap();
      
      if (result) {
        setSnackbar({
          open: true,
          message: 'Distributor deleted successfully!',
          severity: 'success'
        });
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: `Failed to delete distributor: ${err}`,
        severity: 'error'
      });
    }
  }
};
  useEffect(() => {
  if (deleteSuccess) {
    setSnackbar({
      open: true,
      message: 'Distributor deleted successfully!',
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
    total: distributorsPagination.totalCount || 0,
    active: distributors.filter(d => d.status === 'active').length,
    pending: distributors.filter(d => d.status === 'pending').length,
    totalOrders: distributors.reduce((sum, d) => sum + (d.totalOrders?.total || 0), 0),
    totalCommission: distributors.reduce((sum, d) => sum + (d.commission?.amount || 0), 0)
  };

  // Handle snackbar close
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Loading overlay for table
  const renderLoadingOverlay = () => {
    if (distributorsLoading || isFetching) {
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
            All Distributors List
          </Typography>
        </Box>
        <Typography variant="body1" color="textSecondary">
          Manage all distributor accounts, commissions, and order access
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h6" color="primary" gutterBottom>
                Total Distributors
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
                Active Distributors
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
                Pending Distributors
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
            placeholder="Search distributors..."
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
          Add New Distributor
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
                <TableCell><strong>DISTRIBUTOR DETAILS</strong></TableCell>
                <TableCell><strong>CONTACT INFO</strong></TableCell>
                <TableCell><strong>COMMISSION</strong></TableCell>
                <TableCell><strong>TOTAL ORDERS</strong></TableCell>
                <TableCell><strong>ORDER ACCESS</strong></TableCell>
                <TableCell><strong>STATUS</strong></TableCell>
                <TableCell><strong>ACTIONS</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {distributors.length === 0 && !distributorsLoading ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                    <Typography variant="body1" color="textSecondary">
                      {distributorsError || 'No distributors found. Add your first distributor using the "Add New Distributor" button.'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                distributors.map((distributor, index) => (
                  <TableRow key={distributor.id} hover>
                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: distributor.avatarColor }}>
                          {distributor.name?.charAt(0) || 'D'}
                        </Avatar>
                        <Box>
                          <Typography variant="body1" fontWeight="bold">
                            {distributor.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            ID: {distributor.userId}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {distributor.businessName}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {distributor.city},{distributor.state},{distributor.pincode}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <PhoneIcon fontSize="small" color="action" />
                          <Typography variant="body1">
                            {distributor.phone}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="textSecondary">
                          {distributor.email}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CurrencyRupeeIcon fontSize="small" color="primary" />
                          <Typography variant="body1" fontWeight="bold" color="primary">
                            ₹{distributor.commission?.amount?.toLocaleString() || '0'}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <PercentIcon fontSize="small" sx={{ color: '#1976d2' }} />
                          <Typography variant="body2" color="primary">
                            {distributor.commission?.percentage || '0'}%
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewDetails(distributor)}
                        sx={{ mb: 1 }}
                        disabled={!distributor.totalOrders?.total}
                      >
                        View Orders
                      </Button>
                      <Box>
                        <Typography variant="body2">
                          <strong>Total:</strong> {distributor.totalOrders?.total || 0}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Domestic: {distributor.totalOrders?.domestic || 0} | Cargo: {distributor.totalOrders?.cargo || 0}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Tooltip title={distributor.orderAccess?.cargo ? "Disable Cargo Access" : "Enable Cargo Access"}>
                          <Chip
                            icon={distributor.orderAccess?.cargo ? <CheckCircleIcon /> : <CircleIcon />}
                            label="Cargo"
                            color={distributor.orderAccess?.cargo ? "primary" : "default"}
                            size="small"
                            onClick={() => handleToggleOrderAccess(distributor.id, 'cargo')}
                            clickable
                            variant={distributor.orderAccess?.cargo ? "filled" : "outlined"}
                          />
                        </Tooltip>
                        <Tooltip title={distributor.orderAccess?.domestic ? "Disable Domestic Access" : "Enable Domestic Access"}>
                          <Chip
                            icon={distributor.orderAccess?.domestic ? <CheckCircleIcon /> : <CircleIcon />}
                            label="Domestic"
                            color={distributor.orderAccess?.domestic ? "success" : "default"}
                            size="small"
                            onClick={() => handleToggleOrderAccess(distributor.id, 'domestic')}
                            clickable
                            variant={distributor.orderAccess?.domestic ? "filled" : "outlined"}
                          />
                        </Tooltip>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={distributor.status?.toUpperCase() || 'ACTIVE'}
                          color={getStatusColor(distributor.status)}
                          size="small"
                        />
                        <Switch
                          checked={distributor.status === 'active'}
                          onChange={() => handleStatusToggle(distributor)}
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
                            onClick={() => handleViewDetails(distributor)}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            color="info"
                            size="small"
                            onClick={() => handleEditDistributor(distributor)}
                            disabled={editLoading}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDeleteDistributor(distributor)}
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
      {distributorsPagination.totalCount > 0 && (
        <TablePagination
          component="div"
          count={distributorsPagination.totalCount || 0}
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

      {/* Create/Edit Distributor Dialog */}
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
              {isEditMode ? 'Edit Distributor' : 'Add New Distributor'}
            </Typography>
            <IconButton onClick={handleDialogClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {(distributorLoading || editLoading) && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
              <CircularProgress />
            </Box>
          )}

          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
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
                  value={newDistributor.first_name}
                  onChange={(e) => setNewDistributor({ ...newDistributor, first_name: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name *"
                  required
                  value={newDistributor.last_name}
                  onChange={(e) => setNewDistributor({ ...newDistributor, last_name: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Business Name *"
              required
              value={newDistributor.business_name}
              onChange={(e) => setNewDistributor({ ...newDistributor, business_name: e.target.value })}
              disabled={distributorLoading || editLoading}
            />

            {/* Contact Information */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Contact Information
            </Typography>

            <TextField
              fullWidth
              label="Mobile Number *"
              required
              type="tel"
              value={newDistributor.mobile_number}
              onChange={(e) => setNewDistributor({ ...newDistributor, mobile_number: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              helperText="10-digit mobile number"
              disabled={distributorLoading || editLoading}
            />

            <TextField
              fullWidth
              label="Email Address *"
              type="email"
              required
              value={newDistributor.email}
              onChange={(e) => setNewDistributor({ ...newDistributor, email: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              disabled={distributorLoading || editLoading}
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
                  value={newDistributor.aadhar_card}
                  onChange={(e) => setNewDistributor({ ...newDistributor, aadhar_card: e.target.value })}
                  inputProps={{ maxLength: 12, inputMode: 'numeric' }}
                  helperText="12-digit number"
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="PAN Card Number *"
                  required
                  value={newDistributor.pan_number}
                  onChange={(e) => setNewDistributor({ ...newDistributor, pan_number: e.target.value.toUpperCase() })}
                  inputProps={{ maxLength: 10 }}
                  helperText="10-character alphanumeric"
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="GST Number"
              value={newDistributor.gst_number}
              onChange={(e) => setNewDistributor({ ...newDistributor, gst_number: e.target.value.toUpperCase() })}
              helperText="Optional"
              disabled={distributorLoading || editLoading}
            />

            {/* Address Details */}
            <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
              Address Details
            </Typography>

            <TextField
              fullWidth
              label="Street *"
              required
              value={newDistributor.address.street}
              onChange={(e) => setNewDistributor({
                ...newDistributor,
                address: { ...newDistributor.address, street: e.target.value }
              })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              disabled={distributorLoading || editLoading}
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City *"
                  required
                  value={newDistributor.address.city}
                  onChange={(e) => setNewDistributor({
                    ...newDistributor,
                    address: { ...newDistributor.address, city: e.target.value }
                  })}
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State *"
                  required
                  value={newDistributor.address.state}
                  onChange={(e) => setNewDistributor({
                    ...newDistributor,
                    address: { ...newDistributor.address, state: e.target.value }
                  })}
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="PIN Code *"
                  required
                  value={newDistributor.address.pin_code}
                  onChange={(e) => setNewDistributor({
                    ...newDistributor,
                    address: { ...newDistributor.address, pin_code: e.target.value }
                  })}
                  inputProps={{ maxLength: 6, inputMode: 'numeric' }}
                  disabled={distributorLoading || editLoading}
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
                  value={newDistributor.userAmount}
                  onChange={(e) => setNewDistributor({
                    ...newDistributor,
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
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Commission Percentage (%)"
                  type="number"
                  value={newDistributor.userPercentage}
                  onChange={(e) => setNewDistributor({
                    ...newDistributor,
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
                  disabled={distributorLoading || editLoading}
                />
              </Grid>
            </Grid>

            <Typography variant="caption" color="textSecondary" sx={{ mt: 2 }}>
              * Required fields
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button onClick={handleDialogClose} color="inherit" disabled={distributorLoading || editLoading}>
            Cancel
          </Button>
          <Button
            onClick={handleSaveDistributor}
            color="primary"
            variant="contained"
            size="large"
            disabled={distributorLoading || editLoading}
            startIcon={(distributorLoading || editLoading) ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {(distributorLoading || editLoading)
              ? (isEditMode ? 'Updating...' : 'Creating...')
              : (isEditMode ? 'Update Distributor' : 'Save Distributor')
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

export default DistributorList;