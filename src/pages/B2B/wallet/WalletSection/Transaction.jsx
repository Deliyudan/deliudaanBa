// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Button,
//   Tabs,
//   Tab,
//   Paper,
//   TextField,
//   InputAdornment,
//   MenuItem,
//   Select,
//   FormControl,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   TableContainer,
//   Chip,
//   Pagination,
//   Grid,
//   Dialog,
//   DialogContent,
//   DialogTitle,
//   IconButton
// } from '@mui/material';
// import SearchIcon from '@mui/icons-material/Search';
// import CloseIcon from '@mui/icons-material/Close';
// import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
// import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
// import { useNavigate } from 'react-router-dom'; // ✅ import
// import WalletRecharge from './WalletRecharge';
// const Transaction = ({ tab, setTab }) => {
//   // const [tab, setTab] = useState(0);
//   const navigate = useNavigate(); // ✅ hook for navigation
//   const handleTabChange = (event, newValue) => {
//     setTab(newValue);
//   };

//   // Dummy Transactions Data
//   const transactions = [
//     {
//       id: 'MTX17557129232143030',
//       date: '20 Aug, 2025 11:32 pm',
//       account: 'DELIYUDAAN Franchise',
//       orderId: 'SG2736-0025',
//       awb: '39173710003334',
//       weightZone: '20 gm A',
//       desc: 'Shipment Delivered',
//       credit: '+₹46.72',
//       debit: '-'
//     },
//     {
//       id: 'MTX17557078016909180',
//       date: '20 Aug, 2025 10:06 pm',
//       account: 'DELIYUDAAN Franchise',
//       orderId: 'SG2736-0046',
//       awb: '39173710003592',
//       weightZone: '1000 gm A',
//       desc: 'Shipment Manifested',
//       credit: '-',
//       debit: '-₹46.72'
//     }
//   ];
//   // ✅ Navigation
//   const handleTransactionClick = (transactionId, awb) => {
//     navigate(`/b2b/finances/billing/transactions/${transactionId}/${awb}`);
//   };

//   // Popup handling
//   const [selectedService, setSelectedService] = useState(null);
//   const [open, setOpen] = useState(false);

//   const handleServiceSelect = (service) => {
//     setSelectedService(service);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedService(null);
//   };

//   return (
//     <Box p={3}>
//       {/* Dialog Popup */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           {selectedService}
//           <IconButton onClick={handleClose}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent dividers>
//           {selectedService === 'Wallet Recharge' && <WalletRecharge />}
//           {/* {selectedService === "Rate Calculator" && <RateCalculator />} */}
//         </DialogContent>
//       </Dialog>

//       {/* Header */}
//       <Typography variant="h6" fontWeight="bold" gutterBottom>
//         Wallet
//       </Typography>

//       <Grid container spacing={2} alignItems="center" justifyContent="space-between" mb={3}>
//         {/* Balance Cards */}
//         <Grid item xs={12} md={8}>
//           <Grid container spacing={2}>
//             <Grid item xs={12} sm={4}>
//               <Paper sx={{ p: 2 }}>
//                 <Typography variant="body2" color="text.secondary">
//                   Current Balance
//                 </Typography>
//                 <Typography variant="h6" color="green">
//                   ₹ 50.30
//                 </Typography>
//               </Paper>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Paper sx={{ p: 2 }}>
//                 <Typography variant="body2" color="text.secondary">
//                   Total Credit
//                 </Typography>
//                 <Typography variant="h6">₹1,672.73</Typography>
//               </Paper>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Paper sx={{ p: 2 }}>
//                 <Typography variant="body2" color="text.secondary">
//                   Total Debit
//                 </Typography>
//                 <Typography variant="h6">₹4,323.29</Typography>
//               </Paper>
//             </Grid>
//           </Grid>
//         </Grid>

