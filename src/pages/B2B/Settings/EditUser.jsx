import React, { useMemo, useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Box,
  Typography,
  Grid,
  Chip,
  Button,
  Divider,
  Paper,
  IconButton,
  Collapse,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  CircularProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useDispatch, useSelector } from 'react-redux';
import {
  addUser,
  resetAddUser,
  selectAddUserLoading,
  selectAddUserError,
  selectAddUserSuccess,
  fetchDefaultPermissions,
  selectDefaultPermissions,
  selectPermissionsLoading
} from '../../../api/newuser/usersSlice';

const ACCOUNT_TYPE_ENUM = ['domestic', 'cargo'];

export default function EditUserDialog() {
  const [open, setOpen] = useState(true);

  // New form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [percentage, setPercentage] = useState('');
  const [fixedAmount, setFixedAmount] = useState('');

  const [role, setRole] = useState('Admin');
  const [accounts, setAccounts] = useState(['Domestic', 'Cargo']);

  const [expandedGroups, setExpandedGroups] = useState({});
  const [selectedPermissions, setSelectedPermissions] = useState({});
  const [expandAll, setExpandAll] = useState(false);

  const dispatch = useDispatch();
  const loading = useSelector(selectAddUserLoading);
  const error = useSelector(selectAddUserError);
  const success = useSelector(selectAddUserSuccess);
  const defaultPermissions = useSelector(selectDefaultPermissions);
  const permissionsLoading = useSelector(selectPermissionsLoading);

  useEffect(() => {
    dispatch(fetchDefaultPermissions());
  }, [dispatch]);

  useEffect(() => {
    if (defaultPermissions && defaultPermissions.length > 0) {
      const initialExpanded = {};
      const initialSelected = {};
      defaultPermissions.forEach((group) => {
        initialExpanded[group.groupName] = false;
        initialSelected[group.groupName] = {};
        Object.keys(group.actions).forEach((actionKey) => {
          initialSelected[group.groupName][actionKey] = false;
        });
      });
      setExpandedGroups(initialExpanded);
      setSelectedPermissions(initialSelected);
    }
  }, [defaultPermissions]);

  const handleClose = () => {
    setOpen(false);
    dispatch(resetAddUser());
  };

  const handleDeleteChip = (chipToDelete) => {
    setAccounts((chips) => chips.filter((chip) => chip !== chipToDelete));
  };

  const handleToggleGroup = (groupName) => {
    setExpandedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const handleToggleExpandAll = () => {
    const newExpandAll = !expandAll;
    setExpandAll(newExpandAll);
    const allExpanded = {};
    Object.keys(expandedGroups).forEach((key) => {
      allExpanded[key] = newExpandAll;
    });
    setExpandedGroups(allExpanded);
  };

  const handlePermissionChange = (groupName, actionKey) => {
    setSelectedPermissions((prev) => ({
      ...prev,
      [groupName]: {
        ...prev[groupName],
        [actionKey]: !prev[groupName]?.[actionKey]
      }
    }));
  };

  const handleGroupSelectAll = (groupName) => {
    const group = defaultPermissions.find((g) => g.groupName === groupName);
    if (!group) return;
    const allSelected = Object.keys(group.actions).every((key) => selectedPermissions[groupName]?.[key]);
    const newSelections = {};
    Object.keys(group.actions).forEach((actionKey) => {
      newSelections[actionKey] = !allSelected;
    });
    setSelectedPermissions((prev) => ({
      ...prev,
      [groupName]: newSelections
    }));
  };

  const buildPermissionsPayload = () => {
    const permissions = [];
    Object.keys(selectedPermissions).forEach((groupName) => {
      const actions = {};
      Object.keys(selectedPermissions[groupName]).forEach((actionKey) => {
        if (selectedPermissions[groupName][actionKey]) {
          actions[actionKey.toLowerCase()] = true;
        }
      });
      if (Object.keys(actions).length > 0) {
        permissions.push({ groupName, actions });
      }
    });
    return permissions;
  };

  const toEnumAccountTypes = (list) => {
    const lowered = list.map((s) => String(s).toLowerCase());
    const mapped = lowered
      .map((s) => {
        if (s.includes('domestic')) return 'domestic';
        if (s.includes('cargo')) return 'cargo';
        return null;
      })
      .filter(Boolean);
    return Array.from(new Set(mapped)).filter((x) => ACCOUNT_TYPE_ENUM.includes(x));
  };

  const isFormValid = () => {
    const hasPermissions = Object.values(selectedPermissions).some((group) => Object.values(group).some((selected) => selected === true));
    return (
      firstName &&
      lastName &&
      mobile &&
      email &&
      password &&
      password.length >= 6 &&
      toEnumAccountTypes(accounts).length > 0 &&
      hasPermissions
    );
  };

  const onSubmit = async () => {
    const payload = {
      first_name: firstName,
      last_name: lastName,
      user_name: email ? email.split('@')[0] : mobile,
      mobile_number: mobile,
      email,
      password,
      role,
      company_name: companyName,
      address,
      city,
      state,
      pincode,
      aadhaar_number: aadhaarNumber,
      pan_number: panNumber,
      accountPermission: {
        account_type: toEnumAccountTypes(accounts),
        permissions: buildPermissionsPayload()
      }
    };
    await dispatch(addUser(payload));
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      sx={{ '& .MuiDialog-paper': { borderRadius: '10px', padding: '10px' } }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Edit User</DialogTitle>
        <IconButton aria-label="close" onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent>
        <Box p={2}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                First Name
              </Typography>
              <TextField
                placeholder="Enter First Name"
                fullWidth
                size="small"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Last Name
              </Typography>
              <TextField
                placeholder="Enter Last Name"
                fullWidth
                size="small"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Email
              </Typography>
              <TextField placeholder="Enter Email" fullWidth size="small" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Mobile Number
              </Typography>
              <TextField
                placeholder="Enter Mobile Number"
                fullWidth
                size="small"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Password
              </Typography>
              <TextField
                placeholder="Enter Password"
                fullWidth
                size="small"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Company Name
              </Typography>
              <TextField
                placeholder="Enter Company Name"
                fullWidth
                size="small"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography fontWeight="bold" mb={0.5}>
                Address
              </Typography>
              <TextField
                placeholder="Enter Address"
                fullWidth
                size="small"
                multiline
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                City
              </Typography>
              <TextField placeholder="Enter City" fullWidth size="small" value={city} onChange={(e) => setCity(e.target.value)} />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                State
              </Typography>
              <TextField placeholder="Enter State" fullWidth size="small" value={state} onChange={(e) => setState(e.target.value)} />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Pincode
              </Typography>
              <TextField placeholder="Enter Pincode" fullWidth size="small" value={pincode} onChange={(e) => setPincode(e.target.value)} />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Aadhaar Number
              </Typography>
              <TextField
                placeholder="Enter Aadhaar Number"
                fullWidth
                size="small"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight="bold" mb={0.5}>
                Pan Number
              </Typography>
              <TextField
                placeholder="Enter PAN Number"
                fullWidth
                size="small"
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value)}
              />
            </Grid>
          </Grid>

          <Typography fontWeight="bold" mt={2} mb={0.5}>
            Domestic
          </Typography>
          <Box display="flex" gap={2}>
            <Box flex={1}>
              <Typography fontWeight="bold" mb={0.5}>
                Percentage %
              </Typography>
              <TextField
                placeholder="Enter percentage"
                fullWidth
                size="small"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
              />
            </Box>
            <Box flex={1}>
              <Typography fontWeight="bold" mb={0.5}>
                Fixed Amount
              </Typography>
              <TextField
                placeholder="Enter fixed amount"
                fullWidth
                size="small"
                value={fixedAmount}
                onChange={(e) => setFixedAmount(e.target.value)}
              />
            </Box>
          </Box>
        </Box>

        {/* Account Permission chips */}
        <Typography variant="caption" fontWeight="bold">
          Account Permission
        </Typography>
        <Paper
          variant="outlined"
          sx={{
            p: 1,
            minHeight: 60,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            mb: 2
          }}
        >
          {accounts.map((acc, index) => (
            <Chip
              key={index}
              label={acc}
              onDelete={() => handleDeleteChip(acc)}
              sx={{ borderRadius: '5px', color: '#9C43DD', backgroundColor: '#e9e2edc4' }}
            />
          ))}
        </Paper>

        {/* Role Permissions Section (TWO COLUMN DYNAMIC) */}
        <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #d3d3d3' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Role Permissions
            </Typography>
            <Button
              size="small"
              startIcon={expandAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              onClick={handleToggleExpandAll}
              sx={{ textTransform: 'none' }}
            >
              {expandAll ? 'Collapse All' : 'Expand All'}
            </Button>
          </Box>

          {permissionsLoading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : (
            <List sx={{ width: '100%' }}>
              <Grid container spacing={2}>
                {defaultPermissions &&
                  defaultPermissions.map((group, index) => {
                    const groupActions = Object.keys(group.actions);
                    const allSelected = groupActions.every((key) => selectedPermissions[group.groupName]?.[key]);
                    const someSelected = groupActions.some((key) => selectedPermissions[group.groupName]?.[key]);
                    const isIndeterminate = someSelected && !allSelected;

                    return (
                      <Grid item xs={12} sm={6} key={group.groupName}>
                        <Box sx={{ mb: 1 }}>
                          <ListItem
                            sx={{
                              border: '1px solid #e0e0e0',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              bgcolor: '#f9f9f9',
                              '&:hover': { bgcolor: '#f0f0f0' },
                              pl: 2,
                              pr: 2
                            }}
                          >
                            <Box display="flex" alignItems="center" width="100%">
                              <IconButton size="small" sx={{ mr: 1 }} onClick={() => handleToggleGroup(group.groupName)}>
                                {expandedGroups[group.groupName] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                              </IconButton>
                              <Checkbox
                                checked={allSelected}
                                indeterminate={isIndeterminate}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleGroupSelectAll(group.groupName);
                                }}
                                sx={{ mr: 1 }}
                              />
                              <Typography
                                sx={{
                                  textTransform: 'capitalize',
                                  fontWeight: 500,
                                  cursor: 'pointer'
                                }}
                                onClick={() => handleToggleGroup(group.groupName)}
                              >
                                {group.groupName}
                              </Typography>
                            </Box>
                          </ListItem>

                          <Collapse in={expandedGroups[group.groupName]} timeout="auto" unmountOnExit>
                            <Box sx={{ pl: 8, pt: 1, pb: 1 }}>
                              {Object.entries(group.actions).map(([actionKey, actionLabel]) => (
                                <FormControlLabel
                                  key={actionKey}
                                  control={
                                    <Checkbox
                                      checked={selectedPermissions[group.groupName]?.[actionKey] || false}
                                      onChange={() => handlePermissionChange(group.groupName, actionKey)}
                                    />
                                  }
                                  label={
                                    <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                                      {actionLabel}
                                    </Typography>
                                  }
                                  sx={{ display: 'block', mb: 0.5 }}
                                />
                              ))}
                            </Box>
                          </Collapse>
                        </Box>
                      </Grid>
                    );
                  })}
              </Grid>
            </List>
          )}
        </Paper>

        {/* Feedback */}
        {error && (
          <Typography color="error" mt={1}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography color="success.main" mt={1}>
            User created successfully
          </Typography>
        )}

        <Divider sx={{ my: 2 }} />
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="contained" onClick={onSubmit} disabled={loading || !isFormValid()}>
            {loading ? 'Creating...' : 'Create User'}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
