
import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import * as XLSX from "xlsx";

const rows = [
  {
    id: 1,
    username: "Dr. Gautam",
    totalOrders: 120,
    cargoDomestic: 80,     
    perDayCommission: "₹ 450.00",
    transferCommission: "₹ 220.00"
  },
  {
    id: 2,
    username: "Ramesh",
    totalOrders: 90,
    cargoDomestic: 60,
    perDayCommission: "₹ 300.00",
    transferCommission: "₹ 150.00"
  }
];

export default function WalletDashboard() {

  // ================= Download Excel =================
  const downloadExcel = () => {
    const excelData = rows.map((row, index) => ({
      "Sr No": index + 1,
      Username: row.username,
      "Total Orders": row.totalOrders,
      "Cargo Orders": row.cargoDomestic,
      "Domestic Orders": row.totalOrders - row.cargoDomestic,
      "Per Day Commission": row.perDayCommission,
      "Transfer Commission": row.transferCommission
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Commission Report");

    XLSX.writeFile(workbook, "wallet_commission_report.xlsx");
  };

  return (
    <Box sx={{ padding: 3 }}>
      {/* ======= TOP CARDS ======= */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Typography fontWeight={600} color="text.secondary">
                Current Balance
              </Typography>
              <Typography variant="h5" color="green">
                ₹ 3,022.34
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Typography fontWeight={600} color="text.secondary">
                Total Credit
              </Typography>
              <Typography variant="h5">₹ 5,178.25</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Typography fontWeight={600} color="text.secondary">
                Total Debit
              </Typography>
              <Typography variant="h5">₹ 4,050.11</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ======= TABLE SECTION ======= */}
      <Box mt={4}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" fontWeight={600}>
            Distributor Commission Report
          </Typography>

          {/* Excel Button */}
          <button
            onClick={downloadExcel}
            style={{
              padding: "8px 14px",
              color: "#fff",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            Download Report
          </button>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Sr No</b></TableCell>
                <TableCell><b>Username</b></TableCell>
                <TableCell><b>Total Orders</b></TableCell>
                <TableCell><b>Cargo Orders</b></TableCell>
                <TableCell><b>Domestic Orders</b></TableCell>
                <TableCell><b>Per Day Commission</b></TableCell>
                <TableCell><b>Transfer Commission</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row, index) => {
                const domesticOrders = row.totalOrders - row.cargoDomestic;

                return (
                  <TableRow key={row.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{row.username}</TableCell>
                    <TableCell>{row.totalOrders}</TableCell>
                    <TableCell>{row.cargoDomestic}</TableCell>
                    <TableCell>{domesticOrders}</TableCell>
                    <TableCell>{row.perDayCommission}</TableCell>
                    <TableCell>{row.transferCommission}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}
