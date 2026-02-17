import React, { useState, useEffect, useMemo } from 'react';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';
import { fetchPlans } from '../../api/plans/plansSlice';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Paper,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as ReTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from 'recharts';
import DashboardIcon from '@mui/icons-material/Dashboard';
import {
  Notifications as NotificationsIcon,
  AttachMoney as AttachMoneyIcon,
  LocalShipping as LocalShippingIcon,
  Receipt as ReceiptIcon,
  Add as AddIcon,
  DirectionsCar as DirectionsCarIcon,
  PhoneAndroid as PhoneAndroidIcon
} from '@mui/icons-material';
import DialogActions from '@mui/material/DialogActions';
import CalculateIcon from '@mui/icons-material/Calculate';
import { useNavigate } from 'react-router-dom';
import WalletRecharge from '../Recharge/Wallet';
import Pricing from '../myProfile/shipingPlans/ShipingPricing';
// import RateCalculator from "../Settings/RateCalculatorNoUse";

// Theme with brand colors and a reusable gradient token
const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { light: '#BD85F8', main: '#9C43DD', dark: '#7426A6', contrastText: '#ffffff' },
    secondary: { light: '#FFD237', main: '#F0C21A', dark: '#B7890D', contrastText: '#0A0A0A' },
    background: { default: '#f5f2f8ff', paper: '#ffffffff' }
  },
  gradient: {
    primary: 'linear-gradient(45deg, var(--mui-palette-primary-main) 0%, var(--mui-palette-secondary-main) 100%)'
  },
  typography: {
    fontFamily: 'Inter, sans-serif'
  },
  comtponents: {
    MuiButon: {
      styleOverrides: {
        containedPrimary: {
          color: '#fff',
          backgroundImage: 'linear-gradient(45deg, var(--mui-palette-primary-main) 0%, var(--mui-palette-secondary-main) 100%)',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundImage: 'linear-gradient(60deg, var(--mui-palette-primary-dark) 0%, var(--mui-palette-secondary-dark) 100%)'
          }
        },
        containedSecondary: {
          color: '#0A0A0A',
          backgroundImage: 'linear-gradient(45deg, var(--mui-palette-primary-main) 0%, var(--mui-palette-secondary-main) 100%)',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundImage: 'linear-gradient(60deg, var(--mui-palette-primary-dark) 0%, var(--mui-palette-secondary-dark) 100%)'
          }
        },
        shadow: {
          backgroundImage: 'linear-gradient(45deg, var(--mui-palette-primary-main) 0%, var(--mui-palette-secondary-main) 100%)',
          '&:hover': {
            backgroundImage: 'linear-gradient(60deg, var(--mui-palette-primary-dark) 0%, var(--mui-palette-secondary-dark) 100%)',
            boxShadow: 'none'
          }
        }
      }
    }
  }
});

// --- Component for the top navigation bar ---

const TopNav = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const status = useSelector(selectProfileStatus);
  const error = useSelector(selectProfileError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProfile());
    }
  }, [status, dispatch]);

  const formatRole = (role = '') =>
    role
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const certificateData = useMemo(() => {
    if (!profile) return { role: '' };

    return {
      role: formatRole(profile?.role || '')
    };
  }, [profile]);

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          backgroundColor: 'white',
          borderRadius: 2,
          m: 2
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          {certificateData.role} Dashboard
        </Typography>

        <Button
          variant="contained"
          sx={{
            textTransform: 'none',
            borderRadius: 2,
            backgroundImage: (t) => t.gradient.primary
          }}
        >
          Today&apos;s Orders | 0
        </Button>
      </Toolbar>
    </AppBar>
  );
};

