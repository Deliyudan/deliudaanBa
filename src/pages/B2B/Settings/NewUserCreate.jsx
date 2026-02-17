// import React, { useState } from "react";
// import {
//   Box, Button, Typography, Table, TableBody, TableCell, TableContainer,
//   TableHead, TableRow, Paper, IconButton,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonIcon from "@mui/icons-material/Person";
// import EditUserDialog from "./EditUser"; // import dialog
// import AddNewUser from "./AddNewUser";
// const rows = [
//   { name: "Shree kalika collection", date: "18 Jul, 2023", role: "Operations-User", status: "Inactive" },
//   { name: "mengade patil", date: "7 Jul, 2025", role: "Operations-User", status: "Inactive" },
//   { name: "YogeshMengade", date: "17 Apr, 2025", role: "Operations-User", status: "Inactive" },
//   { name: "Ankush Mengde", date: "18 Jul, 2023", role: "Admin", status: "Active" },
//   { name: "Ankush Mengde", date: "18 Jul, 2023", role: "Admin", status: "Inactive" },
//   { name: "mengade", date: "18 Jul, 2023", role: "Admin", status: "Inactive" },
//   { name: "Yogesh mengade", date: "11 Jan, 2023", role: "Owner", status: "Active" },
// ];

// export default function UsersTable() {
//   const [open, setOpen] = useState(false);
//   const [addOpen, setAddOpen] = useState(false)
//   const [addSelectedUser, setAddSelectedUser] = useState(null)
//   const [selectedUser, setSelectedUser] = useState(null);

//   const handleEditClick = (user) => {
//     setSelectedUser(user);
//     setOpen(true);
//   };
//   // new user
//   const handleNewUserClick = () => {
//     setAddOpen(true);
//   };

//   return (
//     <Box sx={{ p: 3, bgcolor: "#fff", borderRadius: 2, boxShadow: 1 }}>
//       {/* Header */}
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
//         <Box>
//           <Typography variant="h6" fontWeight="bold">Users</Typography>
//           <Typography variant="body2" color="text.secondary">Add users to your account</Typography>
//         </Box>
//         <Button variant="outlined"
//           sx={{ borderRadius: "8px", textTransform: "none" }}
//           onClick={handleNewUserClick}
//         >
//           + New User
//         </Button>
//       </Box>

//       {/* Table */}
//       <TableContainer component={Paper} sx={{ border: "1px solid #eee" }}>
//         <Table>
//           <TableHead sx={{ bgcolor: "#f9fafb" }}>
//             <TableRow>
//               <TableCell sx={{ fontWeight: "bold" }}>NAME</TableCell>
//               <TableCell sx={{ fontWeight: "bold" }}>CREATED ON</TableCell>
//               <TableCell sx={{ fontWeight: "bold" }}>ROLE TYPE</TableCell>
//               <TableCell sx={{ fontWeight: "bold" }}>STATUS</TableCell>
//               <TableCell sx={{ fontWeight: "bold" }}></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {rows.map((row, i) => (
//               <TableRow key={i} hover>
//                 <TableCell>{row.name}</TableCell>
//                 <TableCell>{row.date}</TableCell>
//                 <TableCell>
//                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                     <PersonIcon fontSize="small" color="action" />
//                     {row.role}
//                   </Box>
//                 </TableCell>
//                 <TableCell>
//                   <Box
//                     sx={{
//                       display: "inline-block",
//                       px: 1.5,
//                       py: 0.5,
//                       bgcolor: row.status === "Active" ? "#ecfdf5" : "#f3f4f6",
//                       color: row.status === "Active" ? "#059669" : "#6b7280",
//                       borderRadius: "12px",
//                       fontSize: "0.8rem",
//                       fontWeight: 500,
//                       minWidth: "70px",
//                       textAlign: "center",
//                     }}
//                   >
//                     {row.status}
//                   </Box>
//                 </TableCell>
//                 <TableCell>
//                   <IconButton size="small" color="primary" onClick={() => handleEditClick(row)}>
//                     <EditIcon fontSize="small" />Edit
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Dialog */}
//       {selectedUser && (
//         <EditUserDialog open={open} onClose={() => setOpen(false)} user={selectedUser} />
//       )}
//       {/* Add New User Dialog */}
//       <AddNewUser
//         open={addOpen}
//         onClose={() => setAddOpen(false)}
//       />

//     </Box>
//   );
// }

// src/pages/Settings/SubUser.jsx
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import TablePagination from '@mui/material/TablePagination';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import AddNewUser from './AddNewUser';
import EditUserDialog from './EditUser'; 

const Layout = ({ children }) => (
  <Container maxWidth="lg" sx={{ py: 2 }}>
    {children}
  </Container>
);

