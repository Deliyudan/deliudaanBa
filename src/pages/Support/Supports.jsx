// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Tabs,
//   Tab,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Dialog,
//   DialogContent
// } from '@mui/material';
// import RaiseTicket from './RaiseTicket';
// import { useNavigate } from 'react-router-dom';
// export default function SupportPage() {
//   const navigate = useNavigate();
//   const [tab, setTab] = useState(0);
//   const [openDialog, setOpenDialog] = useState(false);

//   const handleChange = (event, newValue) => {
//     setTab(newValue);
//   };

//   const rows = [
//     {
//       id: 'J1753184137303906',
//       raisedBy: 'yedeshwari72@gmail.com',
//       category: 'Tech Support\nAPI / Plugin integration',
//       created: '22 Jul, 2025\n5:05 pm',
//       updated: '16 Aug, 2025\n7:05 pm'
//     },
//     {
//       id: 'J1749457402598092',
//       raisedBy: 'yedeshwari72@gmail.com',
//       category: 'Cancel delivery / pickup',
//       created: '9 Jun, 2025\n1:53 pm',
//       updated: '9 Jun, 2025\n1:53 pm'
//     },
//     {
//       id: 'J1748864426152369',
//       raisedBy: 'yedeshwari72@gmail.com',
//       category: 'Tech Support\nAPI / Plugin integration',
//       created: '2 Jun, 2025\n5:10 pm',
//       updated: '2 Jun, 2025\n5:10 pm'
//     }
//   ];

//   return (
//     <Box p={3} sx={{ background: '#fff', minHeight: '100vh' }}>
//       {/* Header */}
//       <Box display="flex" justifyContent="space-between" alignItems="center">
//         <Box sx={{ display: 'flex', gap: 8 }}>
//           <Typography variant="h3" fontWeight="bold">
//             Support
//           </Typography>
//           <Box sx={{ display: 'flex', gap: 4 }}>
//             <Typography variant="h6">info@evargoservices.com</Typography>
//             <Typography variant="h6">+91 9653333080</Typography>
//           </Box>
//         </Box>

//         <Button
//           variant="contained"
//           sx={{
//             background: '#000',
//             borderRadius: '8px',
//             textTransform: 'none',
//             '&:hover': { background: '#333' }
//           }}
//           onClick={() => setOpenDialog(true)} // open dialog
//         >
//           + Raise a ticket
//         </Button>
//       </Box>

//       {/* Tabs */}
//       <Box mt={2}>
//         <Tabs
//           value={tab}
//           onChange={handleChange}
//           textColor="primary"
//           indicatorColor="primary"
//           sx={{
//             '& .MuiTab-root': { textTransform: 'none', fontWeight: 500 }
//           }}
//         >
//           <Tab label="Open" />
//           <Tab label="Resolved" />
//           <Tab label="Closed" />
//         </Tabs>
//       </Box>

//       <Typography variant="body2" color="textSecondary" mt={2} sx={{ fontSize: '14px' }}>
//         Below tickets are currently being reviewed by our client support agent.
//       </Typography>

//       {/* Search Filter */}
//       <Box mt={2} display="flex" gap={2} alignItems="center">
//         <TextField select size="small" value="Ticket ID" sx={{ width: '150px' }} SelectProps={{ native: true }}>
//           <option>Ticket ID</option>
//           <option>AWS</option>
//         </TextField>
//         <TextField placeholder="Search ticket ID" size="small" sx={{ flex: 1 }} />
//       </Box>

//       {/* Table */}
//       <Paper
//         sx={{
//           mt: 3,
//           border: '1px solid #eee',
//           boxShadow: 'none'
//         }}
//       >
//         <TableContainer>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ fontWeight: 600 }}>TICKET ID & AWB</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>RAISED BY</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>CATEGORY - SUB CATEGORY</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>TICKET CREATED</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>LAST UPDATE</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {rows.map((row, i) => (
//                 <TableRow key={i}>
//                   <TableCell>
//                     <Typography
//                       component="a"
//                       href="#"
//                       sx={{
//                         color: '#1976d2',
//                         textDecoration: 'none',
//                         fontWeight: 500,
//                         cursor: 'pointer'
//                       }}
//                       onClick={() => navigate(`/support/${row.id}`)}
//                     >
//                       {row.id}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>{row.raisedBy}</TableCell>
//                   <TableCell sx={{ whiteSpace: 'pre-line' }}>{row.category}</TableCell>
//                   <TableCell sx={{ whiteSpace: 'pre-line' }}>{row.created}</TableCell>
//                   <TableCell sx={{ whiteSpace: 'pre-line' }}>{row.updated}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Paper>

