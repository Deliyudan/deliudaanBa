
//update from onkar
// src/components/PrivacyModal.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axiosInstance from '../../api/terms-condition/axiosInstance';
import TermsAndConditions from '../termsConditions/Terms';
import logo from '../../assets/images/logistic_logo.png';
import { useNavigate } from 'react-router-dom';
import { fetchProfile, selectProfile, selectProfileStatus } from '../../api/profile/profileSlice';

const ModalBoxStyle = {
  width: { xs: 360, sm: 700 },
  bgcolor: 'background.paper',
  p: 3,
  borderRadius: 2,
  boxShadow: 24,
  maxHeight: '80vh',
  overflow: 'auto',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)'
};

export default function PrivacyModal({ open, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const profile = useSelector(selectProfile);
  const status = useSelector(selectProfileStatus);
  const token = useSelector((s) => s.auth.token) || localStorage.getItem('token');
  const user = useSelector((s) => s.auth.user);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProfile());
    }
  }, [dispatch, status]);

  // Get user's full name (same as AgreementPage)
  const userName = useMemo(() => {
    if (!profile) return '—';
    
    const fullName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim();
    return fullName || profile.user_name || '—';
  }, [profile]);

  const handleAgree = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await axiosInstance.patch(
        '/auth/terms-condition',
        { isTermsAndConditionsApproved: true },
        { headers: { Authorization: token ? `Bearer ${token}` : undefined } }
      );

      const updatedUser = res?.data?.user || res?.data || { ...(user || {}), isTermsAndConditionsApproved: true };

      // Get the actual setUser action from your auth slice
      // This will depend on your actual file structure
      const { setUser } = await import('../../store/Auth/authSlice');
      dispatch(setUser(updatedUser));
      
      const userId = profile?.id || user?.id;
      if (userId) {
        localStorage.setItem(`termsAccepted_${userId}`, 'true');
      }
      
      onClose?.();
      navigate('/profile/kyc');
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to accept policy';
      setError(msg);
      console.error('Privacy accept error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => {}}
      disableEscapeKeyDown
      hideBackdrop={false}
      BackdropProps={{
        sx: {
          backdropFilter: 'blur(5px)',
          backgroundColor: 'rgba(0,0,0,0.35)'
        }
      }}
    >
      <Box sx={ModalBoxStyle}>
        <div style={{ maxHeight: 500, overflow: 'auto', color: '#000' }}>
          <Typography
            sx={{
              fontSize: '20px',
              fontWeight: 700,
              color: '#333',
              textAlign: 'center',
              marginBottom: '15px'
            }}
          >
            Terms and Conditions Agreement
          </Typography>
          
          <TermsAndConditions />
          
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              width: '100%',
              marginTop: '50px',
              marginBottom: '20px'
            }}
          >
            <Box sx={{ textAlign: 'center', width: '45%' }}>
              <Box sx={{ 
                borderTop: '2px solid #333', 
                margin: '0 auto', 
                maxWidth: '220px',
                position: 'relative',
                minHeight: '60px'
              }}>
                <Typography sx={{ 
                  fontSize: '16px', 
                  fontWeight: 700,
                  fontFamily: "'Playwrite CU', cursive",
                  color: '#9C43DD',
                  position: 'absolute',
                  top: '-25px',
                  left: 0,
                  right: 0,
                  textAlign: 'center'
                }}>
                  {userName}
                </Typography>
                
                <Typography sx={{ 
                  fontSize: '16px', 
                  fontWeight: 700, 
                  color: '#333',
                  marginTop: '10px',
                  textAlign: 'center'
                }}>
                  {userName}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ textAlign: 'center', width: '45%' }}>
              <Box component="img" src={logo} alt="Evargo Services Logo" sx={{ width: '120px', height: 'auto' }} />
              <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }}>
                <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#333' }}>EVARGO SERVICES PVT LTD</Typography>
                <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#333' }}>AUTHORISED</Typography>
              </Box>
            </Box>
          </Box>
        </div>

        {error && (
          <Typography color="error" sx={{ mt: 1, textAlign: 'center' }}>
            {error}
          </Typography>
        )}

        <Button 
          fullWidth 
          variant="contained" 
          onClick={handleAgree} 
          disabled={loading}
          sx={{ 
            color: 'white', 
            mt: 2, 
            py: 1.5,
            fontSize: '16px',
            fontWeight: 600,
            backgroundColor: '#007aff',
            '&:hover': { backgroundColor: '#005bb5' },
            '&:disabled': { backgroundColor: '#cccccc' }
          }}
        >
          {loading ? 'Please wait…' : 'Agree and Continue'}
        </Button>
      </Box>
    </Modal>
  );
}