// ---- Dynamic Data ----
const users = [
  {
    name: 'Yogesh',
    phone: '7999356540',
    email: 'hi.yogesh09@gmail.com',
    wallet: '₹0',
    createdOn: '17 Apr, 2025',
    role: 'Operations-User',
    services: { domestic: false, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  },
  {
    name: 'Krish Asusual Singhai',
    phone: '7898809875',
    email: 'singhaikrish769@gmail.com',
    wallet: '₹0',
    createdOn: '7 Jul, 2025',
    role: 'Operations-User',
    services: { domestic: true, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  },
  {
    name: 'Yogendra Singh',
    phone: '7898809875',
    email: 'singhaikrish769@gmail.com',
    wallet: '₹0',
    createdOn: '18 Jul, 2023',
    role: 'Admin',
    services: { domestic: true, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  },
  {
    name: 'John Doe',
    phone: '7898809875',
    email: 'singhaikrish769@gmail.com',
    wallet: '₹0',
    createdOn: '11 Jan, 2023',
    role: 'Owner',
    services: { domestic: true, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  },
  {
    name: 'Lisha Doe',
    phone: '7898809875',
    email: 'singhaikrish769@gmail.com',
    wallet: '₹0',
    createdOn: '18 Jul, 2023',
    role: 'Admin',
    services: { domestic: true, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  },
  {
    name: 'Doe Alina',
    phone: '7898809875',
    email: 'singhaikrish769@gmail.com',
    wallet: '₹0',
    createdOn: '18 Jul, 2023',
    role: 'Admin',
    services: { domestic: true, cargo: true, shop: false },
    status: { userWise: true, userWiseRate: false }
  }
];

function UsersTableB2B() {
  // --- Toolbar toggle state ---
  const [showAddUser, setShowAddUser] = useState(false);
  const [open, setOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const [menuRow, setMenuRow] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null); // Edit dialog state
  const [openEdit, setOpenEdit] = useState(false); // Edit dialog state

  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Menus
  const [anchorElTransport, setAnchorElTransport] = useState(null);
  const [anchorElLedger, setAnchorElLedger] = useState(null);

  // Ledger fields
  const [fixAmount1, setFixAmount1] = useState('');
  const [percentage, setPercentage] = useState('');
  const [fixAmount2, setFixAmount2] = useState('');
  const [perKg, setPerKg] = useState('');
  const [perConty, setPerConty] = useState('');

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Popups
  const [openDomesticPopup, setOpenDomesticPopup] = useState(false);
  const [openLedgerPopup, setOpenLedgerPopup] = useState(false);
  const [openDebitPopup, setOpenDebitPopup] = useState(false);
  const [openCreditPopup, setOpenCreditPopup] = useState(false);
  const [openPasswordPopup, setOpenPasswordPopup] = useState(false);

  // Form states
  const [ledgerType, setLedgerType] = useState('');
  const [debitAmount, setDebitAmount] = useState('');
  const [creditAmount, setCreditAmount] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Notifications
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // --- Edit dialog Handlers ---

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleEditDialogClose = () => {
    setOpenEdit(false);
    setSelectedUser(null);
  };

  // Pagination handlers
  const handleChangePage = (e, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const navigate = useNavigate();
  const handleDomesticClick = () => navigate('/domestic-components');

  // Domestic Profit navigation
  const handleDomesticRate = (row) => {
    setOpenDomesticPopup(false);
    const userEmail = row?.email ? `&user=${encodeURIComponent(row.email)}` : '';
    navigate(`/b2b/setting/wallet`);
  };

  // Menus and popup handlers (kept from previous, not shown for brevity)
  // ... handleMenuOpen, handleMenuClose, handleLedgerClick, handleDebitClick, etc.
  const handleLedgerClick = () => {
    setOpenLedgerPopup(true);
    setAnchorElLedger(null);
  };
  const handleDebitClick = () => {
    setOpenDebitPopup(true);
    setAnchorElTransport(null);
  };
  const handleCreditClick = () => {
    setOpenCreditPopup(true);
    setAnchorElTransport(null);
  };
  const handlePasswordClick = () => {
    setOpenPasswordPopup(true);
    setAnchorElTransport(null);
  };
  const handleLoginAsUser = () => {
    setSnackbar({ open: true, message: `Logged in as ${menuRow?.name}`, severity: 'success' });
    setAnchorEl(null);
    setMenuRow(null);
  };
  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  const handleSaveLedger = () => {
    if (!ledgerType) {
      setSnackbar({ open: true, message: 'Please select a ledger type', severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: `Ledger created for ${ledgerType}`, severity: 'success' });
    setOpenLedgerPopup(false);
    setLedgerType('');
  };
  const handleSaveDebit = () => {
    if (!debitAmount) {
      setSnackbar({ open: true, message: 'Please enter debit amount', severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: `Debit of ₹${debitAmount} processed`, severity: 'success' });
    setOpenDebitPopup(false);
    setDebitAmount('');
  };
  const handleSaveCredit = () => {
    if (!creditAmount) {
      setSnackbar({ open: true, message: 'Please enter credit amount', severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: `Credit of ₹${creditAmount} processed`, severity: 'success' });
    setOpenCreditPopup(false);
    setCreditAmount('');
  };
  const handleSavePassword = () => {
    if (!newPassword || !confirmPassword) {
      setSnackbar({ open: true, message: 'Please fill all password fields', severity: 'error' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSnackbar({ open: true, message: 'Passwords do not match', severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: 'Password updated successfully', severity: 'success' });
    setOpenPasswordPopup(false);
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <Layout>
      <Box mt={1.5} mb={2}>
        <Card sx={{ maxWidth: 980, mx: 'auto' }}>
          <Box p={2} display="flex" justifyContent="space-between" alignItems="center" gap={2}>
            <div>
              <Typography variant="subtitle1" fontSize={14} fontWeight={700}>
                User Control
              </Typography>
              <Typography variant="body2" fontSize={12} color="text.secondary">
                Manage all users and settings
              </Typography>
            </div>

            <div>
              <Button
                variant="outlined"
                startIcon={<AddIcon fontSize="small" />}
                onClick={() => setShowAddUser(!showAddUser)}
                sx={{ borderRadius: 2, textTransform: 'none' }}
              >
                Add New User
              </Button>
              {showAddUser && <AddNewUser />}
            </div>

            <TextField
              size="small"
              variant="outlined"
              placeholder="Search by name, phone, email"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ width: 260 }}
            />
          </Box>
          <TableContainer sx={{ maxHeight: 420 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Sr. No.</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Party Details</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Wallet Balance</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Created On</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Role Type</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Services</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Status</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Profit Transaction</TableCell>
                  <TableCell sx={{ py: 0.75, px: 1.25, fontSize: 12 }}>Edit</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((user, index) => (
                  <TableRow
                    key={`${user.email}-${index}`}
                    sx={{
                      '& td': { py: 0.5, px: 1.25 },
                      '& .MuiButton-root': { minHeight: 26, fontSize: 12 }
                    }}
                  >
                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    {/* Party Details */}
                    <TableCell>
                      <Typography variant="body2" fontSize={12} fontWeight={700}>
                        {user.name}
                      </Typography>
                      <Typography variant="caption" fontSize={11} color="text.secondary" display="block">
                        {user.phone}
                      </Typography>
                      <Typography variant="caption" fontSize={11} color="text.secondary" display="block">
                        {user.email}
                      </Typography>
                    </TableCell>

                    {/* Wallet */}
                    <TableCell>
                      <Typography variant="body2" fontSize={12} color="success.main" fontWeight={700}>
                        {user.wallet}
                      </Typography>
                    </TableCell>

                    {/* Created On */}
                    <TableCell>
                      <Typography variant="body2" fontSize={12}>
                        {user.createdOn}
                      </Typography>
                    </TableCell>

                    {/* Role Type */}
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <PersonIcon fontSize="small" color="action" />
                        <Typography variant="body2" fontSize={12}>
                          {user.role}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Services */}
                    <TableCell>
                      <Box display="flex" flexDirection="column" alignItems="flex-start">
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="caption" fontSize={11}>
                            Domestic
                          </Typography>
                          <Switch size="small" defaultChecked={user.services.domestic} />
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="caption" fontSize={11}>
                            Cargo
                          </Typography>
                          <Switch size="small" defaultChecked={user.services.cargo} />
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Box display="flex" flexDirection="column" alignItems="flex-start">
                        <Box display="flex" alignItems="center" gap={1}>
                          <Switch size="small" defaultChecked={user.status.userWise} />
                          <Typography variant="caption" fontSize={11}>
                            User Wise
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Profit Transaction */}
                    <TableCell>
                      <Box display="flex" flexDirection="column" gap={0.75}>
                        <Button
                          size="small"
                          onClick={() => handleDomesticRate(user)}
                          sx={{
                            width: '85%',
                            height: 26,
                            fontSize: 12,
                            px: 1.25,
                            backgroundColor: '#2e7d32',
                            color: '#fff',
                            fontWeight: 500,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': { backgroundColor: '#1b5e20' }
                          }}
                          variant="contained"
                        >
                          Domestic Profit
                        </Button>
                        <Button
                          size="small"
                          onClick={() => setOpenDomesticPopup(true)}
                          sx={{
                            width: '85%',
                            height: 26,
                            fontSize: 12,
                            px: 1.25,
                            backgroundColor: '#8f288f',
                            color: '#fff',
                            fontWeight: 500,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': { backgroundColor: '#6b1c6b' }
                          }}
                          variant="contained"
                        >
                          Cargo Profit
                        </Button>
                      </Box>
                    </TableCell>

                    {/* Edit */}
                    <TableCell>
                      <IconButton size="small" color="primary" onClick={() => handleEditClick(user)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={filteredUsers.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
            labelRowsPerPage="Rows"
            sx={{
              '.MuiTablePagination-toolbar': { minHeight: 36, px: 1 },
              '.MuiTablePagination-selectLabel, .MuiTablePagination-input, .MuiTablePagination-displayedRows': {
                fontSize: 12
              }
            }}
          />
          {/* Dialog */}
          {selectedUser && <EditUserDialog open={open} onClose={() => setOpen(false)} user={selectedUser} />} 
        </Card>
      </Box>
    </Layout>
  );
}

export default UsersTableB2B;

