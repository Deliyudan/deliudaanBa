// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// const API_BASE_URL = import.meta.env.VITE_APP_BASE_API || '{{api}}';

// const getAuthHeader = () => {
//   try {
//     const token = localStorage.getItem('token');
//     return token ? { Authorization: `Bearer ${token}` } : {};
//   } catch {
//     return {};
//   }
// };

// // ================= ASYNC THUNKS =================

// // Get all tickets with pagination
// export const fetchTickets = createAsyncThunk(
//   'supportTicket/fetchTickets',
//   async ({ page = 1, limit = 10, status = '', search = '' }, { rejectWithValue }) => {
//     try {
//       const params = new URLSearchParams({
//         page: page.toString(),
//         limit: limit.toString(),
//       });
      
//       if (status) params.append('status', status);
//       if (search) params.append('search', search);
      
//       const response = await axios.get(
//         `${API_BASE_URL}/support-ticket?${params.toString()}`,
//         {
//           headers: getAuthHeader(),
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to fetch tickets'
//       );
//     }
//   }
// );

// // Get ticket statistics
// export const fetchTicketStats = createAsyncThunk(
//   'supportTicket/fetchTicketStats',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/support-ticket/stats`,
//         {
//           headers: getAuthHeader(),
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to fetch ticket statistics'
//       );
//     }
//   }
// );

// // Create a new ticket
// export const createTicket = createAsyncThunk(
//   'supportTicket/createTicket',
//   async (ticketData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${API_BASE_URL}/support-ticket`,
//         ticketData,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             ...getAuthHeader(),
//           },
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to create ticket'
//       );
//     }
//   }
// );

// // Get ticket by ID
// export const fetchTicketById = createAsyncThunk(
//   'supportTicket/fetchTicketById',
//   async (ticketId, { rejectWithValue }) => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/support-ticket/${ticketId}`,
//         {
//           headers: getAuthHeader(),
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to fetch ticket details'
//       );
//     }
//   }
// );

// // Update ticket
// export const updateTicket = createAsyncThunk(
//   'supportTicket/updateTicket',
//   async ({ id, updateData }, { rejectWithValue }) => {
//     try {
//       const response = await axios.put(
//         `${API_BASE_URL}/support-ticket/${id}`,
//         updateData,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             ...getAuthHeader(),
//           },
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to update ticket'
//       );
//     }
//   }
// );

// // Update ticket status (admin)
// export const updateTicketStatus = createAsyncThunk(
//   'supportTicket/updateTicketStatus',
//   async ({ id, status }, { rejectWithValue }) => {
//     try {
//       const response = await axios.patch(
//         `${API_BASE_URL}/support-ticket/${id}/status`,
//         { status },
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             ...getAuthHeader(),
//           },
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to update ticket status'
//       );
//     }
//   }
// );

// // Delete ticket
// export const deleteTicket = createAsyncThunk(
//   'supportTicket/deleteTicket',
//   async (ticketId, { rejectWithValue }) => {
//     try {
//       const response = await axios.delete(
//         `${API_BASE_URL}/support-ticket/${ticketId}`,
//         {
//           headers: getAuthHeader(),
//         }
//       );
      
//       return { id: ticketId, ...response.data };
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//         error.response?.data?.error ||
//         error.message ||
//         'Failed to delete ticket'
//       );
//     }
//   }
// );

// // ================= INITIAL STATE =================
// const initialState = {
//   tickets: [],
//   currentTicket: null,
//   stats: {
//     open: 0,
//     resolved: 0,
//     closed: 0,
//     total: 0,
//   },
//   pagination: {
//     page: 1,
//     limit: 10,
//     total: 0,
//     totalPages: 1,
//   },
//   loading: false,
//   creating: false,
//   updating: false,
//   deleting: false,
//   error: null,
//   successMessage: null,
//   filters: {
//     status: '',
//     search: '',
//     searchType: 'Ticket ID',
//   },
// };

// // ================= SLICE =================
// const supportTicketSlice = createSlice({
//   name: 'supportTicket',
//   initialState,
//   reducers: {
//     resetTicketState: (state) => {
//       state.error = null;
//       state.successMessage = null;
//       state.currentTicket = null;
//     },
    
//     clearCurrentTicket: (state) => {
//       state.currentTicket = null;
//     },
    
