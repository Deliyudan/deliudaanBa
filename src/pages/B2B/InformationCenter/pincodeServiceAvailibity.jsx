import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Divider,
  Chip,
  Grid,
  Alert,
  CircularProgress,
  Tooltip,
  InputAdornment,
  IconButton,
  Skeleton,
  Stack
} from '@mui/material';
import {
  LocalShippingOutlined,
  CloudDownloadOutlined,
  Search as SearchIcon,
  RestartAlt as RestartAltIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  InfoOutlined as InfoOutlinedIcon
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { checkPickupPincodeThunk, checkDeliverPincodeThunk, resetCheck } from '../../../api/check-postcode/checkPostcodeSlice'; // ← adjust path if you don't use '@'

/** Small status chip */
const StatusBadge = ({ label, color = 'default' }) => (
  <Chip
    label={label}
    size="small"
    sx={{
      bgcolor:
        color === 'success'
          ? 'rgba(16, 185, 129, .12)'
          : color === 'warning'
            ? 'rgba(245, 158, 11, .12)'
            : color === 'error'
              ? 'rgba(239, 68, 68, .12)'
              : 'rgba(107, 114, 128, .12)',
      color: color === 'success' ? '#059669' : color === 'warning' ? '#B45309' : color === 'error' ? '#DC2626' : '#374151',
      borderRadius: '8px',
      fontWeight: 600
    }}
  />
);

/** Partner chip with icon + tooltip */
const PartnerChip = ({ name, success, message }) => {
  const label = `${name}: ${success ? 'Yes' : 'No'}`;
  return (
    <Tooltip title={message || (success ? 'Serviceable' : 'Not serviceable')}>
      <Chip
        icon={success ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />}
        label={label}
        variant="outlined"
        sx={{
          borderColor: success ? '#059669' : '#DC2626',
          color: success ? '#065F46' : '#991B1B',
          '& .MuiChip-icon': { color: success ? '#10B981' : '#EF4444' },
          textTransform: 'capitalize'
        }}
      />
    </Tooltip>
  );
};

/** Skeleton section for loading */
const CardSkeleton = () => (
  <Stack spacing={1}>
    <Skeleton variant="text" width={180} />
    <Skeleton variant="rectangular" height={16} sx={{ borderRadius: 1 }} />
    <Skeleton variant="rectangular" height={16} sx={{ borderRadius: 1, width: '80%' }} />
    <Skeleton variant="rectangular" height={32} sx={{ borderRadius: 2, width: '60%', mt: 1 }} />
  </Stack>
);

const PincodeServiceability = () => {
  const dispatch = useDispatch();
  const [pincode, setPincode] = useState('');

  const { pickupResult, deliverResult } = useSelector((s) => s.checkPostcode);

  const { partners: pickupPartners, isDeliverable: pickupDeliverable, status: pickupStatus, error: pickupError } = pickupResult;

  const { partners: deliverPartners, isDeliverable: deliverDeliverable, status: deliverStatus, error: deliverError } = deliverResult;

  const isLoading = pickupStatus === 'loading' || deliverStatus === 'loading';
  const anyError = pickupError || deliverError;
  const isValidPincode = /^\d{6}$/.test(pincode);

  const handlePincodeChange = (e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6));

  const handleCheckServiceability = () => {
    if (!isValidPincode || isLoading) return;
    dispatch(checkPickupPincodeThunk({ postcode: pincode }));
    dispatch(checkDeliverPincodeThunk({ postcode: pincode }));
  };

  const handleReset = () => {
    setPincode('');
    dispatch(resetCheck());
  };

  useEffect(() => {
    return () => dispatch(resetCheck());
  }, [dispatch]);

  // Overall banner logic: both must be true to be fully serviceable
  const overall = useMemo(() => {
    if (pickupDeliverable === null || deliverDeliverable === null) return null;
    return pickupDeliverable && deliverDeliverable;
  }, [pickupDeliverable, deliverDeliverable]);

  const overallAlert = useMemo(() => {
    if (anyError) {
      return { severity: 'error', text: String(anyError) };
    }
    if (overall === null) return null;
    return overall
      ? { severity: 'success', text: 'This pincode looks fully serviceable (Pickup & Delivery).' }
      : { severity: 'warning', text: 'This pincode is not fully serviceable.' };
  }, [overall, anyError]);

  return (
    <Box sx={{ p: { xs: 2.5, md: 4 }, maxWidth: 1200, mx: 'auto' }}>
      {/* Header */}
      <Grid container justifyContent="space-between" alignItems="center" mb={2}>
        <Grid item>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Pincode Serviceability
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Check last-mile serviceability for pickup and delivery partners
          </Typography>
        </Grid>
        <Grid item>
          <Tooltip title="Download a full serviceability CSV (coming soon)">
            <span>
              <Button
                variant="outlined"
                startIcon={<CloudDownloadOutlined />}
                disabled={isLoading}
                sx={{
                  textTransform: 'none',
                  borderRadius: 2
                }}
              >
                Export serviceability
              </Button>
            </span>
          </Tooltip>
        </Grid>
      </Grid>

      {/* Search Row */}
      <Stack
        direction={{ xs: 'column' , sm: 'row'   }}
        alignItems={{ xs: 'stretch', sm: 'start' }}
        spacing={1.5}
        mb={overallAlert ? 2 : 3}
      >
        <TextField
          variant="outlined"
          value={pincode}
          onChange={handlePincodeChange}
          placeholder="Enter 6-digit pincode"
          fullWidth
          sx={{
            maxWidth: 340,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2
            }
          }}
          inputProps={{ inputMode: 'numeric', maxLength: 6 }}
          error={pincode.length > 0 && !isValidPincode}
          helperText={pincode.length > 0 && !isValidPincode ? 'Please enter a valid 6-digit pincode' : ' '}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
            endAdornment: pincode ? (
              <InputAdornment position="end">
                <Tooltip title="Clear">
                  <IconButton edge="end" onClick={handleReset} size="small">
                    <RestartAltIcon />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ) : null
          }}
        />

        <Button
          variant="contained"
          onClick={handleCheckServiceability}
          disabled={!isValidPincode || isLoading}
          startIcon={isLoading ? <CircularProgress size={18} /> : null}
          sx={{
            bgcolor: '#252F43',
            '&:hover': { bgcolor: '#1F2937' },
            textTransform: 'none',
            borderRadius: 2,
            px: 2.5,
            py: 1.25,
            minWidth: 190
          }}
        >
          {isLoading ? 'Checking…' : 'Check serviceability'}
        </Button>
      </Stack>

      {/* Overall Banner */}
      {overallAlert && (
        <Alert severity={overallAlert.severity} iconMapping={{}}>
          <Stack direction="row" spacing={1} alignItems="center">
            <InfoOutlinedIcon fontSize="small" />
            <Typography variant="body2">{overallAlert.text}</Typography>
          </Stack>
        </Alert>
      )}

      {/* Results */}
      <Grid container spacing={2} mt={overallAlert ? 2 : 0}>
        {/* Pickup Card */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: '1px solid #E5E7EB',
              borderRadius: 2,
              height: '100%'
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocalShippingOutlined sx={{ color: '#6366F1' }} />
                <Typography variant="h6" fontWeight={700}>
                  Pickup
                </Typography>
              </Stack>
              <StatusBadge
                label={pickupStatus === 'loading' ? 'Checking…' : pickupStatus === 'succeeded' ? 'Completed' : 'Idle'}
                color={pickupStatus === 'loading' ? 'warning' : pickupStatus === 'succeeded' ? 'success' : 'default'}
              />
            </Stack>

            <Divider sx={{ my: 2 }} />

            {pickupStatus === 'loading' ? (
              <CardSkeleton />
            ) : pickupPartners ? (
              <Stack spacing={1.25}>
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  Partner serviceability
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {Object.entries(pickupPartners).map(([name, info]) => (
                    <PartnerChip key={`pickup-${name}`} name={name} success={!!info?.success} message={info?.message} />
                  ))}
                </Stack>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Enter a pincode and click “Check serviceability” to view partners.
              </Typography>
            )}
          </Paper>
        </Grid>

        {/* Delivery Card */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: '1px solid #E5E7EB',
              borderRadius: 2,
              height: '100%'
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocalShippingOutlined sx={{ color: '#6366F1' }} />
                <Typography variant="h6" fontWeight={700}>
                  Delivery
                </Typography>
              </Stack>
              <StatusBadge
                label={deliverStatus === 'loading' ? 'Checking…' : deliverStatus === 'succeeded' ? 'Completed' : 'Idle'}
                color={deliverStatus === 'loading' ? 'warning' : deliverStatus === 'succeeded' ? 'success' : 'default'}
              />
            </Stack>

            <Divider sx={{ my: 2 }} />

            {deliverStatus === 'loading' ? (
              <CardSkeleton />
            ) : deliverPartners ? (
              <Stack spacing={1.25}>
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  Partner serviceability
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {Object.entries(deliverPartners).map(([name, info]) => (
                    <PartnerChip key={`deliver-${name}`} name={name} success={!!info?.success} message={info?.message} />
                  ))}
                </Stack>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Enter a pincode and click “Check serviceability” to view partners.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PincodeServiceability;