// --- Reusable Service Grid ---
const ServiceGrid = ({ onSelect }) => (
  <Paper sx={{ p: { xs: 1, sm: 2 }, m: { xs: 1, sm: 2 }, borderRadius: 2, textAlign: 'center' }}>
    <Grid container spacing={{ xs: 1, sm: 2 }}>
      {[
        { name: 'Rate Calculator', icon: <CalculateIcon fontSize="small" />, color: '#6c63ff' },
        { name: 'Wallet Recharge', icon: <LocalShippingIcon fontSize="small" />, color: '#ffa500' },
        { name: 'Weight Dispute', icon: <ReceiptIcon fontSize="small" />, color: '#00c19a' },
        { name: 'Order Creation', icon: <AddIcon fontSize="small" />, color: '#ff6363' },
        { name: 'Pickup Request', icon: <DirectionsCarIcon fontSize="small" />, color: '#0084f4' }
      ].map((service) => (
        <Grid item xs={6} sm={4} md={2.4} key={service.name}>
          <Box
            onClick={() => onSelect(service.name)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              p: { xs: 1, sm: 2 },
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              cursor: 'pointer',
              transition: '0.2s',
              '&:hover': { backgroundColor: '#f5f5f5' }
            }}
          >
            <Box sx={{ color: service.color, fontSize: { xs: 24, sm: 30 } }}>{service.icon}</Box>
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: { xs: 12, sm: 14 } }}>
              {service.name}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  </Paper>
);

// --- Latest Orders table with mobile scroll ---
const LatestOrders = () => {
  const orders = [
    { lr: 'SF1967873103TRX', consigne: 'MEENAKSHI PUSHKARNA', manifest: '14 Aug,2025', status: 'In Transit' },
    { lr: '7D105470185', consigne: 'Prathmesh vibhute', manifest: '14 Aug,2025', status: 'Manifested' },
    { lr: '36277584274', consigne: 'bhanu teja', manifest: '14 Aug,2025', status: 'In Transit' },
    { lr: '7D105468958', consigne: 'MANISH BHAI MUKHYA', manifest: '12 Aug,2025', status: 'In Transit' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Transit':
        return 'primary';
      case 'Manifested':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Paper sx={{ p: { xs: 1, sm: 2 }, m: { xs: 1, sm: 2 }, borderRadius: 2, overflow: 'hidden' }}>
      <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 'bold', fontSize: { xs: 16, sm: 18 } }}>
        Latest Orders
      </Typography>
      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 560 }}>
          <TableHead>
            <TableRow>
              <TableCell>LR/AWB NO</TableCell>
              <TableCell>CONSIGNEE</TableCell>
              <TableCell>MANIFESTED ON</TableCell>
              <TableCell>STATUS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Typography variant="body2" color="primary">
                    {order.lr}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{order.consigne}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {order.consigne === 'MEENAKSHI PUSHKARNA'
                      ? 'Rajasthan, Rajasthan'
                      : order.consigne === 'Prathmesh vibhute'
                        ? 'Maharashtra, Maharashtra'
                        : order.consigne === 'bhanu teja'
                          ? 'Telangana, Telangana'
                          : 'GOA,GOA'}
                  </Typography>
                </TableCell>
                <TableCell>{order.manifest}</TableCell>
                <TableCell>
                  <Chip
                    label={order.status}
                    color={getStatusColor(order.status)}
                    size="small"
                    sx={{ borderRadius: '4px', textTransform: 'uppercase' }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

const ORDER = ['basic', 'startup', 'sme', 'enterprise'];

const getPlanColor = (name) => {
  const lowerName = name?.toLowerCase();
  switch (lowerName) {
    case 'basic':
      return 'linear-gradient(135deg, #d32f2f7e 0%, #b71c1c 100%)';
    case 'startup':
      return 'linear-gradient(135deg, #17282485 0%, #2accc7ff 100%)';
    case 'sme':
      return 'linear-gradient(135deg, #cc259482 0%, #c54188ff 100%)';
    case 'enterprise':
      return 'linear-gradient(135deg, #FFDF00 0%, #B8860B 100%)';
    default:
      return '#e0e0e0';
  }
};

const PlansCard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { plansData, status, error } = useSelector((state) => state.plans);
  // const [showPricing, setShowPricing] = useState(false);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPlans());
  }, [status, dispatch]);

  const items = (plansData || [])
    .filter((p) => p?.isDeleted === false)
    .sort((a, b) => ORDER.indexOf((a?.name || '').toLowerCase()) - ORDER.indexOf((b?.name || '').toLowerCase()))
    .map((p) => {
      const name = (p.name || '').toUpperCase();
      const rawPrice = (p.price ?? '').toString().toLowerCase();
      const price = rawPrice === 'free' ? 'Free' : `₹${rawPrice}`;
      return { id: p._id, name, price };
    });

  const handleShippingPlans = () => {
    navigate('/profile/shipping-plans');
  };

  return (
    <Paper
      sx={{
        p: { xs: 1, sm: 1.5 },
        borderRadius: 2,
        marginLeft: { sm: 2 },
        background: '#fff',
        boxShadow: 1,
        width: { sm: '21.5rem' }
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: { xs: 14, sm: 15 }, mb: 1 }}>
        Our Plans
      </Typography>

      {status === 'loading' && (
        <Typography variant="body2" sx={{ mt: 1 }}>
          Loading plans...
        </Typography>
      )}

      {status === 'failed' && (
        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
          {error || 'Failed to load plans'}
        </Typography>
      )}

      <Grid container spacing={1} sx={{ mt: 0.5 }}>
        {items.slice(0, 4).map(({ id, name, price }) => (
          <Grid item xs={6} key={id || name}>
            <Box
              sx={{
                p: 1,
                borderRadius: 1.5,
                backgroundImage: getPlanColor(name),
                color: '#fff',
                textAlign: 'center',
                minHeight: 50,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 1
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: 11, sm: 12 },
                  lineHeight: 1.2
                }}
              >
                {name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: 11, sm: 12 },
                  opacity: 0.9
                }}
              >
                {price}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Button
        variant="contained"
        fullWidth
        startIcon={<DirectionsCarIcon sx={{ fontSize: 18 }} />}
        sx={{
          mt: 1.5,
          fontSize: 13,
          textTransform: 'none',
          borderRadius: 1.5,
          py: 0.6,
          backgroundImage: 'linear-gradient(60deg, #673ab7 0%, #ffb300 100%)',
          '&:hover': {
            backgroundImage: 'linear-gradient(60deg, #512da8 0%, #ffa000 100%)'
          }
        }}
        onClick={handleShippingPlans}
      >
        See Shipping Plans
      </Button>
    </Paper>
  );
};

