
import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableCell,
  TableRow,
  TableBody,
  InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';

import { fetchPickupLocations, clearPickupState } from '../../store/settings/pickupLocation/pickupLocationSlice';
import { deletePickupLocation } from '../../store/settings/pickupLocation/pickupLocationDeleteSlice';

import AddPickupLocationDialog from './Pickup/AddPickupLocationDialog';
import EditPickupLocationDialog from './Pickup/EditPickupLocation';

export default function PickupLocations() {
  const dispatch = useDispatch();

  // ✅ FIXED SELECTOR
  const { locations, loading, error } = useSelector((state) => state.pickupLocations);
  const deleteState = useSelector((state) => state.pickupLocationDelete);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  useEffect(() => {
    dispatch(fetchPickupLocations());
    return () => dispatch(clearPickupState());
  }, [dispatch]);

  const filteredLocations = useMemo(() => {
    return (locations || [])
      .filter((loc) => {
        const q = searchQuery.trim().toLowerCase();

        const matchesSearch = !q || loc.business_name?.toLowerCase().includes(q) || loc.city?.toLowerCase().includes(q);

        const isActive = loc.isDeleted === false || String(loc.status).toLowerCase() === 'active';

        const matchesStatus = statusFilter === '' || (statusFilter === 'Active' && isActive) || (statusFilter === 'Inactive' && !isActive);

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [locations, searchQuery, statusFilter]);

  const handleDelete = async (id) => {
    try {
      await dispatch(deletePickupLocation(id)).unwrap();
      dispatch(fetchPickupLocations());
    } catch (err) {
      alert(err?.message || 'Delete failed');
    }
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#fff', borderRadius: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          Pickup Locations
        </Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add New Pickup Location
        </Button>
      </Box>

      <AddPickupLocationDialog open={open} onClose={() => setOpen(false)} />

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by pickup location or city"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
        />

        <Select
          size="small"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          displayEmpty
          IconComponent={ExpandMoreIcon}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">Status</MenuItem>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </Select>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Warehouse</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Created On</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Pincode</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  Loading pickup locations...
                </TableCell>
              </TableRow>
            )}

            {!loading && !error && filteredLocations.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No pickup locations found.
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              filteredLocations.map((row) => {
                const isActive = row.isDeleted === false || String(row.status).toLowerCase() === 'active';

                return (
                  <TableRow key={row._id}>
                    <TableCell>{row.business_name}</TableCell>
                    <TableCell>{row.contact_person}</TableCell>
                    <TableCell>{row.address}</TableCell>
                    <TableCell>{new Date(row.createdAt).toLocaleDateString('en-IN')}</TableCell>
                    <TableCell>{isActive ? 'Active' : 'Inactive'}</TableCell>
                    <TableCell>{row.city}</TableCell>
                    <TableCell>{row.pincode}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => {
                          setSelectedRow(row);
                          setEditOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button size="small" color="error" onClick={() => handleDelete(row._id)} disabled={deleteState.deleting}>
                        <DeleteIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>

      {selectedRow && <EditPickupLocationDialog open={editOpen} onClose={() => setEditOpen(false)} rowData={selectedRow} />}
    </Box>
  );
}
