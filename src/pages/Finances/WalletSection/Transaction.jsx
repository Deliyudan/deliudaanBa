
import React, { useEffect, useState, useRef, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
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
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import WalletRecharge from '../../Recharge/Wallet';
import CalendarDate from '../../../components/Calendar/CalendarDate';
import { fetchWalletSummary } from '../../../api/wallet/walletSummarySlice';
import { fetchWalletTransactions } from '../../../api/wallet/walletTransactionsSlice';
import { format, parseISO, startOfDay, endOfDay } from 'date-fns';

const Transaction = ({ tab, setTab }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // --- Redux: wallet summary
  const {
    currentBalance = 0,
    totalCredit = 0,
    totalDebit = 0,
    loading: summaryLoading,
    error: summaryError
  } = useSelector((state) => state.walletSummary || {});

  // --- Redux: wallet transactions with pagination data
  const {
    items: transactions = [],
    loading: txLoading,
    error: txError,
    totalItems = 0,
    page: currentPage = 1,
    totalPages = 1,
    limit: pageLimit = 10
  } = useSelector((state) => state.walletTransactions || {});

  // --- Local UI state
  const [selectedService, setSelectedService] = useState(null);
  const [openRechargeDialog, setOpenRechargeDialog] = useState(false);

  // calendar
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [dateRange, setDateRange] = useState([null, null]);

  // pagination state - limit as string to support 'all'
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState('10');

  // search and filters
  const searchRef = useRef(null);
  const [search, setSearch] = useState('');
  const [txnTypeFilter, setTxnTypeFilter] = useState('');

  // --- Effects
  useEffect(() => {
    dispatch(fetchWalletSummary());
  }, [dispatch]);

  // Fetch transactions with current filters and pagination
  useEffect(() => {
    console.log('Fetching with params:', { page, limit, search, txnTypeFilter, dateRange });

    const filters = {
      page: limit === 'all' ? 1 : page,
      limit: limit === 'all' ? 10000 : parseInt(limit, 10),
      ...(search && { search }),
      ...(txnTypeFilter && { type: txnTypeFilter.toUpperCase() }),
      ...(dateRange[0] && dateRange[1] && {
        startDate: format(startOfDay(dateRange[0]), 'yyyy-MM-dd'),
        endDate: format(endOfDay(dateRange[1]), 'yyyy-MM-dd')
      })
    };

    dispatch(fetchWalletTransactions(filters));
  }, [dispatch, page, limit, search, txnTypeFilter, dateRange]);

  // debounce search
  useEffect(() => {
    if (searchRef.current) clearTimeout(searchRef.current);
    searchRef.current = setTimeout(() => {
      if (page !== 1) {
        setPage(1);
      } else {
        // Refetch if already on page 1
        const filters = {
          page: 1,
          limit: limit === 'all' ? 10000 : parseInt(limit, 10),
          ...(search && { search }),
          ...(txnTypeFilter && { type: txnTypeFilter.toUpperCase() }),
          ...(dateRange[0] && dateRange[1] && {
            startDate: format(startOfDay(dateRange[0]), 'yyyy-MM-dd'),
            endDate: format(endOfDay(dateRange[1]), 'yyyy-MM-dd')
          })
        };
        dispatch(fetchWalletTransactions(filters));
      }
    }, 400);

    return () => clearTimeout(searchRef.current);
  }, [search, dispatch, limit, txnTypeFilter, dateRange, page]);

  // --- Handlers
  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setOpenRechargeDialog(true);
  };

  const handleClose = () => {
    setOpenRechargeDialog(false);
    setSelectedService(null);
  };

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  const handleOpenCalendar = () => setCalendarOpen(true);
  const handleCloseCalendar = () => setCalendarOpen(false);

  const handleDateRangeChange = (range) => {
    setDateRange(range);
    if (page !== 1) setPage(1);
  };

  const handleClearDateRange = () => {
    setDateRange([null, null]);
    if (page !== 1) setPage(1);
  };

  const handleTransactionClick = (transactionId, awb) => {
    navigate(`/finances/billing/transactions/${transactionId}/${awb}`);
  };

  const handleTxnTypeChange = (e) => {
    const value = e.target.value;
    setTxnTypeFilter(value);
    if (page !== 1) setPage(1);
  };

  // Handle page change
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Handle limit change - Updated for 'all' option
  const handleLimitChange = (event) => {
    const newLimit = event.target.value;
    console.log('Changing limit from', limit, 'to', newLimit);

    setLimit(newLimit);

    // If switching to 'all', set page to 1
    if (newLimit === 'all' && page !== 1) {
      setPage(1);
    } else if (newLimit !== 'all' && page !== 1) {
      setPage(1);
    }

    // Force immediate refetch with new limit
    const filters = {
      page: newLimit === 'all' ? 1 : 1,
      limit: newLimit === 'all' ? 10000 : parseInt(newLimit, 10),
      ...(search && { search }),
      ...(txnTypeFilter && { type: txnTypeFilter.toUpperCase() }),
      ...(dateRange[0] && dateRange[1] && {
        startDate: format(startOfDay(dateRange[0]), 'yyyy-MM-dd'),
        endDate: format(endOfDay(dateRange[1]), 'yyyy-MM-dd')
      })
    };

    dispatch(fetchWalletTransactions(filters));
  };

  // --- Helpers
  const formatCurrency = (value) => `₹ ${Number(value || 0).toLocaleString('en-IN')}`;

  const formatDateTime = (isoDate) => {
    if (!isoDate) return '-';
    try {
      return format(parseISO(isoDate), 'd MMM, yyyy hh:mm a');
    } catch {
      return isoDate;
    }
  };

  const formattedRange = () => {
    const [s, e] = dateRange;
    if (s && e) return `${format(s, 'd LLL yyyy')} to ${format(e, 'd LLL yyyy')}`;
    return '';
  };

  // Calculate showing range - Updated for 'all' option
  const calculateShowingRange = () => {
    if (totalItems === 0) return { start: 0, end: 0 };

    if (limit === 'all') {
      return { start: 1, end: totalItems };
    }

    const numericLimit = parseInt(limit, 10);
    const start = (page - 1) * numericLimit + 1;
    const end = Math.min(page * numericLimit, totalItems);

    return { start, end };
  };

  const { start, end } = calculateShowingRange();

  // Hide pagination when showing all
  const shouldShowPagination = limit !== 'all';

  // Debug log to check what data we have
  useEffect(() => {
    console.log('Transactions data:', {
      count: transactions.length,
      limit,
      totalItems,
      page,
      totalPages
    });
  }, [transactions, limit, totalItems, page, totalPages]);

  return (
    <Box p={3}>
      {/* Recharge Dialog */}
      <Dialog open={openRechargeDialog} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {selectedService}
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>{selectedService === 'Wallet Recharge' && <WalletRecharge />}</DialogContent>
      </Dialog>

      {/* Calendar Date Picker */}
      <CalendarDate
        open={calendarOpen}
        onClose={handleCloseCalendar}
        value={dateRange}
        onChange={handleDateRangeChange}
        title="Select Date Range"
        onClear={handleClearDateRange}
      />

      {/* Header */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Wallet
      </Typography>

      <Grid container spacing={2} alignItems="center" justifyContent="space-between" mb={3}>
        {/* Balance Cards */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Current Balance
                </Typography>
                <Box mt={0.5} display="flex" alignItems="center" gap={1}>
                  <AccountBalanceWalletOutlinedIcon fontSize="small" color="action" />
                  {summaryLoading ? (
                    <CircularProgress size={18} />
                  ) : summaryError ? (
                    <Typography variant="h6" color="error">
                      —
                    </Typography>
                  ) : (
                    <Typography variant="h6" color="green">
                      {formatCurrency(currentBalance)}
                    </Typography>
                  )}
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Total Credit
                </Typography>
                {summaryLoading ? (
                  <CircularProgress size={18} />
                ) : summaryError ? (
                  <Typography variant="h6">—</Typography>
                ) : (
                  <Typography variant="h6">{formatCurrency(totalCredit)}</Typography>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Total Debit
                </Typography>
                {summaryLoading ? (
                  <CircularProgress size={18} />
                ) : summaryError ? (
                  <Typography variant="h6">—</Typography>
                ) : (
                  <Typography variant="h6">{formatCurrency(totalDebit)}</Typography>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Grid item xs={12} md={4}>
          <Box container spacing={2} display={'flex'} gap={2}>
            <Grid item>
              <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}>
                Download Ledger
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                sx={{ borderRadius: 2, textTransform: 'none', whiteSpace: 'nowrap' }}
                onClick={() => handleServiceSelect('Wallet Recharge')}
              >
                Recharge Wallet
              </Button>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Transactions" />
        <Tab label="Recharges" />
      </Tabs>

      {/* Filters */}
      <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
        <TextField
          placeholder="Search by AWB / Order / Description"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
        />
        <TextField
          label="Date Range"
          size="small"
          value={formattedRange()}
          onClick={handleOpenCalendar}
          InputProps={{ readOnly: true }}
        />
        <FormControl size="small">
          <Select displayEmpty value={txnTypeFilter} onChange={handleTxnTypeChange}>
            <MenuItem value="">Transaction Type</MenuItem>
            <MenuItem value="credit">Credit</MenuItem>
            <MenuItem value="debit">Debit</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Transactions Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>TRANSACTION DETAILS</TableCell>
              {/* <TableCell>AMOUNT</TableCell> */}
              <TableCell>REMAINING BALANCE</TableCell>
              {/* <TableCell>ORDER ID</TableCell>
              <TableCell>WEIGHT &amp; ZONE</TableCell> */}
              <TableCell>DESCRIPTION</TableCell>
              <TableCell>CREDIT</TableCell>
              <TableCell>DEBIT</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {txLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Box display="flex" justifyContent="center" alignItems="center" gap={1} py={2}>
                    <CircularProgress size={20} />
                    <Typography variant="body2">Loading transactions...</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : txError ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Typography color="error">Failed to load transactions: {txError}</Typography>
                </TableCell>
              </TableRow>
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Typography variant="body2">No transactions found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((t) => {
                const isCredit = t.type === 'CREDIT';
                const isDebit = t.type === 'DEBIT';

                const creditStr = isCredit ? `+₹${Number(t.amount || 0).toFixed(2)}` : '-';
                const debitStr = isDebit ? `-₹${Number(t.amount || 0).toFixed(2)}` : '-';

                return (
                  <TableRow key={t._id}>
                    <TableCell>
                      <Typography
                        color="primary"
                        sx={{ cursor: 'pointer', fontWeight: 'bold' }}
                        onClick={() => handleTransactionClick(t._id, t.awb)}
                      >
                        {t._id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDateTime(t.createdAt)}
                      </Typography>
                    </TableCell>
                    {/* <TableCell>
                      <Typography color="primary">{t.amount || '-'}</Typography>
                    </TableCell> */}
                    <TableCell>
                      <Typography color="primary">{t.runningBalance || '-'}</Typography>
                    </TableCell>
                    {/* <TableCell>{t.orderId || '-'}</TableCell> */}
                    {/* <TableCell>
                      {t.weight || '-'} {t.zone || ''}
                    </TableCell> */}
                    <TableCell>{t.description || '-'}</TableCell>
                    <TableCell sx={{ color: isCredit ? 'green' : 'inherit' }}>{creditStr}</TableCell>
                    <TableCell sx={{ color: isDebit ? 'red' : 'inherit' }}>{debitStr}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination - Updated with 'all' option */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 2,
          gap: 1
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" color="text.secondary">
            Showing {totalItems === 0 ? 0 : start} - {end} of {totalItems}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            |
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Show
          </Typography>
          <select
            value={limit}
            onChange={handleLimitChange}
            disabled={txLoading}
            style={{
              border: '1px solid #ccc',
              borderRadius: '4px',
              padding: '4px 8px',
              backgroundColor: txLoading ? '#f5f5f5' : 'white',
              minWidth: '80px'
            }}
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="all">All</option>
          </select>
          <Typography variant="body2" color="text.secondary">
            per page
          </Typography>
        </Stack>

        {shouldShowPagination && (
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="body2">Page</Typography>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              disabled={txLoading}
            />
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default Transaction;