//         {/* Buttons */}
//         <Grid item xs={12} md={4}>
//           <Box container spacing={2} display={'flex'} gap={2}>
//             <Grid item>
//               <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}>
//                 Download Ledger
//               </Button>
//             </Grid>
//             <Grid item>
//               <Button
//                 variant="contained"
//                 sx={{ borderRadius: 2, textTransform: 'none', whiteSpace: 'nowrap' }}
//                 onClick={() => handleServiceSelect('Wallet Recharge')}
//               >
//                 Recharge Wallet
//               </Button>
//             </Grid>
//           </Box>
//         </Grid>
//       </Grid>
//       <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
//         <Tab label="Transactions" />
//         <Tab label="Recharges" />
//       </Tabs>
//       {/* Filters */}
//       <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
//         <TextField
//           placeholder="Search by AWB number"
//           size="small"
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon fontSize="small" />
//               </InputAdornment>
//             )
//           }}
//         />
//         <TextField label="Date Range" size="small" defaultValue="14 Aug 2025 to 21 Aug 2025" />
//         <FormControl size="small">
//           <Select displayEmpty defaultValue="">
//             <MenuItem value="">Transaction Type</MenuItem>
//             <MenuItem value="credit">Credit</MenuItem>
//             <MenuItem value="debit">Debit</MenuItem>
//           </Select>
//         </FormControl>
//         <FormControl size="small">
//           <Select displayEmpty defaultValue="">
//             <MenuItem value="">Account Name</MenuItem>
//             <MenuItem value="deliyudaan">DELIYUDAAN Franchise</MenuItem>
//           </Select>
//         </FormControl>
//       </Box>

//       {/* Transactions Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>TRANSACTION DETAILS</TableCell>
//               <TableCell>ACCOUNT DETAILS</TableCell>
//               <TableCell>ORDER ID</TableCell>
//               <TableCell>AWB / LRN</TableCell>
//               <TableCell>WEIGHT & ZONE</TableCell>
//               <TableCell>DESCRIPTION</TableCell>
//               <TableCell>CREDIT</TableCell>
//               <TableCell>DEBIT</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {transactions.map((t, index) => (
//               <TableRow key={index}>
//                 <TableCell>
//                   <Typography
//                     color="primary"
//                     sx={{ cursor: 'pointer', fontWeight: 'bold' }}
//                     onClick={() => handleTransactionClick(t.id, t.awb)} // ✅ navigate
//                   >
//                     {t.id}
//                   </Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {t.date}
//                   </Typography>
//                 </TableCell>
//                 <TableCell>{t.account}</TableCell>
//                 <TableCell>{t.orderId}</TableCell>
//                 <TableCell>
//                   <Typography color="primary">{t.awb}</Typography>
//                 </TableCell>
//                 <TableCell>{t.weightZone}</TableCell>
//                 <TableCell>{t.desc}</TableCell>
//                 <TableCell sx={{ color: 'green' }}>{t.credit}</TableCell>
//                 <TableCell sx={{ color: 'red' }}>{t.debit}</TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Pagination */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
//         <Typography variant="body2">Showing 1 - 25 of 96</Typography>
//         <Pagination count={4} shape="rounded" />
//       </Box>
//     </Box>
//   );
// };

// export default Transaction;


import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Paper,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Pagination,
  Grid,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  CircularProgress,
  Stack
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { useNavigate } from 'react-router-dom';
import WalletRecharge from './WalletRecharge';
import axios from 'axios'; // Import axios for API calls

