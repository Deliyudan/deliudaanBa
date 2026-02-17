import React, { useMemo, useState, useEffect } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Alert
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { resetPassword, clearStatus } from '../../store/Auth/authResetPasswordSlice';
import logoSrc from '../../assets/images/logistic_logo.png';

const strengthColor = (score) => (score <= 1 ? 'error' : score === 2 ? 'warning' : 'success');
const getStrengthScore = (pwd) => {
  let s = 0;
  if (pwd.length >= 8) s += 1;
  if (/[A-Z]/.test(pwd)) s += 1;
  if (/[0-9]/.test(pwd)) s += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) s += 1;
  return s;
};

export default function ResetPasswordPage() {
  const dispatch = useDispatch();
  const { loading, error, success, message } = useSelector((s) => s.resetPassword);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);

  const strength = useMemo(() => getStrengthScore(password), [password]);
  const canSubmit = password.length >= 8 && password === confirm && strength >= 2;

  const params = new URLSearchParams(window.location.search); // standard browser API [web:24]
  const token = params.get('token') || '';
  const userId = params.get('userId') || '';

  useEffect(() => () => dispatch(clearStatus()), [dispatch]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit || !token || !userId || loading) return;
    // During development, use delayMs: 0 to avoid waiting 15 mins.
    dispatch(resetPassword({ token, userId, newPassword: password, delayMs: 0 }));
  };

  return (
    <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, width: '100%' }}>
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Box component="img" src={logoSrc} alt="Logo" sx={{ height: 72 }} />
          <Typography variant="h4" fontWeight={700}>
            Reset password
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please set your new password.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ width: '100%' }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ width: '100%' }}>
              {message || 'Password reset successful'}
            </Alert>
          )}

          <Box component="form" onSubmit={onSubmit} sx={{ width: '100%' }}>
            <Stack spacing={2.5}>
              <TextField
                label="New password"
                type={show ? 'text' : 'password'}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton aria-label="toggle password visibility" onClick={() => setShow((p) => !p)} edge="end">
                        {show ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                helperText={`Password strength: ${['Weak', 'Weak', 'Fair', 'Strong', 'Strong'][strength]}`}
              />

              <LinearProgress
                variant="determinate"
                value={(strength / 4) * 100}
                color={strengthColor(strength)}
                sx={{ height: 8, borderRadius: 5 }}
              />

              <TextField
                label="Re-enter password"
                type="password"
                fullWidth
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                error={confirm.length > 0 && confirm !== password}
                helperText={confirm && confirm !== password ? 'Passwords do not match' : ' '}
              />

              <Button
                variant="contained"
                size="large"
                fullWidth
                type="submit"
                disabled={!canSubmit || loading || !token || !userId}
                sx={{ py: 1.2, borderRadius: 999, textTransform: 'none', fontWeight: 700 }}
              >
                {loading ? 'Please wait...' : 'Reset Password'}
              </Button>

              {!token || !userId ? (
                <Typography variant="caption" color="text.secondary">
                  Missing token or userId in the link.
                </Typography>
              ) : null}
            </Stack>
          </Box>

          <Stack direction="row" spacing={2} sx={{ mt: 4 }} justifyContent="center">
            <Typography variant="caption" color="text.secondary">
              Copyright © {new Date().getFullYear()}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Privacy Policy
            </Typography>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
}
