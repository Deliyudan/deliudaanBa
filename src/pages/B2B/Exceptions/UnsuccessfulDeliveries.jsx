import React from 'react';
import {
  Box, Typography, Button, IconButton, TextField, InputAdornment, MenuItem, Stack,
  Paper, Fab,
} from '@mui/material';
import { Download, Add, Search, ChevronLeft, ChevronRight, HelpOutline, } from '@mui/icons-material';
import { useState } from 'react';
import BulkActionsDialog from './CreateBulkActions';
const UnsuccessfulDeliveriesPage = () => {

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#f5f5f5', minHeight: '100vh', position: 'relative' }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          All Unsuccessful Deliveries & Pickups
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            sx={{ textTransform: 'none', color: '#666', borderColor: '#e0e0e0' }}
          >
            Download CSV
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleClickOpen}
            sx={{ textTransform: 'none', bgcolor: '#42a5f5', '&:hover': { bgcolor: '#1e88e5' } }}
          >

            Create Bulk Actions
          </Button>
        </Stack>
        <BulkActionsDialog open={open} handleClose={handleClose} />
      </Box>

      {/* Filters and Search */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          alignItems: 'center',
          mb: 4,
        }}
      >
        <TextField
          variant="outlined"
          placeholder="Search by order ID / AWB Number"
          size="small"
          sx={{ flexGrow: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          value="actionable"
          size="small"
          sx={{ width: 250 }}
        >
          <MenuItem value="actionable">Show Only Actionable Items</MenuItem>
          <MenuItem value="all">Show All Items</MenuItem>
        </TextField>
        <TextField
          select
          value="all"
          size="small"
          sx={{ width: 150 }}
        >
          <MenuItem value="all">Payment Mode</MenuItem>
          <MenuItem value="cod">COD</MenuItem>
          <MenuItem value="prepaid">Prepaid</MenuItem>
        </TextField>
      </Box>

      {/* Table & Empty State */}
      <Paper
        variant="outlined"
        sx={{
          p: 2,
          minHeight: 400,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          component="div"
          sx={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 2fr 1fr 1fr',
            gap: '16px',
            p: '8px 16px',
            borderBottom: '1px solid #e0e0e0',
            bgcolor: '#fafafa',
            borderRadius: '4px 4px 0 0',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            ORDER ID AND AWB
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            EXCEPTION TYPE
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            ORDER TYPE
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            PICKUP & DELIVERY ADDRESS
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            LAST UPDATE
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            PAYMENT MODE
          </Typography>
        </Box>
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{ flexGrow: 1, p: 4, width: '100%' }}
        >
          <Typography variant="body1" color="text.secondary">
            No Records Found
          </Typography>
        </Stack>
      </Paper>

      {/* Pagination */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 2,
          p: 1,
          bgcolor: '#fff',
          border: '1px solid #e0e0e0',
          borderRadius: 1,
        }}
      >
        <Typography variant="body2" sx={{ color: '#666' }}>
          Showing 1 - 0 of 0
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2" sx={{ color: '#666' }}>
            Show
          </Typography>
          <TextField select value="50" size="small" sx={{ width: 80 }}>
            <MenuItem value="10">10</MenuItem>
            <MenuItem value="25">25</MenuItem>
            <MenuItem value="50">50</MenuItem>
          </TextField>
          <Typography variant="body2" sx={{ color: '#666' }}>
            per page
          </Typography>
          <IconButton size="small" disabled>
            <ChevronLeft />
          </IconButton>
          <IconButton size="small" disabled>
            <ChevronRight />
          </IconButton>
          <Typography variant="body2" sx={{ color: '#666' }}>
            Go to Page
          </Typography>
          <TextField
            variant="outlined"
            size="small"
            value=""
            sx={{ width: 60 }}
          />
        </Stack>
      </Box>


    </Box>
  );
};

export default UnsuccessfulDeliveriesPage;