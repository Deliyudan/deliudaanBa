import React from 'react';
import {
  Box,
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  InputAdornment,
  IconButton,
  Button
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useNavigate } from 'react-router-dom';

export default function EwayTablePage() {
  // Table headers
  const navigate = useNavigate();
  const headers = ['LRN & BOX COUNT', 'PDD', 'ORIGIN & DESTINATION', 'LAST UPDATE', 'STATUS', 'AGING (DAYS)'];

  const handleClick = () => {
    // You would implement navigation logic here
    navigate('/b2b/ndr/e-way-upload'); // fixed route
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        fontFamily: 'Inter, sans-serif',
        p: 2,
        backgroundColor: '#fff'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            E-way Bill Required
          </Typography>
          <Typography variant="body2" sx={{ ml: 2, color: '#3f51b5' }}>
            Learn More
          </Typography>
        </Box>
        <Box>
          <Button variant="contained" onClick={handleClick}>
            Bulk update invoices/EWB
          </Button>
        </Box>
      </Box>
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <TextField
          id="search-lrn"
          placeholder="Search by LRN"
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
          sx={{ mb: 2, width: { xs: '100%', sm: '40%' } }}
        />

        <Paper
          elevation={1}
          sx={{
            flexGrow: 1,
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <TableContainer>
            <Table stickyHeader aria-label="damages table">
              <TableHead>
                <TableRow>
                  {headers.map((header) => (
                    <TableCell key={header} sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                      {header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={headers.length} sx={{ textAlign: 'center', py: 10 }}>
                    <Typography variant="body1" color="text.secondary">
                      No Records Found
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          mt: 2,
          p: 1,
          borderTop: '1px solid #e0e0e0',
          backgroundColor: '#fff'
        }}
      >
        <Typography variant="body2" sx={{ mr: 2 }}>
          Showing 1 - 0 of 0
        </Typography>
        <Typography variant="body2" sx={{ mr: 1 }}>
          Show
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 'bold', mr: 1 }}>
          100
        </Typography>
        <Typography variant="body2" sx={{ mr: 2 }}>
          per page
        </Typography>
        <Typography variant="body2" sx={{ mr: 2 }}>
          Go to Page
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton size="small">
            <ArrowBackIosIcon fontSize="small" />
          </IconButton>
          <Typography variant="body2" sx={{ mx: 1 }}>
            x
          </Typography>
          <IconButton size="small">
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
