import React, { useState } from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Select,
  MenuItem,
  FormControl,
  IconButton,
  Pagination,
  useMediaQuery,
  Drawer,
} from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import MenuIcon from "@mui/icons-material/Menu";
import { useSelector } from "react-redux";
import {addLog} from "./activitySlice";

// Sidebar sections
const menuItems = [
  "Bulk Order Import",
  "Bulk Courier Assign",
  "Bulk Courier Reassign",
  "Bulk Pickup Schedule",
  "Bulk Invoice Download",
  "Bulk Label Download",
  "Bulk LM Label Download (International)",
  "Bulk Manifest Download",
  "Bulk NDR Escalation",
  "Bulk Proof of Delivery",
  "Bulk Weight Discrepancy",
  "Bulk Order Data Download",
  "Bulk Return",
  "Bulk Exchange",
  "Channel Synced Orders",
  "Weight Insights Update",
  "CATALOG",
  "Channel Catalog Import",
  "Master Catalog Import",
  "ONDC Catalog Import",
  "ONDC Catalog Download",
];

// 🔹 Helper: check if a date string is within N days
const isWithinDays = (dateStr, days) => {
  const logDate = new Date(dateStr.split("|")[0].trim()); // just the date part
  const now = new Date();
  const diff = (now - logDate) / (1000 * 60 * 60 * 24);
  return diff <= days;
};

export default function ActivityFileB2B() {
  const [filter, setFilter] = useState("Last 30 days");
  const [selected, setSelected] = useState("Bulk Label Download");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const rowsPerPage = 5;
  const logsBySection = useSelector((state) => state.activity.logsBySection);
  const allRows = logsBySection?.[selected] || [];

  // 🔹 Filter by date
  let days = 30;
  if (filter === "Last 7 days") days = 7;
  if (filter === "Last 90 days") days = 90;
  const rows = allRows.filter((r) => isWithinDays(r.start, days));

  // 🔹 Pagination
  const totalPages = Math.ceil(rows.length / rowsPerPage) || 1;
  const paginatedRows = rows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const isMobile = useMediaQuery("(max-width:900px)");

  // Sidebar list (shared between desktop + drawer)
  const SidebarContent = (
    <Box sx={{ width: 250, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        ORDERS
      </Typography>
      <List>
        {menuItems.map((text) => (
          <ListItemButton
            key={text}
            selected={selected === text}
            onClick={() => {
              setSelected(text);
              setPage(1);
              setDrawerOpen(false);
            }}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              "&.Mui-selected": {
                bgcolor: "#e8f0fe",
                color: "#1976d2",
                fontWeight: "bold",
              },
            }}
          >
            <ListItemText primary={text} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh", p: 2 }}>
      {/* 🔹 Page Header */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          gap: 2,
        }}
      >
        <Typography variant="h5">Bulk Activity Log</Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <Select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <MenuItem value="Last 7 days">Last 7 days</MenuItem>
              <MenuItem value="Last 30 days">Last 30 days</MenuItem>
              <MenuItem value="Last 90 days">Last 90 days</MenuItem>
            </Select>
          </FormControl>

          {isMobile && (
            <IconButton onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* 🔹 Content Area */}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: 2,
        }}
      >
        {/* Sidebar (Desktop) */}
        {!isMobile && <Paper elevation={3} sx={{ borderRadius: 2 }}>{SidebarContent}</Paper>}

        {/* Sidebar (Mobile Drawer) */}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          {SidebarContent}
        </Drawer>

        {/* Table Section */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            {selected}
          </Typography>

          <Paper elevation={3} sx={{ borderRadius: 2, overflow: "hidden" }}>
            <TableContainer>
              <Table size="small">
                <TableHead sx={{ bgcolor: "#f5f5f5" }}>
                  <TableRow>
                    <TableCell>Start Time</TableCell>
                    <TableCell>End Time</TableCell>
                    <TableCell>Total Count</TableCell>
                    <TableCell>Success Count</TableCell>
                    <TableCell>Error Count</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedRows.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell>{row.start}</TableCell>
                      <TableCell>{row.end}</TableCell>
                      <TableCell>{row.total}</TableCell>
                      <TableCell>{row.success}</TableCell>
                      <TableCell>{row.error}</TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <IconButton size="small" color="primary">
                            <FileDownloadIcon fontSize="small" />
                          </IconButton>
                          {row.error > 0 && (
                            <IconButton size="small" color="error">
                              <ErrorOutlineIcon fontSize="small" />
                            </IconButton>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                  {paginatedRows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Footer Pagination */}
          <Box
            sx={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 2,
              gap: 1,
            }}
          >
            <Typography variant="body2">
              Items per page: {rowsPerPage}
            </Typography>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}