//     clearSuccessMessage: (state) => {
//       state.successMessage = null;
//     },
    
//     clearError: (state) => {
//       state.error = null;
//     },
    
//     setFilters: (state, action) => {
//       state.filters = { ...state.filters, ...action.payload };
//     },
    
//     setPage: (state, action) => {
//       state.pagination.page = action.payload;
//     },
    
//     addMessageToTicket: (state, action) => {
//       if (state.currentTicket) {
//         if (!state.currentTicket.messages) {
//           state.currentTicket.messages = [];
//         }
//         state.currentTicket.messages.push(action.payload);
//       }
//     },
    
//     // For real-time updates via WebSocket
//     updateTicketInList: (state, action) => {
//       const updatedTicket = action.payload;
//       const index = state.tickets.findIndex(ticket => ticket.id === updatedTicket.id);
//       if (index !== -1) {
//         state.tickets[index] = { ...state.tickets[index], ...updatedTicket };
//       }
      
//       if (state.currentTicket && state.currentTicket.id === updatedTicket.id) {
//         state.currentTicket = { ...state.currentTicket, ...updatedTicket };
//       }
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch tickets
//       .addCase(fetchTickets.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchTickets.fulfilled, (state, action) => {
//         state.loading = false;
//         state.tickets = action.payload.tickets || action.payload.data || [];
//         state.pagination = {
//           page: action.payload.page || 1,
//           limit: action.payload.limit || 10,
//           total: action.payload.total || 0,
//           totalPages: action.payload.totalPages || 1,
//         };
//       })
//       .addCase(fetchTickets.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
      
//       // Fetch ticket stats
//       .addCase(fetchTicketStats.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchTicketStats.fulfilled, (state, action) => {
//         state.loading = false;
//         state.stats = action.payload;
//       })
//       .addCase(fetchTicketStats.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
      
//       // Create ticket
//       .addCase(createTicket.pending, (state) => {
//         state.creating = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(createTicket.fulfilled, (state, action) => {
//         state.creating = false;
//         state.successMessage = 'Ticket created successfully';
//         state.tickets.unshift(action.payload);
//         // Update stats
//         if (action.payload.status === 'Open') {
//           state.stats.open += 1;
//         }
//         state.stats.total += 1;
//       })
//       .addCase(createTicket.rejected, (state, action) => {
//         state.creating = false;
//         state.error = action.payload;
//       })
      
//       // Fetch ticket by ID
//       .addCase(fetchTicketById.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchTicketById.fulfilled, (state, action) => {
//         state.loading = false;
//         state.currentTicket = action.payload;
//       })
//       .addCase(fetchTicketById.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
      
//       // Update ticket
//       .addCase(updateTicket.pending, (state) => {
//         state.updating = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(updateTicket.fulfilled, (state, action) => {
//         state.updating = false;
//         state.successMessage = 'Ticket updated successfully';
        
//         // Update in tickets list
//         const index = state.tickets.findIndex(ticket => ticket.id === action.payload.id);
//         if (index !== -1) {
//           state.tickets[index] = action.payload;
//         }
        
//         // Update current ticket if it's the same
//         if (state.currentTicket && state.currentTicket.id === action.payload.id) {
//           state.currentTicket = action.payload;
//         }
//       })
//       .addCase(updateTicket.rejected, (state, action) => {
//         state.updating = false;
//         state.error = action.payload;
//       })
      
//       // Update ticket status
//       .addCase(updateTicketStatus.pending, (state) => {
//         state.updating = true;
//         state.error = null;
//       })
//       .addCase(updateTicketStatus.fulfilled, (state, action) => {
//         state.updating = false;
        
//         const updatedTicket = action.payload;
//         const oldStatus = state.tickets.find(t => t.id === updatedTicket.id)?.status;
        
//         // Update stats
//         if (oldStatus && oldStatus !== updatedTicket.status) {
//           if (oldStatus === 'Open') state.stats.open -= 1;
//           if (oldStatus === 'Resolved') state.stats.resolved -= 1;
//           if (oldStatus === 'Closed') state.stats.closed -= 1;
          
