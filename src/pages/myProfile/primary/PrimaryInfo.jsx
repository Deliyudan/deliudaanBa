// src/pages/PrimaryInfo/PrimaryInfoPage.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container, Box, Typography, Grid, Paper, IconButton, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  RadioGroup, FormControlLabel, Radio, CircularProgress, Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { fetchProfile } from '../../../api/profile/profileSlice'; // adjust path if necessary

// Reusable component for each key-value pair
const InfoItem = ({ label, value }) => (
  <Box sx={{ p: 1, my: 0.5 }}>
    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
      {label}
    </Typography>
    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
      {value ?? '-'}
    </Typography>
  </Box>
);

// Reusable section header with an edit button
const SectionHeader = ({ title, onEdit }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #e0e0e0',
      mb: 2,
      pb: 1,
    }}
  >
    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
      {title}
    </Typography>
    <IconButton aria-label="edit" onClick={onEdit}>
      <EditIcon sx={{ fontSize: '1.2rem', color: 'purple' }} />
    </IconButton>
  </Box>
);

const PrimaryInfoPage = () => {
  const dispatch = useDispatch();
  const { profileData, status, error } = useSelector((state) => state.profile || {});

  // Logo shown in UI (local preview while uploading)
  const [logo, setLogo] = useState("https://placehold.co/200x120/ffffff/999?text=Upload+Logo");

  // State for dialogs and forms with safe defaults
  const [editOpen, setEditOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    idProof: '',
    aadhaar: '',
    companyLogo: '',
  });

  const [billingOpen, setBillingOpen] = useState(false);
  const [billingData, setBillingData] = useState({
    address: '',
    state: '',
    city: '',
    pincode: '',
  });

  const [otherOpen, setOtherOpen] = useState(false);
  const [remittancePreference, setRemittancePreference] = useState("Wallet");

  // Fetch profile on mount (when idle)
  useEffect(() => {
    if (status === 'idle' || status === undefined) {
      dispatch(fetchProfile());
    }
  }, [status, dispatch]);

  // Map profileData -> local state (defensive extraction so we never store objects in value props)
  useEffect(() => {
    if (!profileData) return;

    setFormData({
      name: `${profileData.first_name || ''} ${profileData.last_name || ''}`.trim(),
      idProof: '-', // API does not provide this field; keep placeholder
      aadhaar: profileData.aadhar_card || '',
      companyLogo: profileData?.company_details?.companyLogo || 'https://placehold.co/200x120/ffffff/999?text=Upload+Logo'
    });

    // Extract address fields from nested address object safely.
    setBillingData({
      address: profileData?.address?.street || '',
      state: profileData?.address?.state || profileData?.state || '',
      city: profileData?.address?.city || profileData?.city || '',
      pincode: profileData?.address?.pin_code ? String(profileData.address.pin_code) : (profileData?.pin_code ? String(profileData.pin_code) : ''),
    });

    // If API contains a company logo url, show it
    if (profileData?.company_details?.companyLogo) {
      setLogo(profileData.company_details.companyLogo);
    } else {
      setLogo("https://placehold.co/200x120/ffffff/999?text=Upload+Logo");
    }
  }, [profileData]);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (event) => setLogo(event.target.result);
    reader.readAsDataURL(file);
    // TODO: Upload file to server and update company logo in profile
  };

  // Primary Info handlers
  const handleEditOpen = () => setEditOpen(true);
  const handleEditClose = () => setEditOpen(false);
  const handleSave = async () => {
    // TODO: Dispatch an update action to the API
    // Example: await dispatch(updateProfile(formData))
    console.log("Saving primary info:", formData);
    handleEditClose();
  };

  // Billing handlers
  const handleBillingOpen = () => setBillingOpen(true);
  const handleBillingClose = () => setBillingOpen(false);
  const handleBillingSave = async () => {
    // TODO: Dispatch update action with billingData
    console.log("Saving billing info:", billingData);
    handleBillingClose();
  };

  // Other info handlers
  const handleOtherOpen = () => setOtherOpen(true);
  const handleOtherClose = () => setOtherOpen(false);
  const handleOtherSave = async () => {
    // TODO: Dispatch update action with remittancePreference
    console.log("Saving other info:", { remittancePreference });
    handleOtherClose();
  };

  // Loading / error states
  if (status === 'loading' || status === 'idle' || status === undefined) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (status === 'failed') {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">
          Failed to load profile data: {error || 'Unknown error'}
        </Alert>
      </Box>
    );
  }

  // Safe display values (prefer billingData for billing fields)
  const displayCompanyName = profileData?.business_name || '-';
  const displayUserId = profileData?.userId || profileData?.user_name || '-';

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Primary Info Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
          <SectionHeader title="Primary Info" onEdit={handleEditOpen} />
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <InfoItem label="UserID:" value={displayUserId} />
              <InfoItem label="Contact No:" value={profileData?.mobile_number || '-'} />
              <InfoItem label="GST No:" value={profileData?.gst_number || '-'} />
              <InfoItem label="ID Proof:" value="-" />
            </Grid>

            <Grid item xs={12} md={6}>
              <InfoItem label="Name:" value={`${profileData?.first_name || ''} ${profileData?.last_name || ''}`.trim() || '-'} />
              <InfoItem label="Company Name:" value={displayCompanyName} />
              <InfoItem label="Pancard No:" value={profileData?.pan_number || '-'} />
              <InfoItem label="Aadhar No:" value={profileData?.aadhar_card || '-'} />
            </Grid>
          </Grid>

          {/* Logo Upload */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', mt: 4, gap: 3 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 1 }}>
                Company Logo:
              </Typography>
              <Box
                component="img"
                src={logo}
                alt="Company Logo"
                sx={{
                  width: 200,
                  height: 120,
                  objectFit: 'contain',
                  borderRadius: 2,
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  mb: 2
                }}
              />
              <Button
                variant="contained"
                component="label"
                startIcon={<CloudUploadIcon />}
                sx={{ mt: 2, backgroundColor: 'purple', '&:hover': { backgroundColor: '#6a1b9a' } }}
              >
                Upload Logo
                <input type="file" hidden accept="image/*" onChange={handleLogoUpload} />
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* Edit Primary Info Dialog */}
        <Dialog open={editOpen} onClose={handleEditClose} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Primary Info</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Name"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="ID Proof"
              value={formData.idProof || ''}
              onChange={(e) => setFormData({ ...formData, idProof: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Aadhaar Number"
              value={formData.aadhaar || ''}
              onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
              sx={{ mb: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleEditClose} color="secondary">
              Cancel
            </Button>
            <Button variant="contained" onClick={handleSave} sx={{ backgroundColor: 'purple' }}>
              Save
            </Button>
          </DialogActions>
        </Dialog>

        {/* Billing Info Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
          <SectionHeader title="Billing Info" onEdit={handleBillingOpen} />
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <InfoItem label="Address:" value={billingData.address || '-'} />
              <InfoItem label="State:" value={billingData.state || '-'} />
            </Grid>
            <Grid item xs={12} md={6}>
              <InfoItem label="City:" value={billingData.city || '-'} />
              <InfoItem label="Pincode:" value={billingData.pincode || '-'} />
            </Grid>
          </Grid>
        </Paper>

        {/* Billing Edit Dialog */}
        <Dialog open={billingOpen} onClose={handleBillingClose} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Billing Info</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Address"
              value={billingData.address || ''}
              onChange={(e) => setBillingData((prev) => ({ ...prev, address: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="State"
              value={billingData.state || ''}
              onChange={(e) => setBillingData((prev) => ({ ...prev, state: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="City"
              value={billingData.city || ''}
              onChange={(e) => setBillingData((prev) => ({ ...prev, city: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Pincode"
              value={billingData.pincode || ''}
              onChange={(e) => setBillingData((prev) => ({ ...prev, pincode: e.target.value }))}
              sx={{ mb: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleBillingClose} color="secondary">
              Cancel
            </Button>
            <Button variant="contained" onClick={handleBillingSave} sx={{ backgroundColor: 'purple' }}>
              Save
            </Button>
          </DialogActions>
        </Dialog>

        {/* Other Info Section */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <SectionHeader title="Other Info" onEdit={handleOtherOpen} />
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <InfoItem label="Remittance Preference:" value={remittancePreference} />
              <InfoItem label="Shipping Plan:" value="-" />
            </Grid>
            <Grid item xs={12} md={6}>
              <InfoItem label="COD Plan:" value="Weekly" />
            </Grid>
          </Grid>
        </Paper>

        {/* Other Info Edit Dialog */}
        <Dialog open={otherOpen} onClose={handleOtherClose} maxWidth="xs" fullWidth>
          <DialogTitle>Edit Remittance Preference</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <RadioGroup row value={remittancePreference} onChange={(e) => setRemittancePreference(e.target.value)}>
              <FormControlLabel value="Bank" control={<Radio />} label="Bank" />
              <FormControlLabel value="Wallet" control={<Radio />} label="Wallet" />
            </RadioGroup>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
            <Button
              variant="contained"
              onClick={handleOtherSave}
              sx={{
                backgroundColor: 'green',
                color: '#fff',
                px: 4,
                py: 1,
                fontWeight: 'bold',
                borderRadius: 1,
                '&:hover': { backgroundColor: '#006400' }
              }}
            >
              Update
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default PrimaryInfoPage;
