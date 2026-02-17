import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Grid, Typography, TextField, Button, Paper, Alert, InputAdornment } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { sendPasswordResetLink, clearForgotPasswordState } from '../../store/Auth/forgotPasswordSlice';
import logo from '../../assets/images/logistic_logo.png';

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { loading, success, error, message } = useSelector((state) => state.forgotPassword);

  const [email, setEmail] = useState('');
  const [validationError, setValidationError] = useState('');

  // Handle success toast
  useEffect(() => {
    if (success && message) {
      toast.success(message, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
    }
  }, [success, message]);

  // Handle error toast
  useEffect(() => {
    if (error) {
      toast.error(error, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
    }
  }, [error]);

  // Clear state on unmount
  useEffect(() => {
    return () => {
      dispatch(clearForgotPasswordState());
    };
  }, [dispatch]);

  const handleSendResetLink = () => {
    if (email.trim().length === 0) {
      setValidationError('Email / Username / Phone is required!');
      toast.error('Email / Username / Phone is required!', {
        position: 'top-right',
        autoClose: 3000
      });
      return;
    }

    setValidationError('');
    dispatch(sendPasswordResetLink(email));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  return (
    <Container maxWidth="md">
      <ToastContainer />

      <Grid container spacing={4} alignItems="center" sx={{ minHeight: '100vh' }}>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src="https://b2b.truxcargo.com/assets/images/forgot.png"
            alt="Forgot Password"
            sx={{ width: '100%', borderRadius: 2 }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box textAlign="center" mb={3}>
              <Box component="img" src={logo} alt="Logo" sx={{ width: '50%' }} />
              <Typography variant="h5" fontWeight="bold" mt={2}>
                Forgot Password
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We will send a link to your email address to reset the password.
              </Typography>
            </Box>

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {validationError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {validationError}
              </Alert>
            )}

            <TextField
              fullWidth
              variant="outlined"
              label="Email / Username / Phone No."
              value={email}
              onChange={handleEmailChange}
              error={!!validationError}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon />
                  </InputAdornment>
                )
              }}
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleSendResetLink}
              disabled={loading}
              sx={{
                mb: 2,
                backgroundImage: 'linear-gradient(60deg, #673ab7 0%, #ffb300 100%)'
              }}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Button>

            <Button variant="outlined" color="inherit" fullWidth startIcon={<ArrowBackIcon />} href="/login">
              Back to Login
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ForgotPassword;
