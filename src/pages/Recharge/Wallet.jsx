import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Grid,
  Paper,
  Tab,
  Tabs,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Stack,
  TextField,
  Typography,
  CircularProgress,
  Divider
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { submitRecharge, resetRecharge } from '../../api/wallet/rechargeSlice';

// 1.  CONFIGURATION: Backend URL
//const LOCAL_API_URL = import.meta.env.VITE_APP_BASE_API || 'http://localhost:8080/v1';
 //const ADMIN_API_URL = import.meta.env.VITE_ADMIN_API ;
 export const adminApi = axios.create({baseURL: import.meta.env.VITE_ADMIN_API,});



// 2.  HELPER: Get Token
const getLocalUserToken = () => {
  return localStorage.getItem('accessToken') || localStorage.getItem('token');
};

export default function WalletRecharge() {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.recharge);

  const [tab, setTab] = useState('manual');
  const [amount, setAmount] = useState(500);
  const quickSelectAmounts = [500, 1000, 2000, 5000];

  // Manual recharge states
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [transactionId, setTransactionId] = useState('');

  // ✅ New State for Bank Data
  const [bankDetails, setBankDetails] = useState(null);
  const [loadingBank, setLoadingBank] = useState(false);

  // Success effect
  useEffect(() => {
    if (success) {
      alert('Recharge submitted successfully!');
      dispatch(resetRecharge());
      setRechargeAmount('');
      setTransactionId('');
    }
  }, [success, dispatch]);

  //  Fetch Data on Tab Change
  useEffect(() => {
    if (tab === 'manual' && !bankDetails) {
      fetchBankDetails();
    }
  }, [tab]);

  //  Function to Call Your Backend
  const fetchBankDetails = async () => {
    setLoadingBank(true);
    try {
      const userToken = getLocalUserToken();
      if (!userToken) return;

      const response = await  adminApi.get(`/setting/bank-details`, {
        headers: { Authorization: `Bearer ${userToken}` }
      });

      if (response.data.success) {
        setBankDetails(response.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch details', err);
    } finally {
      setLoadingBank(false);
    }
  };

  // Handle manual recharge form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!rechargeAmount || !transactionId) {
      alert('Please fill in all fields!');
      return;
    }

    const user = localStorage.getItem('user');
    if (!user) {
      alert('User ID missing! Please log in again.');
      return;
    }

    const formData = {
      rechargeMethod: 'manual',
      amount: Number(rechargeAmount),
      transactionId,
      userId: JSON.parse(user)._id
    };

    dispatch(submitRecharge(formData));
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, px: 2 }}>
      <Paper sx={{ p: 3, width: '100%', maxWidth: 600 }}>
        {/* Title */}
        <Typography variant="h5" sx={{ textAlign: 'center', fontWeight: 'bold', mb: 1 }}>
          Recharge Wallet
        </Typography>
        <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 3 }}>
          Choose a method and recharge your wallet
        </Typography>

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          variant="fullWidth"
          sx={{
            mb: 3,
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 'bold',
              borderRadius: '6px',
              border: '1px solid #ccc',
              mx: 0.5,
              minHeight: '40px'
            },
            '& .Mui-selected': {
              backgroundColor: '#0B132B',
              color: '#fff !important'
            }
          }}
        >
          <Tab label="Manual" value="manual" />
          <Tab label="Online" value="online" />
        </Tabs>

        {/* Online Recharge */}
        {tab === 'online' && (
          <Box>
            <Typography fontWeight="bold" mb={1}>
              Online Wallet Recharge
            </Typography>

            <TextField
              fullWidth
              size="small"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
              }}
              sx={{ mb: 2 }}
            />

            {/* Quick Select */}
            <Typography variant="body2" sx={{ mb: 1 }}>
              Quick Select
            </Typography>
            <Grid container spacing={1} sx={{ mb: 2 }}>
              {quickSelectAmounts.map((amt) => (
                <Grid item xs={6} sm={3} key={amt}>
                  <Button
                    fullWidth
                    variant={amount === amt ? 'contained' : 'outlined'}
                    onClick={() => setAmount(amt)}
                    sx={{
                      backgroundColor: amount === amt ? '#0B132B' : 'transparent',
                      color: amount === amt ? '#fff' : 'inherit',
                      textTransform: 'none',
                      borderRadius: '6px',
                      fontWeight: 'bold',
                      '&:hover': {
                        backgroundColor: amount === amt ? '#0B132B' : 'rgba(0,0,0,0.04)'
                      }
                    }}
                  >
                    ₹{amt}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <Button
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: '#0B132B',
                textTransform: 'none',
                fontWeight: 'bold',
                borderRadius: '6px',
                py: 1,
                fontSize: '1rem',
                '&:hover': {
                  backgroundColor: '#1C2541'
                }
              }}
            >
              Pay ₹{amount}
            </Button>
          </Box>
        )}

        {/* Manual Recharge */}
        {tab === 'manual' && (
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 2,
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Manual Wallet Recharge
            </Typography>

            {loadingBank ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  {/* Recharge Amount Input */}
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel id="recharge-amount-label">Recharge Amount</InputLabel>
                      <Select
                        labelId="recharge-amount-label"
                        id="recharge-amount-select"
                        value={rechargeAmount}
                        label="Recharge Amount"
                        onChange={(e) => setRechargeAmount(e.target.value)}
                        sx={{ borderRadius: 2 }}
                      >
                        <MenuItem value={100}>₹100</MenuItem>
                        <MenuItem value={500}>₹500</MenuItem>
                        <MenuItem value={1000}>₹1,000</MenuItem>
                        <MenuItem value={2500}>₹2,500</MenuItem>
                        <MenuItem value={5000}>₹5,000</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Transaction ID Input */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Transaction ID"
                      variant="outlined"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      sx={{ borderRadius: 2 }}
                      placeholder="Enter transaction ID"
                      inputProps={{ maxLength: 25 }}
                    />
                  </Grid>
                </Grid>

                {/* QR Code Section - UPDATED VIEW PART */}
                <Box sx={{ mt: 4, textAlign: 'left' }}>
                  <Typography variant="body1" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Scan QR to Pay
                  </Typography>
                  <Box
                    sx={{
                      border: '1px dashed #bdbdbd',
                      borderRadius: 2,
                      p: 2,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: '#fafafa',
                      mb: 2
                    }}
                  >
                    {/* Dynamic Image */}
                    <img
                      src={bankDetails?.barCode || "https://placehold.co/200x200/png?text=Loading..."}
                      alt="QR Code"
                      style={{
                        width: '200px',
                        height: '200px',
                        borderRadius: '8px',
                        objectFit: 'contain'
                      }}
                    />
                  </Box>

                  {/* Added View Part: Bank Details Text */}
                  {bankDetails && (
                    <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 2, border: '1px solid #eee' }}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}><Typography variant="subtitle2" fontWeight="bold" gutterBottom>Bank Transfer Details:</Typography></Grid>

                        <Grid item xs={4}><Typography variant="body2" color="text.secondary">Bank:</Typography></Grid>
                        <Grid item xs={8}><Typography variant="body2" fontWeight="bold">{bankDetails.bankName}</Typography></Grid>

                        <Grid item xs={4}><Typography variant="body2" color="text.secondary">Account:</Typography></Grid>
                        <Grid item xs={8}><Typography variant="body2" fontWeight="bold">{bankDetails.accountNumber}</Typography></Grid>

                        <Grid item xs={4}><Typography variant="body2" color="text.secondary">IFSC:</Typography></Grid>
                        <Grid item xs={8}><Typography variant="body2" fontWeight="bold">{bankDetails.IFSC}</Typography></Grid>

                        <Grid item xs={4}><Typography variant="body2" color="text.secondary">UPI ID:</Typography></Grid>
                        <Grid item xs={8}><Typography variant="body2" fontWeight="bold">{bankDetails.upi_id}</Typography></Grid>
                      </Grid>
                    </Box>
                  )}
                </Box>

                {/* Submit Button */}
                <Stack direction="row" justifyContent="flex-end" sx={{ mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                      backgroundColor: '#1a237e',
                      '&:hover': { backgroundColor: '#0d1b4c' },
                      borderRadius: 2,
                      fontWeight: 'bold',
                      py: 1.5,
                      px: 3
                    }}
                  >
                    {loading ? 'Submitting...' : 'Submit Recharge'}
                  </Button>
                </Stack>
              </Box>
            )}

            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
          </Paper>
        )}
      </Paper>
    </Box>
  );
}