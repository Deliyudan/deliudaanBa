import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Pagination,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { useParams, useNavigate } from "react-router-dom";

const MOCK_ROWS = [
  // Transaction TXN-2025-00031 — 2 rows demo
  {
    transactionId: "TXN-2025-00031",
    user: { id: "akshayb2b6ce", name: "akshayb2b6ce", email: "hi.yogesh09@gmail.com" },
    orderId: "SG2736-0025",
    awb: "39173710003334",
    weightZone: "20 gm A",
    description: "Shipment Delivered",
    orderPrice: 46.72,
    credit: 46.72,
    debit: null,
    dateTime: "20 Aug, 2025 11:32 pm",
  },
  {
    transactionId: "TXN-2025-00031",
    user: { id: "akshayb2b6ce", name: "akshayb2b6ce", email: "hi.yogesh09@gmail.com" },
    orderId: "SG2736-0026",
    awb: "39173710003335",
    weightZone: "20 gm A",
    description: "Shipment Delivered",
    orderPrice: 46.72,
    credit: null,
    debit: 46.72,
    dateTime: "21 Aug, 2025 09:10 am",
  },

  // Transaction TXN-2025-00030 — 1 row demo
  {
    transactionId: "TXN-2025-00030",
    user: { id: "krish769", name: "Krish Singhai", email: "singhaikrish769@gmail.com" },
    orderId: "SG2736-0046",
    awb: "391737100033592",
    weightZone: "20 gm A",
    description: "Shipment Manifested",
    orderPrice: 46.72,
    credit: null,
    debit: 46.72,
    dateTime: "18 Aug, 2025 09:05 am",
  },

  // Transaction TXN-2025-00029 — 1 row demo
  {
    transactionId: "TXN-2025-00029",
    user: { id: "john01", name: "John Doe", email: "john.doe@example.com" },
    orderId: "SG2736-0033",
    awb: "39173710003312",
    weightZone: "20 gm A",
    description: "Shipment Delivered",
    orderPrice: 46.72,
    credit: 46.72,
    debit: null,
    dateTime: "14 Aug, 2025 03:47 pm",
  },
];

export default function TransactionId() {
  const { transactionId } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const scoped = MOCK_ROWS.filter((r) => r.transactionId === transactionId);
    if (!search) return scoped;
    const q = search.toLowerCase();
    return scoped.filter(
      (r) =>
        r.transactionId.toLowerCase().includes(q) ||
        r.awb.toLowerCase().includes(q) ||
        r.orderId.toLowerCase().includes(q) ||
        r.user.name.toLowerCase().includes(q)
    );
  }, [transactionId, search]);

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Akshay Credit History
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<FileDownloadOutlinedIcon />}
          sx={{ borderRadius: 2 }}
          onClick={() => window.alert("Download Ledger (mock)")}
        >
          Download Ledger
        </Button>
      </Box>

      {/* Balance Cards (mock, optional) */}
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
            <Typography variant="body2" color="text.secondary">
              Total Profit Balance
            </Typography>
            <Typography variant="h6" color="green" fontWeight="bold">
              ₹ 46.72
            </Typography>
          </Box>
        </Paper>

        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            sx={{ borderRadius: 2, textTransform: "none" }}
            onClick={() => navigate("/setting/wallet")}
          >
            Back to Wallet
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" mb={2}>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <Select displayEmpty defaultValue="">
            <MenuItem value="">Transaction Type</MenuItem>
            <MenuItem value="credit">Credit</MenuItem>
            <MenuItem value="debit">Debit</MenuItem>
          </Select>
        </FormControl>

        <TextField
          placeholder="Search by AWB, Order, User"
          size="small"
          sx={{ flex: 1, minWidth: 260 }}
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
          size="small"
          sx={{ minWidth: 260 }}
          value="Date Range : 14 Aug 2025 to 21 Aug 2025"
          InputProps={{ readOnly: true }}
        />
      </Box>

      {/* Title for selected transaction */}
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>
        Transaction Details: {transactionId}
      </Typography>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>TRANSACTION ID</TableCell>
              <TableCell>USER ID</TableCell>
              <TableCell>ORDER ID</TableCell>
              <TableCell>AWB / LRN</TableCell>
              <TableCell>WEIGHT & ZONE</TableCell>
              <TableCell>DESCRIPTION</TableCell>
              <TableCell>ORDER PRICE</TableCell>
              <TableCell>CREDIT PRICE</TableCell>
              <TableCell>DEBIT PRICE</TableCell>
              <TableCell>DATE & TIME</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length > 0 ? (
              rows.map((r, idx) => (
                <TableRow key={`${r.transactionId}-${r.awb}-${idx}`}>
                  <TableCell>
                    <Typography color="primary" fontWeight="bold">
                      {r.transactionId}
                    </Typography>
                  </TableCell>
                  <TableCell>{r.user.name}</TableCell>
                  <TableCell>{r.orderId}</TableCell>
                  <TableCell>
                    <Typography sx={{ textDecoration: "underline" }}>{r.awb}</Typography>
                  </TableCell>
                  <TableCell>{r.weightZone}</TableCell>
                  <TableCell>{r.description}</TableCell>
                  <TableCell>₹ {r.orderPrice.toFixed(2)}</TableCell>
                  <TableCell>{r.credit == null ? "-" : `+₹${r.credit.toFixed(2)}`}</TableCell>
                  <TableCell>{r.debit == null ? "-" : `+₹${r.debit.toFixed(2)}`}</TableCell>
                  <TableCell>{r.dateTime}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No rows for {transactionId}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination (single page mock) */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
        <Typography variant="body2">Showing {rows.length} records</Typography>
        <Pagination count={1} page={1} shape="rounded" />
      </Box>
    </Box>
  );
}
