// src/components/Wallet/Recharges.jsx
import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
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
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  CircularProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRechargeList } from '../../../api/wallet/rechargeListSlice';
import WalletRecharge from '../../Recharge/Wallet';
import { fetchWalletBalance } from '../../../api/wallet/walletBalanceSlice';
import CalendarDate from '../../../components/Calendar/CalendarDate'; // adjust path if needed
import { startOfDay, endOfDay, format } from 'date-fns';

const PURPLE = '#9e19d2ff';

function formatDateOnly(d) {
  try {
    return format(d, 'yyyy-MM-dd');
  } catch {
    return '';
  }
}

const Recharges = ({ tab, setTab }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { balance = 0, loading: balanceLoading } = useSelector((state) => state.walletBalance || {});
  const rawRechargeState = useSelector((state) => state.rechargeList || {});

  // derive listError from normalized state (fix for previous bug)
  const listError = rawRechargeState?.error || rawRechargeState?.message || null;

  // local state
  const [selectedService, setSelectedService] = useState(null);
  const [open, setOpen] = useState(false);

  // calendar
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [dateRange, setDateRange] = useState([null, null]); // [start, end]

  // server-side params (we'll default to what's in server pagination when available)
  const serverPaginationFromStore =
    rawRechargeState?.data?.pagination ??
    rawRechargeState?.pagination ??
    (rawRechargeState?.data && rawRechargeState?.data.pagination) ??
    {};
  const [page, setPage] = useState(serverPaginationFromStore?.page ?? 1);
  const [limit, setLimit] = useState(serverPaginationFromStore?.limit ?? 10);

  // search (client-side only)
  const [search, setSearch] = useState('');
  const searchDebounceRef = useRef(null);

  // normalize serverRecharges robustly from possible shapes:
  // - state.rechargeList.data -> could already be an array (older reducer)
  // - state.rechargeList.data.recharges -> payload shape
  // - state.rechargeList.data?.data?.recharges -> sometimes nested
  // - state.rechargeList?.recharges -> other shape
  const serverRecharges = useMemo(() => {
    const s = rawRechargeState;
    if (!s) return [];
    if (Array.isArray(s.data)) return s.data;
    if (s.data && Array.isArray(s.data.recharges)) return s.data.recharges;
    if (s.data && s.data.data && Array.isArray(s.data.data.recharges)) return s.data.data.recharges;
    if (Array.isArray(s.recharges)) return s.recharges;
    if (s?.payload && s.payload.data && Array.isArray(s.payload.data.recharges)) return s.payload.data.recharges;
    if (s.data && typeof s.data === 'object') {
      const possible = Object.values(s.data).find((v) => Array.isArray(v));
      if (Array.isArray(possible)) return possible;
    }
    return [];
  }, [rawRechargeState]);

  // derive server pagination after normalization (robust)
  const serverPagination = useMemo(() => {
    const s = rawRechargeState;
    return (
      s?.data?.pagination ??
      s?.pagination ??
      s?.data?.data?.pagination ??
      s?.payload?.data?.pagination ?? { total: serverRecharges.length, page: page, limit: limit }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawRechargeState, serverRecharges]);

  const serverTotal = serverPagination?.total ?? serverRecharges.length;

  // Helper: build from/to ISO strings
  const rangeToIso = (range) => {
    const [s, e] = range || [null, null];
    if (!s || !e) return { from: '', to: '', fromDate: '', toDate: '' };
    return {
      from: startOfDay(s).toISOString(),
      to: endOfDay(e).toISOString(),
      fromDate: formatDateOnly(s),
      toDate: formatDateOnly(e)
    };
  };

  // Central fetch function (server call). NOTE: we deliberately do NOT send `search` to backend.
  const fetchList = useCallback(
    async (opts = {}) => {
      const p = opts.page ?? page;
      const l = opts.limit ?? limit;
      const dr = opts.dateRange ?? dateRange;
      const { from, to, fromDate, toDate } = rangeToIso(dr);

      const params = {
        page: p,
        limit: l,
        // DO NOT include search here — searching is client-side only
        from: from || undefined,
        to: to || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined
      };

      console.log('[Recharges] fetchList → params (NO search):', params);

      try {
        await dispatch(fetchRechargeList(params));
      } catch (err) {
        console.error('[Recharges] fetchList error:', err);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch]
  );

  // Initial load on mount (fetch balance + first page)
  useEffect(() => {
    dispatch(fetchWalletBalance());
    fetchList({ page, limit, dateRange });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  // Keep page/limit in sync with server when not searching
  useEffect(() => {
    if (!search) {
      if (serverPagination?.page && serverPagination.page !== page) setPage(serverPagination.page);
      if (serverPagination?.limit && serverPagination.limit !== limit) setLimit(serverPagination.limit);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverPagination, search]);

  // Handler: page change — when searching we do client-side pagination (no server call)
  const handlePageChange = (_, newPage) => {
    setPage(newPage);
    if (!search) {
      fetchList({ page: newPage, limit, dateRange });
    }
  };

  // Handler: limit change — when searching we paginate locally
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
    if (!search) {
      fetchList({ page: 1, limit: newLimit, dateRange });
    }
  };

  // Debounced search: do NOT call server; only set page to 1 and let memo update filtered results
  useEffect(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);

    searchDebounceRef.current = setTimeout(() => {
      setPage(1); // reset to first page for new client-side search
      searchDebounceRef.current = null;
    }, 300);

    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = null;
      }
    };
  }, [search]);

  // When dateRange changes, immediately fetch server-side (we still do server filtering by date)
  useEffect(() => {
    setPage(1);
    fetchList({ page: 1, limit, dateRange });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateRange]);

  // Search handlers — Enter no longer triggers backend call (client-side only)
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      // cancel debounce and jump to page 1 (all client-side)
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = null;
      }
      setPage(1);
    }
  };

  const handleClearSearch = () => {
    setSearch('');
    setPage(1);
    // when clearing search, ensure we align with server page/limit (refetch if necessary)
    fetchList({ page: 1, limit, dateRange });
  };

  // Filtering logic (client-side). Matches transactionId, user's first/last, or email (case-insensitive)
  const filteredRecharges = useMemo(() => {
    if (!search || search.trim() === '') return serverRecharges;
    const q = search.trim().toLowerCase();
    return serverRecharges.filter((r) => {
      const tx = String(r.transactionId ?? r._id ?? '').toLowerCase();
      const email = String(r.userId?.email ?? '').toLowerCase();
      const first = String(r.userId?.first_name ?? '').toLowerCase();
      const last = String(r.userId?.last_name ?? '').toLowerCase();
      return tx.includes(q) || email.includes(q) || first.includes(q) || last.includes(q);
    });
  }, [search, serverRecharges]);

  // Determine which dataset to render and pagination math
  const isSearching = Boolean(search && search.trim() !== '');
  const dataToUse = isSearching ? filteredRecharges : serverRecharges;

  const totalRecords = isSearching ? dataToUse.length : serverTotal;
  const currentPage = page;
  const currentLimit = limit;
  const pageCount = Math.max(1, Math.ceil(totalRecords / (currentLimit || 10)));

  // Slice for current page (works for both client-side and server-side when server returns page-sized results)
  const startIndex = (currentPage - 1) * currentLimit;
  const endIndex = currentPage * currentLimit;
  const displayRows = isSearching ? dataToUse.slice(startIndex, endIndex) : dataToUse;

  // Debug helper: show what's in serverRecharges if empty
  useEffect(() => {
    if (!serverRecharges || serverRecharges.length === 0) {
      console.debug('[Recharges] serverRecharges is empty. rawRechargeState:', rawRechargeState);
    }
  }, [serverRecharges, rawRechargeState]);

  // Dialog handlers
  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedService(null);
  };

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  const handleOpenCalendar = () => setCalendarOpen(true);
  const handleCloseCalendar = () => setCalendarOpen(false);
  const handleDateRangeChange = (range) => setDateRange(range);

  const formatCurrency = (value) => `₹ ${Number(value || 0).toLocaleString('en-IN')}`;

  return (
    <Box p={3}>
      {/* Dialog Popup */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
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
      />

      {/* Header */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Wallet
      </Typography>

      {/* Balance + Buttons */}
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Paper
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            borderRadius: 2,
            width: 300
          }}
        >
          <AccountBalanceWalletOutlinedIcon color="action" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Current Balance
            </Typography>
            <Typography variant="h6" color="green" fontWeight="bold">
              {balanceLoading ? <CircularProgress size={18} /> : formatCurrency(balance)}
            </Typography>
          </Box>
        </Paper>

        <Box display="flex" gap={2}>
          <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} sx={{ borderRadius: 2 }}>
            Download Ledger
          </Button>
          <Button
            variant="contained"
            sx={{ borderRadius: 2, textTransform: 'none' }}
            onClick={() => handleServiceSelect('Wallet Recharge')}
          >
            Recharge Wallet
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Transactions" />
        <Tab label="Recharges" />
      </Tabs>

      {/* Filters */}
      <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
        <TextField
          placeholder="Search by Transaction ID / Email"
          size="small"
          sx={{ flex: 1, minWidth: 200 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small" onClick={handleClearSearch} aria-label="clear search">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        <TextField
          size="small"
          sx={{ minWidth: 260 }}
          value={dateRange[0] && dateRange[1] ? `${format(dateRange[0], 'd LLL yyyy')} to ${format(dateRange[1], 'd LLL yyyy')}` : ''}
          placeholder="Date Range"
          onClick={handleOpenCalendar}
          InputProps={{
            readOnly: true
          }}
        />
      </Box>

      {/* Recharge Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>TRANSACTION ID</TableCell>
              <TableCell>USER</TableCell>
              <TableCell>EMAIL</TableCell>
              <TableCell>AMOUNT</TableCell>
              <TableCell>STATUS</TableCell>
              <TableCell>METHOD</TableCell>
              <TableCell>DATE</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rawRechargeState?.loading || rawRechargeState?.isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={25} />
                </TableCell>
              </TableRow>
            ) : listError ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: 'red' }}>
                  {listError}
                </TableCell>
              </TableRow>
            ) : displayRows && displayRows.length > 0 ? (
              displayRows.map((item) => (
                <TableRow key={item._id || item.transactionId || JSON.stringify(item)}>
                  <TableCell>
                    <Typography
                      color="primary"
                      fontWeight="bold"
                      sx={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/finances/billing/transactions/${item.transactionId || item._id}`)}
                    >
                      {item.transactionId || item._id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {item.user?.first_name} {item.user?.last_name || '-'}
                  </TableCell>
                  <TableCell>{item.user?.email || '-'}</TableCell>
                  <TableCell sx={{ color: 'green' }}>₹{Number(item.amount) ? Number(item.amount).toLocaleString() : '-'}</TableCell>
                  <TableCell>{item.status || '-'}</TableCell>
                  <TableCell>{item.rechargeMethod || '-'}</TableCell>
                  <TableCell>{item.createdAt ? new Date(item.createdAt).toLocaleString() : '-'}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No recharges found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination footer (styled) */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          borderRadius: 3,
          background: '#ffffff',
          boxShadow: '0px 2px 8px rgba(0,0,0,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        {/* Left: Summary */}
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
          Showing <strong>{isNaN(displayRows.length) ? 0 : displayRows.length}</strong> of <strong>{totalRecords}</strong>
        </Typography>

        {/* Right: Limit + Pagination */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              px: 1.5,
              py: 0.75,
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              background: '#fafafa',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              ':hover': { background: '#f0f0f0' }
            }}
          >
            <FormControl size="small">
              <Select
                value={limit}
                onChange={(e) => handleLimitChange(Number(e.target.value))}
                sx={{
                  minWidth: 120,
                  borderRadius: 2,
                  fontSize: '14px',
                  color: PURPLE,
                  '& .MuiSelect-icon': {
                    color: PURPLE
                  }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      borderRadius: 2,
                      mt: 1,
                      '& .MuiMenuItem-root.Mui-selected': {
                        backgroundColor: 'rgba(158, 25, 210, 0.15) !important',
                        color: PURPLE
                      }
                    }
                  }
                }}
              >
                {[10, 20, 50, 100].map((l) => (
                  <MenuItem key={l} value={l}>
                    {l} / page
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={handlePageChange}
            shape="rounded"
            sx={{
              '& .MuiPaginationItem-root': {
                borderRadius: '10px',
                fontSize: '14px',
                px: 1.5,
                minWidth: '36px',
                transition: 'all 0.2s ease',
                color: '#444'
              },
              '& .MuiPaginationItem-root:hover': {
                backgroundColor: 'rgba(158, 25, 210, 0.15)' // purple hover
              },
              '& .Mui-selected': {
                backgroundColor: `${PURPLE} !important`, // purple
                color: '#fff !important',
                boxShadow: '0px 2px 6px rgba(158,25,210,0.4)'
              },
              '& .Mui-selected:hover': {
                backgroundColor: '#8c10bb !important' // slightly darker hover
              }
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Recharges;