//           if (updatedTicket.status === 'Open') state.stats.open += 1;
//           if (updatedTicket.status === 'Resolved') state.stats.resolved += 1;
//           if (updatedTicket.status === 'Closed') state.stats.closed += 1;
//         }
        
//         // Update in tickets list
//         const index = state.tickets.findIndex(ticket => ticket.id === updatedTicket.id);
//         if (index !== -1) {
//           state.tickets[index] = updatedTicket;
//         }
        
//         // Update current ticket if it's the same
//         if (state.currentTicket && state.currentTicket.id === updatedTicket.id) {
//           state.currentTicket = updatedTicket;
//         }
//       })
//       .addCase(updateTicketStatus.rejected, (state, action) => {
//         state.updating = false;
//         state.error = action.payload;
//       })
      
//       // Delete ticket
//       .addCase(deleteTicket.pending, (state) => {
//         state.deleting = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(deleteTicket.fulfilled, (state, action) => {
//         state.deleting = false;
//         state.successMessage = 'Ticket deleted successfully';
        
//         // Remove from tickets list
//         state.tickets = state.tickets.filter(ticket => ticket.id !== action.payload.id);
        
//         // Update stats
//         const deletedTicket = state.tickets.find(t => t.id === action.payload.id);
//         if (deletedTicket) {
//           if (deletedTicket.status === 'Open') state.stats.open -= 1;
//           if (deletedTicket.status === 'Resolved') state.stats.resolved -= 1;
//           if (deletedTicket.status === 'Closed') state.stats.closed -= 1;
//           state.stats.total -= 1;
//         }
        
//         // Clear current ticket if it's the same
//         if (state.currentTicket && state.currentTicket.id === action.payload.id) {
//           state.currentTicket = null;
//         }
//       })
//       .addCase(deleteTicket.rejected, (state, action) => {
//         state.deleting = false;
//         state.error = action.payload;
//       });
//   },
// });

// // ================= EXPORTS =================
// export const {
//   resetTicketState,
//   clearCurrentTicket,
//   clearSuccessMessage,
//   clearError,
//   setFilters,
//   setPage,
//   addMessageToTicket,
//   updateTicketInList,
// } = supportTicketSlice.actions;

// // Selectors
// export const selectTickets = (state) => state.supportTicket.tickets;
// export const selectCurrentTicket = (state) => state.supportTicket.currentTicket;
// export const selectTicketStats = (state) => state.supportTicket.stats;
// export const selectPagination = (state) => state.supportTicket.pagination;
// export const selectLoading = (state) => state.supportTicket.loading;
// export const selectCreating = (state) => state.supportTicket.creating;
// export const selectUpdating = (state) => state.supportTicket.updating;
// export const selectDeleting = (state) => state.supportTicket.deleting;
// export const selectTicketError = (state) => state.supportTicket.error;
// export const selectSuccessMessage = (state) => state.supportTicket.successMessage;
// export const selectFilters = (state) => state.supportTicket.filters;

// // Filtered tickets selector
// export const selectFilteredTickets = (state) => {
//   const { tickets } = state.supportTicket;
//   const { status, search, searchType } = state.supportTicket.filters;
  
//   let filtered = tickets;
  
//   // Filter by status
//   if (status) {
//     filtered = filtered.filter(ticket => ticket.status === status);
//   }
  
//   // Filter by search
//   if (search) {
//     const searchLower = search.toLowerCase();
//     filtered = filtered.filter(ticket => {
//       if (searchType === 'Ticket ID') {
//         return ticket.ticketNumber?.toLowerCase().includes(searchLower) ||
//                ticket.id?.toLowerCase().includes(searchLower);
//       }
//       if (searchType === 'AWB') {
//         return ticket.awb?.toLowerCase().includes(searchLower);
//       }
//       if (searchType === 'Raised By') {
//         return ticket.raisedBy?.toLowerCase().includes(searchLower) ||
//                ticket.email?.toLowerCase().includes(searchLower);
//       }
//       return true;
//     });
//   }
  
//   return filtered;
// };

// export default supportTicketSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_APP_BASE_API || '{{api}}';