// --- Our App card ---
const AppCard = () => (
  <Paper sx={{ p: { xs: 1.5, sm: 2 }, m: { xs: 1, sm: 2 }, borderRadius: 2 }}>
    <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: 16, sm: 18 } }}>
      Our App: Manage everything in one spot
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
      Download our app today and improve your experience
    </Typography>
    <Box sx={{ display: 'flex', gap: 1.5, mt: 2, flexWrap: 'wrap' }}>
      <Button variant="outlined" startIcon={<PhoneAndroidIcon />} sx={{ textTransform: 'none', borderRadius: 2 }}>
        GET IT ON Google Play
      </Button>
      <Button variant="outlined" startIcon={<NotificationsIcon />} sx={{ textTransform: 'none', borderRadius: 2 }}>
        Download on the App Store
      </Button>
    </Box>
  </Paper>
);

// --- Detailed metric card ---
const DetailedMetricCard = ({ title, icon: IconComponent, metrics }) => (
  <Paper sx={{ p: { xs: 2, sm: 3 }, my: { xs: 2, sm: 3 }, borderRadius: 2 }} elevation={3}>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Box sx={{ p: 1, mr: 1, backgroundColor: '#e0e0e0', borderRadius: '50%', display: 'flex' }}>
        <IconComponent sx={{ color: 'text.secondary' }} />
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: 16, sm: 18 } }}>
        {title}
      </Typography>
    </Box>
    <Grid container spacing={{ xs: 1, sm: 2 }}>
      {metrics.map((metric, index) => (
        <Grid item xs={12} sm={4} md={2} key={index}>
          <Paper sx={{ p: 2, borderRadius: 2, textAlign: 'center', border: '1px solid #e0e0e0' }} elevation={0}>
            <Typography variant="subtitle2" color="text.secondary">
              {metric.label}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
              {metric.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Paper>
);

// --- Bookings card ---
const BookingsCard = () => (
  <Paper sx={{ p: { xs: 1.5, sm: 2 }, m: { xs: 1, sm: 2 }, borderRadius: 2 }}>
    <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: 16, sm: 18 } }}>
      Your Bookings
    </Typography>
    <Grid container spacing={{ xs: 1, sm: 2 }} sx={{ mt: 1 }}>
      <Grid item xs={6}>
        <Paper elevation={0} sx={{ p: 2, textAlign: 'center', bgcolor: '#e0e0e0', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Today Orders
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
            0
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={6}>
        <Paper elevation={0} sx={{ p: 2, textAlign: 'center', bgcolor: '#e0e0e0', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Overall Orders
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
            24
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </Paper>
);

// --- Remittance card ---
const RemittanceCard = () => (
  <Paper sx={{ p: { xs: 1.5, sm: 2 }, m: { xs: 1, sm: 2 }, borderRadius: 2 }}>
    <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: 16, sm: 18 } }}>
      Remittance
    </Typography>
    <Grid container spacing={{ xs: 1, sm: 2 }} sx={{ mt: 1 }}>
      <Grid item xs={4}>
        <Box sx={{ p: 1, textAlign: 'center', bgcolor: '#ffdddd', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Last Remittance
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'error.main' }}>
            ₹ 0
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={4}>
        <Box sx={{ p: 1, textAlign: 'center', bgcolor: '#ddffdd', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Next Remittance
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'success.main' }}>
            22 Aug, 2025
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={4}>
        <Box sx={{ p: 1, textAlign: 'center', bgcolor: '#ddddff', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Upcoming Remittance
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            ₹ 0.00
          </Typography>
        </Box>
      </Grid>
    </Grid>
  </Paper>
);

// --- Order performance component ---
const OrderPerformance = () => {
  const orderPerformanceMetrics = [
    { label: "Total's Order", value: '24' },
    { label: 'Manifested', value: '4' },
    { label: 'In-Transit', value: '3' },
    { label: 'Pending', value: '1' },
    { label: 'OFD', value: '0' },
    { label: 'Delivered', value: '16' },
    { label: 'RTO', value: '0' }
  ];
  return (
    <Paper sx={{ p: { xs: 2, sm: 3 }, my: { xs: 2, sm: 3 }, borderRadius: 2 }} elevation={3}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: 16, sm: 18 } }}>
        Order Performance
      </Typography>
      <Grid container spacing={{ xs: 1, sm: 2 }}>
        {orderPerformanceMetrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={1.71} key={index}>
            <Paper sx={{ p: 2, borderRadius: 2, textAlign: 'center', border: '1px solid #e0e0e0' }} elevation={0}>
              <Typography variant="subtitle2" color="text.secondary">
                {metric.label}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                {metric.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

// --- Main App Component ---
export default function DashboardDefault() {
  const navigate = useNavigate();

  const orderRevenueMetrics = [
    { label: 'Today’s Revenue', value: '₹ 0K' },
    { label: 'This Week', value: '₹ 0.5K' },
    { label: 'This Month', value: '₹ 0.91K' },
    { label: 'Last 3 Month', value: '₹ 0K' },
    { label: 'Last 6 Month', value: '₹ 0K' }
  ];

  const averageShippingMetrics = [
    { label: 'Today’s Shipping', value: '0 Kg' },
    { label: 'This Week', value: '8 Kg' },
    { label: 'This Month', value: '14 Kg' },
    { label: 'Last 3 Month', value: '0.03 Ton' },
    { label: 'Last 6 Month', value: '0.03K Ton' }
  ];

  const ndrMetrics = [
    { label: 'Total NDR', value: '0' },
    { label: 'Your NDR Request', value: '0' },
    { label: 'Reattempt Request', value: '0' },
    { label: 'Open NDR', value: '0' }
  ];

  const remittanceMetrics = [
    { label: 'Total Remittance', value: '₹ 0K' },
    { label: 'COD Remittance', value: '₹ 0K' },
    { label: 'Franchise Profit', value: '₹ 0K' }
  ];

  const courierData = [
    { name: 'Amazon', manifested: 1, inTransit: 1, pending: 0, ofd: 0, delivered: 9, rto: 0, lost: 0, total: 11 },
    { name: 'Shree Maruti', manifested: 0, inTransit: 0, pending: 0, ofd: 0, delivered: 1, rto: 0, lost: 0, total: 1 }
  ];

  const barData = [
    { month: 'Apr-25', b2b: 0, b2c: 0 },
    { month: 'May-25', b2b: 0, b2c: 0 },
    { month: 'Jun-25', b2b: 0, b2c: 0 },
    { month: 'Jul-25', b2b: 5, b2c: 5 },
    { month: 'Aug-25', b2b: 9, b2c: 9 }
  ];

  const pieData = [
    { name: 'Delivered', value: 16, color: '#f39c12' },
    { name: 'Manifested', value: 4, color: '#e74c3c' },
    { name: 'In Transit', value: 3, color: '#2ecc71' },
    { name: 'Pending', value: 1, color: '#1abc9c' },
    { name: 'OFD', value: 0, color: '#9b59b6' },
    { name: 'RTO', value: 0, color: '#34495e' },
    { name: 'Not Picked', value: 0, color: '#7f8c8d' }
  ];

  const [selectedService, setSelectedService] = useState(null);
  const [open, setOpen] = useState(false);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    if (service === 'Wallet Recharge') {
      setOpen(true);
    } else if (service === 'Rate Calculator') {
      navigate('/information/rate-calculator');
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedService(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: '100vh' }}>
        <TopNav />
        <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3 } }}>
          <Grid container spacing={2}>
            <Grid container spacing={2}>
              {/* Left Column */}
              <Grid item xs={12} md={8}>
                {!selectedService && <ServiceGrid onSelect={handleServiceSelect} />}
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  sx={{
                    m: { xs: 1, sm: 2 },
                    textTransform: 'none',
                    borderRadius: 2,
                    fontSize: { xs: 12, sm: 14 },
                    px: { xs: 1.25, sm: 2 },
                    py: { xs: 0.9, sm: 1.1 },
                    backgroundImage: (t) => t.gradient.primary,
                    '&:hover': {
                      backgroundImage: 'linear-gradient(60deg, var(--mui-palette-primary-dark) 0%, var(--mui-palette-secondary-dark) 100%)'
                    }
                  }}
                >
                  Add Pickup Request
                </Button>
                <LatestOrders />
              </Grid>

              {/* Popup */}
              <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  Wallet Recharge
                  <IconButton onClick={handleClose}>
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>{selectedService === 'Wallet Recharge' && <WalletRecharge />}</DialogContent>
                <DialogActions>
                  <Button onClick={handleClose}>Close</Button>
                </DialogActions>
              </Dialog>

              {/* Right Column */}
              <Grid item xs={12} md={4}>
                <PlansCard />
                <AppCard />
                <BookingsCard />
                <RemittanceCard />
              </Grid>
            </Grid>

            {/* Section 2 */}
            <Box sx={{ width: '100%' }}>
              <Container maxWidth="xl" disableGutters sx={{ py: { xs: 2, sm: 3 } }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <OrderPerformance />
                    <DetailedMetricCard title="Order Revenue" icon={AttachMoneyIcon} metrics={orderRevenueMetrics} />
                    <DetailedMetricCard title="Average Shipping" icon={LocalShippingIcon} metrics={averageShippingMetrics} />
                    <DetailedMetricCard title="NDR & Exception" icon={DashboardIcon} metrics={ndrMetrics} />
                    <DetailedMetricCard title="COD & Franchise Remittance" icon={AttachMoneyIcon} metrics={remittanceMetrics} />
                  </Grid>
                </Grid>
              </Container>

              {/* Section 3 */}
              <Box sx={{ p: { xs: 2, sm: 3 }, bgcolor: '#f5f5f5' }}>
                <Grid container spacing={2}>
                  {/* Shipment Overview by Courier */}
                  <Grid item xs={12}>
                    <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 1.5, fontSize: { xs: 16, sm: 18 } }}>
                          Shipment Overview by Courier
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 2 }}>
                          This is the total weight of shipments in Aug Month.
                        </Typography>
                        <Box sx={{ width: '100%', overflowX: 'auto' }}>
                          <Table size="small" sx={{ minWidth: 720 }}>
                            <TableHead>
                              <TableRow>
                                <TableCell>Courier Name</TableCell>
                                <TableCell>Manifested</TableCell>
                                <TableCell>In-Transit</TableCell>
                                <TableCell>Pending</TableCell>
                                <TableCell>OFD</TableCell>
                                <TableCell>Delivered</TableCell>
                                <TableCell>RTO</TableCell>
                                <TableCell>Lost</TableCell>
                                <TableCell>Total Shipment</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {courierData.map((row, i) => (
                                <TableRow key={i}>
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>{row.manifested}</TableCell>
                                  <TableCell>{row.inTransit}</TableCell>
                                  <TableCell>{row.pending}</TableCell>
                                  <TableCell>{row.ofd}</TableCell>
                                  <TableCell>{row.delivered}</TableCell>
                                  <TableCell>{row.rto}</TableCell>
                                  <TableCell>{row.lost}</TableCell>
                                  <TableCell>{row.total}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Performance + Order Status */}
                  <Grid item xs={12} md={8}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        boxShadow: 2,
                        p: { xs: 1.5, sm: 2 },
                        background: 'white'
                      }}
                    >
                      <Typography variant="h6" color="black" sx={{ mb: 1.5, fontSize: { xs: 16, sm: 18 } }}>
                        Performance Report
                      </Typography>
                      <Typography variant="body2" color="black" sx={{ mb: 2 }}>
                        The total number of shipments within the date range. It is the period time a user is actively engaged with our
                        website
                      </Typography>
                      <Box sx={{ width: '100%', height: { xs: 240, sm: 280 } }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={barData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <ReTooltip />
                            <Legend />
                            <Bar dataKey="b2b" fill="#8884d8" name="B2B Shipments" />
                            <Bar dataKey="b2c" fill="#82ca9d" name="B2C Shipments" />
                          </BarChart>
                        </ResponsiveContainer>
                      </Box>
                    </Card>

                    <Card
                      sx={{
                        borderRadius: 3,
                        boxShadow: 2,
                        p: { xs: 1.5, sm: 2 },
                        mt: { xs: 2, md: 2 },
                        background: 'white',
                        color: 'black',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
                      <Typography variant="h6" sx={{ mb: 1.5, alignSelf: 'flex-start', color: 'black', fontSize: { xs: 16, sm: 18 } }}>
                        Order Status Report
                      </Typography>
                      <Box sx={{ width: '100%', height: { xs: 260, sm: 320 } }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" label outerRadius={90} dataKey="value">
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <ReTooltip contentStyle={{ backgroundColor: '#333', color: '#fff', borderRadius: '8px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </Box>
                    </Card>
                  </Grid>

                  {/* Load Against Shipping Partners */}
                  <Grid item xs={12} md={4}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        boxShadow: 2,
                        p: { xs: 1.5, sm: 2 },
                        background: 'White',
                        color: 'black'
                      }}
                    >
                      <Typography variant="h6" sx={{ fontSize: { xs: 16, sm: 18 } }}>
                        Load Against Shipping Partners
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        This is the total weight of shipments in Aug Month.
                      </Typography>
                      <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.3)' }} />
                      <Typography variant="h6">Amazon</Typography>
                      <Typography variant="h4">9 Kg</Typography>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
