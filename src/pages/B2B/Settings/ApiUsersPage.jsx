// src/api/apiuser/ApiUsersPage.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApiUsers, createApiUser, openCreateModal, closeCreateModal } from '../../../api/apiuser/apiUsersSlice';
import {
  Autocomplete, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, Divider, FormControl, FormControlLabel, Grid, IconButton, Paper, Radio,
  RadioGroup, Stack, TextField, Toolbar, Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IP_REGEX = /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;

// Configure your modules here or fetch them and store locally in state
const DEFAULT_MODULES = [
  { key: 'orders', label: 'Orders' },
  { key: 'invoices', label: 'Invoices' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'reports', label: 'Reports' }
];

export default function ApiUsersPageB2B() {
  const dispatch = useDispatch();
  const { list, listStatus, error, modalOpen, createStatus } = useSelector((s) => s.apiUsers);

  useEffect(() => {
    dispatch(fetchApiUsers());
  }, [dispatch]);

  const listArray = Array.isArray(list) ? list : [];
  const empty = listArray.length === 0;

  // Modal-local state
  const [email, setEmail] = useState('');
  const [modules, setModules] = useState([]); // array of module keys
  const [buyerAllowed, setBuyerAllowed] = useState(false);
  const [allowedIpsInput, setAllowedIpsInput] = useState('');

  // Autocomplete expects option objects; keep keys in state and derive option objects for value
  const selectedModuleOptions = useMemo(() => DEFAULT_MODULES.filter((m) => modules.includes(m.key)), [modules]);

  const ips = useMemo(
    () =>
      allowedIpsInput
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
    [allowedIpsInput]
  );
  const ipErrors = useMemo(() => {
    const bad = ips.filter((ip) => !IP_REGEX.test(ip));
    return bad.length ? `Invalid IP(s): ${bad.join(', ')}` : '';
  }, [ips]);

  const isEmailValid = EMAIL_REGEX.test(email);
  const isModulesValid = modules.length > 0;
  const creating = createStatus === 'loading';
  const canSubmit = isEmailValid && isModulesValid && !ipErrors && !creating;

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    dispatch(
      createApiUser({
        email,
        modules,
        buyerDetailAccess: buyerAllowed,
        allowedIps: ips
      })
    ).then((res) => {
      if (res.meta.requestStatus === 'fulfilled') {
        // reset UI; the list updates immediately via slice fulfilled handler
        setEmail('');
        setModules([]);
        setBuyerAllowed(false);
        setAllowedIpsInput('');
      }
    });
  };

  return (
    <Box p={3}>
      <Toolbar disableGutters sx={{ mb: 2, display: 'flex', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h5" fontWeight={600}>
            API Users
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add or Update new API user, reset their password or make user active or inactive
          </Typography>
        </Box>
        <Button variant="contained" onClick={() => dispatch(openCreateModal())}>
          + Add New API User
        </Button>
      </Toolbar>

      <Paper variant="outlined">
        <Grid container sx={{ px: 2, py: 1, borderBottom: 1, borderColor: 'divider', fontWeight: 600 }}>
          <Grid item xs={5}>
            User Details
          </Grid>
          <Grid item xs={3}>
            Password
          </Grid>
          <Grid item xs={2}>
            Status
          </Grid>
          <Grid item xs={2}>
            Action
          </Grid>
        </Grid>

        {listStatus === 'loading' && (
          <Box p={3} display="flex" alignItems="center" gap={1}>
            <CircularProgress size={20} />
            <Typography variant="body2">Loading users…</Typography>
          </Box>
        )}

        {listStatus === 'failed' && (
          <Box p={3}>
            <Typography variant="body2" color="error">
              {error || 'Failed to load users'}
            </Typography>
          </Box>
        )}

        {listStatus === 'succeeded' && empty && (
          <Box p={5} textAlign="center">
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              No active User
            </Typography>
            <Button variant="contained" onClick={() => dispatch(openCreateModal())}>
              + Add New API User
            </Button>
            <Paper sx={{ mt: 4, p: 2, bgcolor: 'warning.50' }} variant="outlined">
              <Stack spacing={0.5}>
                <Typography variant="body2">• To understand the API integration process click on API integration Process.</Typography>
                <Typography variant="body2">• To check out the API documentation click on API Documentation.</Typography>
                <Typography variant="body2">• Maximum of 25 users can be Active at a time.</Typography>
              </Stack>
            </Paper>
          </Box>
        )}

        {listStatus === 'succeeded' && !empty && (
          <Box>
            {listArray.map((u) => (
              <Grid key={u.id ?? u._id ?? u.email} container sx={{ px: 2, py: 1, borderTop: 1, borderColor: 'divider' }}>
                <Grid item xs={5}>
                  <Typography variant="body2" fontWeight={600}>
                    {u.email}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Modules: {Array.isArray(u.modules) ? u.modules.join(', ') : '-'}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Button size="small" variant="outlined">
                    Reset Password
                  </Button>
                </Grid>
                <Grid item xs={2}>
                  <Chip size="small" label={u.active ? 'Active' : 'Inactive'} color={u.active ? 'success' : 'default'} variant="outlined" />
                </Grid>
                <Grid item xs={2}>
                  <Stack direction="row" spacing={1}>
                    <Button size="small">Edit</Button>
                    <Button size="small" color="error">
                      Deactivate
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            ))}
          </Box>
        )}
      </Paper>

      {/* Create User Dialog */}
      <Dialog open={modalOpen} onClose={() => !creating && dispatch(closeCreateModal())} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Add New User</Typography>
          <IconButton aria-label="close" onClick={() => !creating && dispatch(closeCreateModal())}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent dividers>
          <Box component="form" id="create-user-form" onSubmit={submit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email ID"
                  placeholder="Enter mail ID"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={email.length > 0 && !EMAIL_REGEX.test(email)}
                  helperText={email.length > 0 && !EMAIL_REGEX.test(email) ? 'Enter a valid email' : ' '}
                />

                <FormControl sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Buyer Detail Access
                  </Typography>
                  <RadioGroup
                    row
                    value={buyerAllowed ? 'allowed' : 'notAllowed'}
                    onChange={(e) => setBuyerAllowed(e.target.value === 'allowed')}
                  >
                    <FormControlLabel value="allowed" control={<Radio />} label="Allowed" />
                    <FormControlLabel value="notAllowed" control={<Radio />} label="Not Allowed" />
                  </RadioGroup>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                {/* Use Autocomplete multiple to avoid Select’s string/array pitfalls */}
                <Autocomplete
                  multiple
                  options={DEFAULT_MODULES}
                  getOptionLabel={(opt) => opt.label}
                  value={selectedModuleOptions}
                  onChange={(_, newVals) => setModules(newVals.map((v) => v.key))}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => <Chip {...getTagProps({ index })} key={option.key} label={option.label} />)
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Modules to Access"
                      error={modules.length === 0}
                      helperText={modules.length === 0 ? 'Select at least one module' : ' '}
                    />
                  )}
                />

                <TextField
                  fullWidth
                  sx={{ mt: 2 }}
                  label="Allowed IPs"
                  placeholder="Add comma separated IPs"
                  value={allowedIpsInput}
                  onChange={(e) => setAllowedIpsInput(e.target.value)}
                  error={Boolean(ipErrors)}
                  helperText={ipErrors || ' '}
                />
              </Grid>

              <Grid item xs={12}>
                <Paper variant="outlined" sx={{ p: 1.5, bgcolor: 'warning.50' }}>
                  <Typography variant="body2" color="text.secondary">
                    To start using external APIs, enter an email id different from registered email id, and click “Create User”.
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => dispatch(closeCreateModal())} disabled={creating}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="create-user-form"
            variant="contained"
            disabled={!(EMAIL_REGEX.test(email) && modules.length > 0 && !ipErrors) || creating}
            startIcon={creating ? <CircularProgress size={18} /> : null}
          >
            Create User
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