const getAuthHeader = () => {
  try {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
};

// ================= ASYNC THUNKS =================

// Fetch tickets
export const fetchTickets = createAsyncThunk(
  'supportTicket/fetchTickets',
  async ({ page = 1, limit = 10, status = '', search = '' }, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
      if (status) params.append('status', status);
      if (search) params.append('search', search);

      const response = await axios.get(`${API_BASE_URL}/support-ticket?${params.toString()}`, {
        headers: getAuthHeader(),
      });

      return response.data; // API response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch tickets');
    }
  }
);

// Fetch ticket stats
export const fetchTicketStats = createAsyncThunk(
  'supportTicket/fetchTicketStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/support-ticket/stats`, { headers: getAuthHeader() });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch ticket statistics');
    }
  }
);

// Create ticket
export const createTicket = createAsyncThunk(
  'supportTicket/createTicket',
  async (ticketData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/support-ticket`, ticketData, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      });
      return response.data; // API returns { data: ticket }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create ticket');
    }
  }
);

// Fetch ticket by ID
export const fetchTicketById = createAsyncThunk(
  'supportTicket/fetchTicketById',
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/support-ticket/${ticketId}`, { headers: getAuthHeader() });
      return response.data; // { data: ticket }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch ticket');
    }
  }
);

// Update ticket
export const updateTicket = createAsyncThunk(
  'supportTicket/updateTicket',
  async ({ id, updateData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/support-ticket/${id}`, updateData, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      });
      return response.data; // { data: ticket }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update ticket');
    }
  }
);

// Update ticket status
export const updateTicketStatus = createAsyncThunk(
  'supportTicket/updateTicketStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/support-ticket/${id}/status`, { status }, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      });
      return response.data; // { data: ticket }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update ticket status');
    }
  }
);

