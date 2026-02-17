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
import { changePassword, clearChangePasswordStatus } from '../../store/Auth/changePasswordSlice';
import logoSrc from '../../assets/images/logistic_logo.png';

/* strength helpers */
const strengthColor = (score) => (score <= 1 ? 'error' : score === 2 ? 'warning' : 'success');
const getStrengthScore = (pwd) => {
  let s = 0;
  if (pwd.length >= 8) s += 1;
  if (/[A-Z]/.test(pwd)) s += 1;
  if (/[0-9]/.test(pwd)) s += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) s += 1;
  return s;
};

export default function ChangePasswordPage() {
  const dispatch = useDispatch();
  const { loading, error, success, message } = useSelector((s) => s.changePassword);

  const [oldPassword, setOldPassword] = useState('');
  const [nextPassword, setNextPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const strength = useMemo(() => getStrengthScore(nextPassword), [nextPassword]);

  const validations = {
    minLen: nextPassword.length >= 8,
    match: nextPassword === confirm && confirm.length > 0,
    notSameAsOld: oldPassword && nextPassword && oldPassword !== nextPassword,
    strengthOK: strength >= 2,
    oldProvided: oldPassword.length > 0
  };

  const canSubmit =
    validations.minLen && validations.match && validations.notSameAsOld && validations.strengthOK && validations.oldProvided;

  useEffect(() => () => dispatch(clearChangePasswordStatus()), [dispatch]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit || loading) return;
    dispatch(changePassword({ oldPassword, newPassword: nextPassword }));
  };

  return (
    <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, width: '100%' }}>
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Box component="img" src={logoSrc} alt="Logo" sx={{ height: 72 }} />
          <Typography variant="h4" fontWeight={700}>
            Change password
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Update your password using your current one.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ width: '100%' }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ width: '100%' }}>
              {message || 'Password changed successfully'}
            </Alert>
          )}

          <Box component="form" onSubmit={onSubmit} sx={{ width: '100%' }}>
            <Stack spacing={2.5}>
              <TextField
                label="Current password"
                type={showOld ? 'text' : 'password'}
                fullWidth
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowOld((p) => !p)} edge="end">
                        {showOld ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <TextField
                label="New password"
                type={showNew ? 'text' : 'password'}
                fullWidth
                value={nextPassword}
                onChange={(e) => setNextPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowNew((p) => !p)} edge="end">
                        {showNew ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                helperText={`Password strength: ${['Weak', 'Weak', 'Fair', 'Strong', 'Strong'][strength]}`}
                error={oldPassword && nextPassword && oldPassword === nextPassword}
              />

              <LinearProgress
                variant="determinate"
                value={(strength / 4) * 100}
                color={strengthColor(strength)}
                sx={{ height: 8, borderRadius: 5 }}
              />

              <TextField
                label="Confirm new password"
                type={showConfirm ? 'text' : 'password'}
                fullWidth
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowConfirm((p) => !p)} edge="end">
                        {showConfirm ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                error={confirm.length > 0 && confirm !== nextPassword}
                helperText={confirm && confirm !== nextPassword ? 'Passwords do not match' : ' '}
              />

              <Button
                variant="contained"
                size="large"
                fullWidth
                type="submit"
                disabled={!canSubmit || loading}
                sx={{ py: 1.2, borderRadius: 999, textTransform: 'none', fontWeight: 700 }}
              >
                {loading ? 'Please wait...' : 'Update Password'}
              </Button>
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
