import React, { useEffect, useState, useMemo } from "react";
import {
  Box, Typography, TextField, Button, Select, MenuItem,
  TableContainer, Paper, Table, TableHead, TableCell, TableRow,
  TableBody, InputAdornment
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch, useSelector } from "react-redux";
import { fetchPickupLocations, clearPickupState } from "../../../store/settings/pickupLocation/pickupLocationSlice";

import AddPickupLocationDialog from "./Pickup/AddPickupLocationDialog";
import EditPickupLocationDialog from "./Pickup/EditPickupLocation";

export default function PickupLocationsB2B() {
  const dispatch = useDispatch();
  const { locations, loading, error } = useSelector((state) => state.pickup);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  // 🔄 Fetch pickup locations on mount
  useEffect(() => {
    dispatch(fetchPickupLocations());

    // Optional cleanup when leaving page
    return () => dispatch(clearPickupState());
  }, [dispatch]);

  // 🔍 Filter + Search logic
  const filteredLocations = useMemo(() => {
    return locations
      ?.filter((loc) => {
        const matchesSearch =
          loc.business_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          loc.city?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus =
          statusFilter === "" || (statusFilter === "Active" && loc.isDeleted === false) || (statusFilter === "Inactive" && loc.isDeleted === true);

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // optional: latest first
  }, [locations, searchQuery, statusFilter]);

  return (
    <Box sx={{ p: 3, bgcolor: "#fff", borderRadius: 2, boxShadow: 1 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h6" fontWeight="bold">Pickup Locations</Typography>
        <Button
          variant="contained"
          onClick={() => setOpen(true)}
          sx={{ borderRadius: "8px", textTransform: "none" }}
        >
          Add New Pickup Location
        </Button>
      </Box>

      {/* Add Dialog */}
      <AddPickupLocationDialog open={open} onClose={() => setOpen(false)} />

      {/* Search + Filter */}
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField
          variant="outlined"
          placeholder="Search by pickup location or city"
          size="small"
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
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

      {/* Table */}
      <TableContainer component={Paper} sx={{ border: "1px solid #eee" }}>
        <Table>
          <TableHead sx={{ bgcolor: "#f9fafb" }}>
            <TableRow>
              <TableCell>PICKUP LOCATION</TableCell>
              <TableCell>CREATED ON</TableCell>
              <TableCell>STATUS</TableCell>
              <TableCell>CITY</TableCell>
              <TableCell>STATE</TableCell>
              <TableCell>Edit</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  ⏳ Loading pickup locations...
                </TableCell>
              </TableRow>
            )}

            {error && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: "red" }}>
                  ❌ {error}
                </TableCell>
              </TableRow>
            )}

            {!loading && !error && filteredLocations?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No pickup locations found.
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              !error &&
              filteredLocations?.map((row, i) => (
                <TableRow key={i} hover>
                  <TableCell>{row.business_name}</TableCell>
                  <TableCell>
                    {new Date(row.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
  <Box
    sx={{
      display: "inline-block",
      px: 1.5,
      py: 0.5,
      bgcolor: row.status === 1 ? "#ecfdf5" : "#fee2e2",
      color: row.status === 1 ? "#059669" : "#dc2626",
      borderRadius: "12px",
      fontSize: "0.8rem",
      fontWeight: 500,
    }}
  >
    {row.status === 1 ? "Active" : "Inactive"}
  </Box>
</TableCell>

                  <TableCell>{row.city}</TableCell>
                  <TableCell>{row.state}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      startIcon={<EditIcon fontSize="small" />}
                      onClick={() => {
                        setSelectedRow(row);
                        setEditOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Dialog */}
      {selectedRow && (
        <EditPickupLocationDialog
          open={editOpen}
          onClose={() => setEditOpen(false)}
          rowData={selectedRow}
        />
      )}
    </Box>
  );
}