// Delete ticket
export const deleteTicket = createAsyncThunk(
  'supportTicket/deleteTicket',
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/support-ticket/${ticketId}`, { headers: getAuthHeader() });
      return { id: ticketId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete ticket');
    }
  }
);

// ================= INITIAL STATE =================
const initialState = {
  tickets: [],
  currentTicket: null,
  stats: { open: 0, resolved: 0, closed: 0, total: 0 },
  pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
  loading: false,
  creating: false,
  updating: false,
  deleting: false,
  error: null,
  successMessage: null,
  filters: { status: '', search: '', searchType: 'Ticket ID' },
};

// ================= SLICE =================
const supportTicketSlice = createSlice({
  name: 'supportTicket',
  initialState,
  reducers: {
    resetTicketState: (state) => {
      state.error = null;
      state.successMessage = null;
      state.currentTicket = null;
    },
    clearCurrentTicket: (state) => { state.currentTicket = null; },
    clearSuccessMessage: (state) => { state.successMessage = null; },
    clearError: (state) => { state.error = null; },
    setFilters: (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
    setPage: (state, action) => { state.pagination.page = action.payload; },
    addMessageToTicket: (state, action) => {
      if (state.currentTicket) {
        if (!state.currentTicket.messages) state.currentTicket.messages = [];
        state.currentTicket.messages.push(action.payload);
      }
    },
    updateTicketInList: (state, action) => {
      const updatedTicket = action.payload;
      const index = state.tickets.findIndex(ticket => ticket._id === updatedTicket._id);
      if (index !== -1) state.tickets[index] = { ...state.tickets[index], ...updatedTicket };
      if (state.currentTicket?._id === updatedTicket._id) state.currentTicket = { ...state.currentTicket, ...updatedTicket };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tickets
      .addCase(fetchTickets.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets = action.payload.data?.tickets || action.payload.data || [];
        state.pagination = {
          page: action.payload.data?.pagination?.page || 1,
          limit: action.payload.data?.pagination?.limit || 10,
          total: action.payload.data?.pagination?.total || 0,
          totalPages: action.payload.data?.pagination?.totalPages || 1,
        };
      })
      .addCase(fetchTickets.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Ticket stats
      .addCase(fetchTicketStats.pending, (state) => { state.loading = true; })
      .addCase(fetchTicketStats.fulfilled, (state, action) => { state.loading = false; state.stats = action.payload; })
      .addCase(fetchTicketStats.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Create ticket
      .addCase(createTicket.pending, (state) => { state.creating = true; state.error = null; state.successMessage = null; })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.creating = false;
        const newTicket = action.payload.data;
        state.tickets.unshift(newTicket);
        state.successMessage = 'Ticket created successfully';
        if (newTicket.status === 'Open') state.stats.open += 1;
        state.stats.total += 1;
      })
      .addCase(createTicket.rejected, (state, action) => { state.creating = false; state.error = action.payload; })

      // Fetch ticket by ID
      .addCase(fetchTicketById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTicketById.fulfilled, (state, action) => { state.loading = false; state.currentTicket = action.payload.data; })
      .addCase(fetchTicketById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Update ticket
      .addCase(updateTicket.pending, (state) => { state.updating = true; state.error = null; state.successMessage = null; })
      .addCase(updateTicket.fulfilled, (state, action) => {
        state.updating = false;
        const updatedTicket = action.payload.data;
        const index = state.tickets.findIndex(ticket => ticket._id === updatedTicket._id);
        if (index !== -1) state.tickets[index] = updatedTicket;
        if (state.currentTicket?._id === updatedTicket._id) state.currentTicket = updatedTicket;
        state.successMessage = 'Ticket updated successfully';
      })
      .addCase(updateTicket.rejected, (state, action) => { state.updating = false; state.error = action.payload; })

      // Update ticket status
      .addCase(updateTicketStatus.pending, (state) => { state.updating = true; state.error = null; })
      .addCase(updateTicketStatus.fulfilled, (state, action) => {
        state.updating = false;
        const updatedTicket = action.payload.data;
        const index = state.tickets.findIndex(ticket => ticket._id === updatedTicket._id);
        const oldTicket = state.tickets[index];
        if (oldTicket && oldTicket.status !== updatedTicket.status) {
          if (oldTicket.status === 'Open') state.stats.open -= 1;
          if (oldTicket.status === 'Resolved') state.stats.resolved -= 1;
          if (oldTicket.status === 'Closed') state.stats.closed -= 1;
          if (updatedTicket.status === 'Open') state.stats.open += 1;
          if (updatedTicket.status === 'Resolved') state.stats.resolved += 1;
          if (updatedTicket.status === 'Closed') state.stats.closed += 1;
        }
        if (index !== -1) state.tickets[index] = updatedTicket;
        if (state.currentTicket?._id === updatedTicket._id) state.currentTicket = updatedTicket;
      })
      .addCase(updateTicketStatus.rejected, (state, action) => { state.updating = false; state.error = action.payload; })

      // Delete ticket
      .addCase(deleteTicket.pending, (state) => { state.deleting = true; state.error = null; state.successMessage = null; })
      .addCase(deleteTicket.fulfilled, (state, action) => {
        state.deleting = false;
        const deletedTicket = state.tickets.find(ticket => ticket._id === action.payload.id);
        state.tickets = state.tickets.filter(ticket => ticket._id !== action.payload.id);
        if (deletedTicket) {
          if (deletedTicket.status === 'Open') state.stats.open -= 1;
          if (deletedTicket.status === 'Resolved') state.stats.resolved -= 1;
          if (deletedTicket.status === 'Closed') state.stats.closed -= 1;
          state.stats.total -= 1;
        }
        if (state.currentTicket?._id === action.payload.id) state.currentTicket = null;
        state.successMessage = 'Ticket deleted successfully';
      })
      .addCase(deleteTicket.rejected, (state, action) => { state.deleting = false; state.error = action.payload; });
  },
});

// ================= EXPORTS =================
export const {
  resetTicketState,
  clearCurrentTicket,
  clearSuccessMessage,
  clearError,
  setFilters,
  setPage,
  addMessageToTicket,
  updateTicketInList,
} = supportTicketSlice.actions;

export const selectTickets = (state) => state.supportTicket.tickets;
export const selectCurrentTicket = (state) => state.supportTicket.currentTicket;
export const selectTicketStats = (state) => state.supportTicket.stats;
export const selectPagination = (state) => state.supportTicket.pagination;
export const selectLoading = (state) => state.supportTicket.loading;
export const selectCreating = (state) => state.supportTicket.creating;
export const selectUpdating = (state) => state.supportTicket.updating;
export const selectDeleting = (state) => state.supportTicket.deleting;
export const selectTicketError = (state) => state.supportTicket.error;
export const selectSuccessMessage = (state) => state.supportTicket.successMessage;
export const selectFilters = (state) => state.supportTicket.filters;

export default supportTicketSlice.reducer;
