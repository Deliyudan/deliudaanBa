import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Paper,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import { useNavigate } from "react-router-dom";
import WalletTransfer from "./WalletTransfer";
import { format } from "date-fns";
import CalendarDate from "../../../../components/Calendar/CalendarDate"; // adjust path if needed [attached_file:1]

const UserRecharges = ({ tab, setTab }) => {
  const navigate = useNavigate();
  // WalletTransfer dialog state
  const [openTransfer, setOpenTransfer] = useState(false);
  const handleOpenTransfer = () => setOpenTransfer(true);
  const handleCloseTransfer = () => setOpenTransfer(false);
  // Local state replacing Redux
  const [loading, setLoading] = useState(false); // kept for UX parity
  const [error, setError] = useState(""); // not set in static mode
  const [openCalendar, setOpenCalendar] = useState(false); // dialog state [attached_file:1]
  const [dateRange, setDateRange] = useState([null, null]); // [startDate, endDate] [attached_file:1]

  // helper to show text in field
  const formattedRange =
    dateRange[0] && dateRange[1]
      ? `${format(dateRange[0], "d LLL yyyy")} to ${format(dateRange[1], "d LLL yyyy")}`
      : "Select date range"; // placeholder [attached_file:1]

  // Static recharge list (dummy), similar to Transaction mock data
  const [recharges] = useState([
    {
      _id: "RCG-10031",
      transactionId: "TXN-2025-00031",
      userId: { first_name: "Yogesh", last_name: "", email: "hi.yogesh09@gmail.com" },
      amount: 500,
      createdAt: "2025-08-20T11:32:00Z",
      date: "2025-08-20 - 2025-09-20",
    },
    {
      _id: "RCG-10030",
      transactionId: "TXN-2025-00030",
      userId: { first_name: "Krish", last_name: "Singhai", email: "singhaikrish769@gmail.com" },
      amount: 2000,
      createdAt: "2025-08-18T09:05:00Z",
      date: "2025-08-18 - 2025-09-18",
    },
    {
      _id: "RCG-10029",
      transactionId: "TXN-2025-00029",
      userId: { first_name: "John", last_name: "Doe", email: "john.doe@example.com" },
      amount: 1000,
      createdAt: "2025-08-14T15:47:00Z",
      date: "2025-08-14 - 2025-09-14",
    },
  ]);

  // Optional: simulate brief loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(t);
  }, []);

  // Local filters
  const [search, setSearch] = useState("");

  // Filtered list
  const filtered = recharges.filter((r) =>
    r.transactionId.toLowerCase().includes(search.toLowerCase())
  );

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">Learn More</Typography>
        </Box>
      </Box>

      {/* Balance + Buttons */}
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Paper
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            gap: 2,
            borderRadius: 2,
            width: 250,
          }}
        >
          <AccountBalanceWalletOutlinedIcon color="action" />
          <Box>
            <Typography variant="body2" color="text.secondary">Current Balance</Typography>
            <Typography variant="h6" color="green" fontWeight="bold">₹ 3500</Typography>
          </Box>
        </Paper>
        <Box display="flex" gap={2}>
          <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} sx={{ borderRadius: 2 }}>
            Download Ledger
          </Button>
          {/* Removed WalletRecharge usage; repurpose to route if needed */}
          <Button
            variant="contained"
            sx={{ borderRadius: 2, textTransform: "none" }}
            onClick={handleOpenTransfer}
          >
            Wallet Transfer
          </Button>
        </Box>
        <Dialog open={openTransfer} onClose={handleCloseTransfer} fullWidth maxWidth="md">
          <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            Wallet Transfer
            <IconButton onClick={handleCloseTransfer}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <WalletTransfer />
          </DialogContent>
        </Dialog>

      </Box>

      {/* Tabs */}
      {/* <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Transactions" />
        <Tab label="Recharges" />
      </Tabs> */}

      {/* Filters */}
      <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
        <FormControl size="small" sx={{ minWidth: 100 }}>
          <Select displayEmpty defaultValue="">
            <MenuItem value="">AWB</MenuItem>
            <MenuItem value="awb1">AWB 1</MenuItem>
          </Select>
        </FormControl>

        <TextField
          placeholder="Search by Transaction ID"
          size="small"
          sx={{ flex: 1, minWidth: 200 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          label="Date Range"
          size="small"
          value={formattedRange}
          onClick={() => setOpenCalendar(true)}
          InputProps={{ readOnly: true }}
        />

        <CalendarDate
          open={openCalendar}
          onClose={() => setOpenCalendar(false)}
          value={dateRange}
          onChange={(val) => setDateRange(val)} // val is [start, end]
          title="Select Date Range"
        />
      </Box>

      {/* Recharge Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>TRANSACTION ID</TableCell>
              <TableCell>USER</TableCell>
              <TableCell>EMAIL</TableCell>
              <TableCell>AMOUNT</TableCell>
              <TableCell>TRANSFER DATE</TableCell>
              <TableCell>DATE</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Loading…</TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: "red" }}>
                  {error}
                </TableCell>
              </TableRow>
            ) : filtered.length > 0 ? (
              filtered.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <Typography
                      color="primary"
                      fontWeight="bold"
                      sx={{ cursor: "pointer", textDecoration: "underline" }}
                      onClick={() =>
                        navigate(`/b2b/setting/wallet/transactionid/${encodeURIComponent(item.transactionId)}`)
                      }
                    >
                      {item.transactionId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {item.userId?.first_name} {item.userId?.last_name}
                  </TableCell>
                  <TableCell>{item.userId?.email}</TableCell>
                  <TableCell sx={{ color: "green" }}>₹{item.amount.toLocaleString()}</TableCell>
                  <TableCell>{new Date(item.createdAt).toLocaleString()}</TableCell>
                  <TableCell>{item.date}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">No recharges found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
        <Typography variant="body2">Showing {filtered.length} recharge records</Typography>
        <Pagination count={1} shape="rounded" />
      </Box>
    </Box>
  );
};

export default UserRecharges;
