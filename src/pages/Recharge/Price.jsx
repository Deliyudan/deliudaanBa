import React, { useEffect, useCallback, useMemo } from 'react';
import { Paper, Typography, Box, IconButton, CircularProgress, Tooltip, useTheme, useMediaQuery } from '@mui/material';
import { RefreshRounded } from '@mui/icons-material';
import { ThemeProvider } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWalletBalance } from '../../api/wallet/walletBalanceSlice';

const DUMMY_BALANCE = 0;

function Price() {
  const theme = useTheme();
  const dispatch = useDispatch();

  // responsive helpers
  const isXs = useMediaQuery(theme.breakpoints.only('xs'));
  const isSm = useMediaQuery(theme.breakpoints.only('sm'));

  const selectedOption = useSelector((state) => state.shipping?.selectedOption ?? null);

  const walletState = useSelector((state) => state.walletBalance ?? {});
  const { loading: walletLoading, error: walletError, balance: walletBalance = 0 } = walletState;

  const isDomestic = selectedOption?.type === 'Domestic';

  /** Fetch rules **/
  const shouldFetchRealBalance = !selectedOption || isDomestic;

  useEffect(() => {
    if (shouldFetchRealBalance) {
      dispatch(fetchWalletBalance());
    }
  }, [dispatch, shouldFetchRealBalance]);

  const handleRefresh = useCallback(() => {
    if (shouldFetchRealBalance) {
      dispatch(fetchWalletBalance());
    }
  }, [dispatch, shouldFetchRealBalance]);

  const displayedBalance = useMemo(() => {
    if (shouldFetchRealBalance) return Number(walletBalance ?? 0);
    return Number(DUMMY_BALANCE);
  }, [shouldFetchRealBalance, walletBalance]);

  // responsive typography sizes
  const walletFontSize = isXs ? '0.85rem' : isSm ? '0.9rem' : '1rem';
  const helperFontSize = isXs ? '0.65rem' : '0.75rem';

  return (
    <ThemeProvider theme={theme}>
      <Box>
        <Paper
          sx={{
            color: '#6964E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: { xs: 'center', sm: 'flex-end' },
            gap: { xs: 1, sm: 1 },
            fontWeight: 600,
            fontSize: '0.85rem',
            whiteSpace: 'nowrap',
            // mt: 1,
            px: { xs: 0, sm: 1 }
          }}
          elevation={1}
        >
          {/* Container that switches direction on xs */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.5, sm: 1 },
              flexDirection: { xs: 'column', sm: 'row' },
              width: { xs: '100%', sm: 'auto' },
              px: { xs: 0.5, sm: 0 }
            }}
          >
            {/* Loading or balance */}
            {walletLoading && shouldFetchRealBalance ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={18} />
                <Typography sx={{ display: {xs:'none', sm:'block'}, fontSize: walletFontSize }}>Checking wallet...</Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 0.5, sm: 1 },
                  width: { xs: '100%', sm: 'auto' },
                  justifyContent: { xs: 'center', sm: 'flex-start' }
                }}
              >
                {/* Short label on xs */}
                <Tooltip title={isXs ? 'Wallet balance' : ''}>
                  <Typography
                    sx={{
                      fontSize: walletFontSize,
                      color: displayedBalance > 0 ? 'success.main' : 'text.primary',
                      fontWeight: 700,
                      minWidth: { xs: 'auto', sm: 120 },
                      textAlign: { xs: 'center', sm: 'left' }
                    }}
                  >
                    {isXs ? `W: ₹${Number(displayedBalance).toFixed(2)}` : `Wallet: ₹${Number(displayedBalance).toFixed(2)}`}
                  </Typography>
                </Tooltip>

                {/* Error/helper message */}
                {walletError && shouldFetchRealBalance && (
                  <Typography sx={{ fontSize: helperFontSize, color: 'error.main' }}>{walletError}</Typography>
                )}
              </Box>
            )}

            {/* Preview hint for non-Domestic selected option */}
          </Box>

          {/* Refresh button - aligned right on sm+, below on xs */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Tooltip>
              <span>
                <IconButton
                  size={isXs ? 'small' : 'medium'}
                  onClick={handleRefresh}
                  disabled={walletLoading || !shouldFetchRealBalance}
                  aria-label="refresh wallet balance"
                  sx={{
                    ml: { xs: 0, sm: 1 },
                    mt: { xs: 0, sm: 0 }
                  }}
                >
                  <RefreshRounded fontSize={isXs ? 'small' : 'medium'} />
                </IconButton>
              </span>
            </Tooltip>
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}

export default Price;
