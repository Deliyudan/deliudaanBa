import React, { useState } from 'react';
import {
  Box,Typography,Button,Tabs,Tab,TextField,
  Paper,TableContainer,Table,TableHead,TableBody, TableRow,TableCell,
  TableSortLabel,TablePagination,Link as MuiLink,IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { visuallyHidden } from '@mui/utils';

// Helper function to create mock data.
function createData(claimId, raisedOn, status, shipments) {
  return { claimId, raisedOn, status, shipments };
}

// Mock data to match the image
const mockData = [
  createData('Yg1Dj4IVAyyNWbIY', '26 Aug, 2025', 'Closed', 1),
];

// Main Claims component
const Claims = () => {
  // State for the active tab (0 for Open, 1 for Closed)
  const [tabValue, setTabValue] = useState(1); // Set to 1 to show the 'Closed' tab initially
  
  // State for pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  
  // State for search input
  const [searchTerm, setSearchTerm] = useState('');

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0); // Reset page when switching tabs
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#f5f7f9', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      {/* Header Section */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Claims
          </Typography>
          <MuiLink href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#666' }}>
            <HelpOutlineIcon sx={{ mr: '4px', fontSize: '1rem' }} />
            Learn More
          </MuiLink>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            textTransform: 'none',
            borderRadius: '8px',
            bgcolor: '#4a148c',
            '&:hover': {
              bgcolor: '#6a1b9a',
            }
          }}
          // Placeholder for navigation, as react-router-dom is not available
          onClick={() => console.log('New Claim button clicked')}
        >
          New Claim
        </Button>
      </Box>

      {/* Tabs and Search Section */}
      <Box sx={{ mb: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            '& .MuiTabs-indicator': {
              bgcolor: '#4a148c'
            },
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 'bold',
              color: 'grey.600',
              '&.Mui-selected': {
                color: '#4a148c',
              }
            }
          }}
        >
          <Tab label="Open" />
          <Tab
            label={
              <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                Closed
                <Box
                  sx={{
                    ml: 1,
                    px: 1,
                    py: 0.5,
                    bgcolor: '#4a148c',
                    color: 'white',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 'normal',
                  }}
                >
                  {mockData.filter(d => d.status === 'Closed').length}
                </Box>
              </Box>
            }
          />
        </Tabs>
        <Box sx={{ mt: 2, maxWidth: '400px' }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search by Claim ID"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
                bgcolor: 'white',
              }
            }}
          />
        </Box>
      </Box>

      {/* Main Table Section */}
      <Paper elevation={0} sx={{ borderRadius: '8px' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f0f2f4' }}>
                <TableCell sx={{ borderBottom: 'none', fontWeight: 'bold' }}>CLAIM ID</TableCell>
                <TableCell sx={{ borderBottom: 'none', fontWeight: 'bold' }}>
                  <TableSortLabel active direction="asc">
                    RAISED ON
                    <Box component="span" sx={visuallyHidden}>
                      { 'sorted ascending' }
                    </Box>
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ borderBottom: 'none', fontWeight: 'bold' }}>
                  <TableSortLabel>
                    STATUS
                    <Box component="span" sx={visuallyHidden}>
                      { 'sorted ascending' }
                    </Box>
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ borderBottom: 'none', fontWeight: 'bold' }}>NUMBER OF SHIPMENTS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockData.length > 0 ? (
                mockData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                  <TableRow key={row.claimId}>
                    <TableCell>
                      <MuiLink href="#" underline="hover">
                        {row.claimId}
                      </MuiLink>
                    </TableCell>
                    <TableCell>{row.raisedOn}</TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          display: 'inline-block',
                          px: 1,
                          py: 0.5,
                          borderRadius: '999px',
                          bgcolor: row.status === 'Closed' ? '#e0f2f1' : '#fff3e0',
                          color: row.status === 'Closed' ? '#2e7d32' : '#ff9800',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          textTransform: 'uppercase',
                        }}
                      >
                        {row.status}
                      </Box>
                    </TableCell>
                    <TableCell>{row.shipments}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} sx={{ textAlign: 'center', py: 8 }}>
                    {/* The image shows an empty table */}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
      {/* Pagination Section */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Showing 1 - 1 of 1
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Show
            </Typography>
            <TextField
              size="small"
              select
              value={rowsPerPage}
              onChange={handleChangeRowsPerPage}
              sx={{
                width: '80px',
                '& .MuiSelect-select': {
                  py: '4px',
                }
              }}
            >
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
            </TextField>
            <Typography variant="body2" color="text.secondary">
              per page
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton size="small" disabled>
              <ChevronLeftIcon />
            </IconButton>
            <TextField
              size="small"
              variant="outlined"
              defaultValue={1}
              inputProps={{
                type: 'number',
                min: 1,
                style: {
                  width: '40px',
                  textAlign: 'center',
                  padding: '4px',
                  borderRadius: '4px',
                },
              }}
            />
            <IconButton size="small" disabled>
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

     
    </Box>
  );
};

export default Claims;