const Transaction = ({ tab, setTab }) => {
  const navigate = useNavigate();
  
  // Pagination & Filter State
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [transactionType, setTransactionType] = useState('');
  const [accountName, setAccountName] = useState('');
  
  // Data State
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);
  
  // Popup state
  const [selectedService, setSelectedService] = useState(null);
  const [open, setOpen] = useState(false);

  // Calculate pagination values
  const totalPages = Math.ceil(total / rowsPerPage);
  const startIdx = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const endIdx = Math.min(page * rowsPerPage, total);

  // Fetch transactions from API
  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Prepare API parameters
      const params = {
        page,
        limit: rowsPerPage
      };
      
      // Add filters if provided
      if (search.trim()) {
        params.search = search.trim();
      }
      
      if (transactionType) {
        params.type = transactionType.toUpperCase(); // DEBIT/CREDIT
      }
      
      // Add account filter if needed (adjust based on your API)
      if (accountName) {
        params.account = accountName;
      }
      
      // Make API call
      const response = await axios.get('{{api}}/recharge/transactions', {
        params,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}` // Add auth if needed
        }
      });
      
      // Assuming API response structure:
      // {
      //   success: true,
      //   transactions: [...],
      //   pagination: {
      //     page: 1,
      //     limit: 10,
      //     total: 96,
      //     pages: 10
      //   }
      // }
      
      if (response.data.success) {
        setTransactions(response.data.transactions || []);
        setTotal(response.data.pagination?.total || 0);
      } else {
        setError('Failed to fetch transactions');
      }
      
    } catch (err) {
      console.error('Error fetching transactions:', err);
      setError(err.response?.data?.message || 'Failed to load transactions');
      // For demo, use dummy data if API fails
      if (process.env.NODE_ENV === 'development') {
        // Fallback to dummy data for testing
        setTransactions(getDummyTransactions());
        setTotal(96);
      }
    } finally {
      setLoading(false);
    }
  };

  // Dummy data for testing (remove in production)
  const getDummyTransactions = () => {
    return [
      {
        id: 'MTX17557129232143030',
        date: '20 Aug, 2025 11:32 pm',
        account: 'DELIYUDAAN Franchise',
        orderId: 'SG2736-0025',
        awb: '39173710003334',
        weightZone: '20 gm A',
        description: 'Shipment Delivered',
        credit: '+₹46.72',
        debit: '-',
        type: 'CREDIT'
      },
      {
        id: 'MTX17557078016909180',
        date: '20 Aug, 2025 10:06 pm',
        account: 'DELIYUDAAN Franchise',
        orderId: 'SG2736-0046',
        awb: '39173710003592',
        weightZone: '1000 gm A',
        description: 'Shipment Manifested',
        credit: '-',
        debit: '-₹46.72',
        type: 'DEBIT'
      }
    ];
  };

  // Fetch transactions when filters/pagination change
  useEffect(() => {
    fetchTransactions();
  }, [page, rowsPerPage, search, transactionType, accountName]);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
    // Reset filters when switching tabs
    resetFilters();
  };

  const resetFilters = () => {
    setPage(1);
    setSearch('');
    setTransactionType('');
    setAccountName('');
  };

  const handleTransactionClick = (transactionId, awb) => {
    navigate(`/b2b/finances/billing/transactions/${transactionId}/${awb}`);
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedService(null);
  };

  // Handle search with debounce (optional)
  const [searchTimeout, setSearchTimeout] = useState(null);
  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearch(value);
    
    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    // Set new timeout for debouncing (500ms delay)
    const timeout = setTimeout(() => {
      setPage(1); // Reset to first page when searching
    }, 500);
    
    setSearchTimeout(timeout);
  };

  const handleTransactionTypeChange = (event) => {
    setTransactionType(event.target.value);
    setPage(1); // Reset to first page
  };

  const handleAccountNameChange = (event) => {
    setAccountName(event.target.value);
    setPage(1); // Reset to first page
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(Number(event.target.value));
    setPage(1); // Reset to first page
  };

  // Format currency display
  const formatCurrency = (amount, type) => {
    if (!amount || amount === '-') return '-';
    return type === 'CREDIT' ? `+₹${amount}` : `-₹${Math.abs(amount)}`;
  };

  return (
    <Box p={3}>
      {/* Dialog Popup */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {selectedService}
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedService === 'Wallet Recharge' && <WalletRecharge />}
        </DialogContent>
      </Dialog>

      {/* Header */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Wallet
      </Typography>

      {/* Balance Cards */}
      <Grid container spacing={2} alignItems="center" justifyContent="space-between" mb={3}>
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Current Balance
                </Typography>
                <Typography variant="h6" color="green">
                  ₹ 50.30
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Total Credit
                </Typography>
                <Typography variant="h6">₹1,672.73</Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Total Debit
                </Typography>
                <Typography variant="h6">₹4,323.29</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Grid item xs={12} md={4}>
          <Box display="flex" gap={2}>
            <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}>
              Download Ledger
            </Button>
            <Button
              variant="contained"
              sx={{ borderRadius: 2, textTransform: 'none', whiteSpace: 'nowrap' }}
              onClick={() => handleServiceSelect('Wallet Recharge')}
            >
              Recharge Wallet
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Transactions" />
        <Tab label="Recharges" />
      </Tabs>

      {/* Filters */}
      <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
        <TextField
          placeholder="Search by AWB, Order ID or Transaction ID"
          size="small"
          value={search}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
          sx={{ width: 250 }}
        />
        
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <Select 
            value={transactionType}
            onChange={handleTransactionTypeChange}
            displayEmpty
          >
            <MenuItem value="">All Types</MenuItem>
            <MenuItem value="CREDIT">Credit</MenuItem>
            <MenuItem value="DEBIT">Debit</MenuItem>
          </Select>
        </FormControl>
        
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <Select 
            value={accountName}
            onChange={handleAccountNameChange}
            displayEmpty
          >
            <MenuItem value="">All Accounts</MenuItem>
            <MenuItem value="DELIYUDAAN">DELIYUDAAN Franchise</MenuItem>
            <MenuItem value="OTHER">Other Accounts</MenuItem>
          </Select>
        </FormControl>
        
        <Button 
          variant="outlined" 
          size="small" 
          onClick={resetFilters}
          sx={{ textTransform: 'none' }}
        >
          Clear Filters
        </Button>
      </Box>

      {/* Error Message */}
      {error && (
        <Box my={2} p={2} bgcolor="#ffebee" borderRadius={1}>
          <Typography color="error">{error}</Typography>
        </Box>
      )}

      {/* Loading State */}
      {loading ? (
        <Box display="flex" justifyContent="center" my={4}>
          <CircularProgress />
          <Typography ml={2}>Loading transactions...</Typography>
        </Box>
      ) : (
        <>
          {/* Transactions Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>TRANSACTION DETAILS</TableCell>
                  <TableCell>ACCOUNT DETAILS</TableCell>
                  <TableCell>ORDER ID</TableCell>
                  <TableCell>AWB / LRN</TableCell>
                  <TableCell>WEIGHT & ZONE</TableCell>
                  <TableCell>DESCRIPTION</TableCell>
                  <TableCell>CREDIT</TableCell>
                  <TableCell>DEBIT</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map((t, index) => (
                    <TableRow key={t.id || index} hover>
                      <TableCell>
                        <Typography
                          color="primary"
                          sx={{ cursor: 'pointer', fontWeight: 'bold' }}
                          onClick={() => handleTransactionClick(t.id, t.awb)}
                        >
                          {t.id || 'N/A'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {t.date || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell>{t.account || 'N/A'}</TableCell>
                      <TableCell>{t.orderId || 'N/A'}</TableCell>
                      <TableCell>
                        <Typography color="primary">{t.awb || 'N/A'}</Typography>
                      </TableCell>
                      <TableCell>{t.weightZone || 'N/A'}</TableCell>
                      <TableCell>{t.description || 'N/A'}</TableCell>
                      <TableCell sx={{ color: 'green', fontWeight: 'bold' }}>
                        {t.type === 'CREDIT' ? t.credit || '+₹0.00' : '-'}
                      </TableCell>
                      <TableCell sx={{ color: 'red', fontWeight: 'bold' }}>
                        {t.type === 'DEBIT' ? t.debit || '-₹0.00' : '-'}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      <Typography color="text.secondary">
                        No transactions found
                      </Typography>
                      {search && (
                        <Typography variant="body2" mt={1}>
                          Try adjusting your search filters
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2} flexWrap="wrap" gap={2}>
            {/* Showing count */}
            <Typography variant="body2">
              {total === 0 ? 'No transactions' : `Showing ${startIdx} - ${endIdx} of ${total}`}
            </Typography>

            {/* Items per page */}
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Show
              </Typography>
              <Select
                value={rowsPerPage}
                onChange={handleRowsPerPageChange}
                size="small"
                sx={{ minWidth: 80 }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </Select>
              <Typography variant="body2" color="text.secondary">
                per page
              </Typography>
            </Stack>

            {/* Pagination controls */}
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={handlePageChange}
              shape="rounded"
              color="primary"
              disabled={total === 0}
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default Transaction;