//       {/* Footer Pagination */}
//       <Box mt={2} display="flex" justifyContent="space-between" alignItems="center" color="text.secondary" fontSize="14px">
//         <Typography>Showing 1 - 3 of 3</Typography>
//         <Typography>Show 30+ per page</Typography>
//       </Box>

//       {/* Raise Ticket Dialog */}
//       <Dialog
//         open={openDialog}
//         onClose={() => setOpenDialog(false)}
//         fullWidth
//         maxWidth="sm" // make it compact
//         scroll="paper" // enables internal scrolling
//         PaperProps={{
//           sx: {
//             borderRadius: '12px',
//             maxWidth: 500,
//             maxHeight: '80vh' // restrict height
//           }
//         }}
//       >
//         <DialogContent sx={{ p: 0 }}>
//           <RaiseTicket onClose={() => setOpenDialog(false)} />
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// }

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogContent,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Chip,
  Pagination
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import RaiseTicket from './RaiseTicket';
import {
  fetchTickets,
  fetchTicketStats,
  setFilters,
  setPage,
  selectTickets,
  selectTicketStats,
  selectPagination,
  selectLoading,
  selectFilters,
  clearSuccessMessage,
  selectSuccessMessage,
  selectTicketError,
  clearError
} from '../../api/support/supportTicketSlice';

