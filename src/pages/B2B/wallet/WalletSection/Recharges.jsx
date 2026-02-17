import React, { useState } from 'react';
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
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { useNavigate } from 'react-router-dom';
import WalletRecharge from './WalletRecharge';

const Recharges = ({ tab, setTab }) => {
  const navigate = useNavigate();

  // DUMMY DATA STATE:
  const loading = false;
  const error = null;
  const data = []; // Fill this as you wish for local table testing

  // Dialog state
  const [selectedService, setSelectedService] = useState(null);
  const [open, setOpen] = useState(false);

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

      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Learn More
          </Typography>
        </Box>
      </Box>

      {/* Balance + Buttons */}
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Paper
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            borderRadius: 2,
            width: 250
          }}
        >
          <AccountBalanceWalletOutlinedIcon color="action" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Current Balance
            </Typography>
            <Typography variant="h6" color="green" fontWeight="bold">
              ₹ 50.30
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
        <FormControl size="small" sx={{ minWidth: 100 }}>
          <Select displayEmpty defaultValue="">
            <MenuItem value="">AWB</MenuItem>
            <MenuItem value="awb1">AWB 1</MenuItem>
          </Select>
        </FormControl>

        <TextField
          placeholder="Search by Transaction ID"
          size="small"
          sx={{ flex: 1, minWidth: 200 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
        />

        <TextField size="small" sx={{ minWidth: 260 }} value="Date Range : 14 Aug 2025 to 21 Aug 2025" />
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
              <TableCell>METHOD</TableCell>
              <TableCell>DATE</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={25} />
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: 'red' }}>
                  {error}
                </TableCell>
              </TableRow>
            ) : data.length > 0 ? (
              data.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <Typography color="primary" fontWeight="bold">
                      {item.transactionId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {item.userId?.first_name} {item.userId?.last_name}
                  </TableCell>
                  <TableCell>{item.userId?.email}</TableCell>
                  <TableCell sx={{ color: 'green' }}>₹{item.amount.toLocaleString()}</TableCell>
                  <TableCell>{item.rechargeMethod}</TableCell>
                  <TableCell>{new Date(item.createdAt).toLocaleString()}</TableCell>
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

      {/* Pagination */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
        <Typography variant="body2">Showing {data.length} recharge records</Typography>
        <Pagination count={1} shape="rounded" />
      </Box>
    </Box>
  );
};

export default Recharges;