export default function SupportPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const tickets = useSelector(selectTickets);
  const stats = useSelector(selectTicketStats);
  const pagination = useSelector(selectPagination);
  const loading = useSelector(selectLoading);
  const filters = useSelector(selectFilters);
  const successMessage = useSelector(selectSuccessMessage);
  const error = useSelector(selectTicketError);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const statusMap = ['Open', 'Resolved', 'Closed'];

  useEffect(() => {
    dispatch(fetchTicketStats());
    fetchTicketsWithFilters();
  }, [dispatch]);

  useEffect(() => {
    fetchTicketsWithFilters();
  }, [filters.status, filters.search, pagination.page]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        dispatch(clearSuccessMessage());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const fetchTicketsWithFilters = () => {
    dispatch(fetchTickets({
      page: pagination.page,
      limit: pagination.limit,
      status: filters.status,
      search: filters.search
    }));
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    dispatch(setFilters({ status: statusMap[newValue] || '' }));
  };

  const handleSearchChange = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleSearchTypeChange = (e) => {
    dispatch(setFilters({ searchType: e.target.value }));
  };

  const handlePageChange = (event, value) => {
    dispatch(setPage(value));
    fetchTicketsWithFilters();
  };

  const handleCreateTicketSuccess = () => {
    setOpenDialog(false);
    dispatch(fetchTicketStats());
    fetchTicketsWithFilters();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'warning';
      case 'Resolved': return 'success';
      case 'Closed': return 'error';
      default: return 'default';
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) + '\n' + date.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return 'Invalid date';
    }
  };

  return (
    <Box p={3} sx={{ background: '#fff', minHeight: '100vh' }}>
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => dispatch(clearSuccessMessage())}>
          {successMessage}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearError())}>
          {typeof error === 'string' ? error : JSON.stringify(error)}
        </Alert>
      )}

      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box sx={{ display: 'flex', gap: 8 }}>
          <Typography variant="h3" fontWeight="bold">
            Support
          </Typography>
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Typography variant="h6">info@evargoservices.com</Typography>
            <Typography variant="h6">+91 9653333080</Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          sx={{
            background: '#000',
            borderRadius: '8px',
            textTransform: 'none',
            '&:hover': { background: '#333' }
          }}
          onClick={() => setOpenDialog(true)}
        >
          + Raise a ticket
        </Button>
      </Box>

      <Box display="flex" gap={3} mt={3} mb={2}>
        <Paper sx={{ p: 2, minWidth: 120, textAlign: 'center' }}>
          <Typography variant="h6" color="warning.main">{stats.open || 0}</Typography>
          <Typography variant="body2">Open Tickets</Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 120, textAlign: 'center' }}>
          <Typography variant="h6" color="success.main">{stats.resolved || 0}</Typography>
          <Typography variant="body2">Resolved</Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 120, textAlign: 'center' }}>
          <Typography variant="h6" color="error.main">{stats.closed || 0}</Typography>
          <Typography variant="body2">Closed</Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 120, textAlign: 'center' }}>
          <Typography variant="h6" color="primary.main">{stats.total || 0}</Typography>
          <Typography variant="body2">Total Tickets</Typography>
        </Paper>
      </Box>

      <Box mt={2}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 500 } }}
        >
          <Tab label="Open" />
          <Tab label="Resolved" />
          <Tab label="Closed" />
          <Tab label="All" />
        </Tabs>
      </Box>

      <Typography variant="body2" color="textSecondary" mt={2} sx={{ fontSize: '14px' }}>
        Below tickets are currently being reviewed by our client support agent.
      </Typography>

      <Box mt={2} display="flex" gap={2} alignItems="center">
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Search by</InputLabel>
          <Select
            value={filters.searchType}
            label="Search by"
            onChange={handleSearchTypeChange}
          >
            <MenuItem value="Ticket ID">Ticket ID</MenuItem>
            <MenuItem value="AWB">AWB</MenuItem>
            <MenuItem value="Raised By">Raised By</MenuItem>
          </Select>
        </FormControl>
        <TextField
          placeholder={`Search ${filters.searchType.toLowerCase()}`}
          size="small"
          sx={{ flex: 1 }}
          value={filters.search}
          onChange={handleSearchChange}
        />
      </Box>

      <Paper sx={{ mt: 3, border: '1px solid #eee', boxShadow: 'none', position: 'relative', minHeight: 300 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height={300}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>TICKET ID</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>RAISED BY</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>CATEGORY</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>STATUS</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>CREATED AT</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>LAST UPDATE</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tickets.length > 0 ? (
                  tickets.map((ticket) => (
                    <TableRow key={ticket.id || ticket._id} hover>
                      <TableCell>
                        <Typography
                          sx={{ color: '#1976d2', textDecoration: 'none', fontWeight: 500, cursor: 'pointer' }}
                          onClick={() => navigate(`/support/${ticket.id || ticket._id}`)}
                        >
                          {ticket.ticketNumber || ticket.id || 'N/A'}
                        </Typography>
                        {ticket.awb && (
                          <Typography variant="caption" display="block" color="text.secondary">
                            AWB: {ticket.awb}
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell>
                        <Typography>
                          {ticket.raisedBy
                            ? `${ticket.raisedBy.first_name || ''} ${ticket.raisedBy.last_name || ''}`
                            : 'N/A'}
                        </Typography>
                        <Typography variant="caption" display="block" color="text.secondary">
                          {ticket.raisedBy?.email || ticket.email || 'N/A'}
                        </Typography>
                        <Typography variant="caption" display="block" color="text.secondary">
                          {ticket.raisedBy?.mobile_number || ticket.phone || 'N/A'}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography fontWeight={500}>{ticket.category || 'N/A'}</Typography>
                        {ticket.subCategory && (
                          <Typography variant="caption" display="block" color="text.secondary">
                            {ticket.subCategory}
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell>
                        <Chip label={ticket.status || 'Open'} color={getStatusColor(ticket.status)} size="small" />
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'pre-line' }}>
                        {formatDateTime(ticket.createdAt || ticket.created)}
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'pre-line' }}>
                        {formatDateTime(ticket.updatedAt || ticket.updated)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Typography color="text.secondary">No tickets found</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {tickets.length > 0 && (
        <Box mt={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography color="text.secondary">
            Showing {((pagination.page - 1) * pagination.limit) + 1} - 
            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
          </Typography>
          <Pagination
            count={pagination.totalPages}
            page={pagination.page}
            onChange={handlePageChange}
            color="primary"
          />
          <Typography color="text.secondary">
            Show {pagination.limit} per page
          </Typography>
        </Box>
      )}

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
        scroll="paper"
        PaperProps={{ sx: { borderRadius: '12px', maxWidth: 500, maxHeight: '80vh' } }}
      >
        <DialogContent sx={{ p: 0 }}>
          <RaiseTicket onClose={() => setOpenDialog(false)} onSuccess={handleCreateTicketSuccess} />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
