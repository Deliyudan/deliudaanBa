import React from "react";
import { useState, useMemo } from 'react';
import {
  Box, Typography, TextField, Button, Table, TableHead, TableRow,
  TableCell, Grid,
  TableBody, TableContainer, Paper, Chip, Link,
  Stack, List, ListItemButton, ListItemText, Popover,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { addDays, subDays, format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, isWithinInterval, addMonths, subMonths, setMonth, getMonth, setYear, getYear } from 'date-fns';
import CreateClaimModal from "./CreateClaimModal";

export default function WeightMismatchTable() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const today = new Date();
  const [value, setValue] = useState([null, null]);
  const [activePreset, setActivePreset] = useState('');
  const [displayDate, setDisplayDate] = useState(today);
  const [openCalendar, setOpenCalendar] = useState(false);

  const data = [
    {
      awb: "39173710003356",
      raisedOn: "23 Aug, 2025 11:32 PM",
      status: "Delivered",
      manifestedWeight: "1000 g",
      chargedWeight: "440 g (-560.00 g)",
      costDiff: "- ₹15.58",
    },
    {
      awb: "39173710002866",
      raisedOn: "10 Aug, 2025 11:45 PM",
      status: "Delivered",
      manifestedWeight: "1000 g",
      chargedWeight: "180 g (-820.00 g)",
      costDiff: "- ₹40.73",
    },
    {
      awb: "39173710002984",
      raisedOn: "10 Aug, 2025 03:58 AM",
      status: "Delivered",
      manifestedWeight: "1000 g",
      chargedWeight: "1040 g (+40.00 g)",
      costDiff: "+ ₹15.56",
    },
    // Add more rows as needed
  ];
  const filteredData = data.filter((row) =>
    row.awb.includes(search)
  );


  const getDaysInMonth = (date) => {
    const start = startOfWeek(startOfMonth(date));
    const days = [];
    for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
      days.push(addDays(start, i));
    }
    return days;
  };

  const LeftArrow = () => <ChevronLeftIcon />;
  const RightArrow = () => <ChevronRightIcon />;

  const setPresetRange = (preset) => {
    setActivePreset(preset);
    let startDate = null;
    let endDate = null;

    switch (preset) {
      case 'Today':
        startDate = today;
        endDate = today;
        break;
      case 'Yesterday':
        startDate = subDays(today, 1);
        endDate = subDays(today, 1);
        break;
      case 'This Week':
        startDate = startOfWeek(today);
        endDate = endOfWeek(today);
        break;
      case 'Last Week':
        startDate = startOfWeek(subDays(today, 7));
        endDate = endOfWeek(subDays(today, 7));
        break;
      case 'This Month':
        startDate = startOfMonth(today);
        endDate = endOfMonth(today);
        break;
      case 'Last Month':
        startDate = startOfMonth(subDays(today, 30));
        endDate = endOfMonth(subDays(today, 30));
        break;
      case 'Custom':
        startDate = null;
        endDate = null;
        break;
      default:
        break;
    }
    setValue([startDate, endDate]);
  };

  // Function to close the dialog
  const handleCloseCalendar = () => {
    setOpenCalendar(false);
  };

  // Function to reset the date picker to initial state
  const handleReset = () => {
    setValue([null, null]);
    setActivePreset('');
    setDisplayDate(today);
  };

  const handleDone = () => {
    handleCloseCalendar();
  };

  const handleDayClick = (day) => {
    setActivePreset('Custom');
    const [start, end] = value;
    if (!start || (start && end)) {
      setValue([day, null]);
    } else {
      if (day < start) {
        setValue([day, start]);
      } else {
        setValue([start, day]);
      }
    }
  };

  const formattedDateRange = useMemo(() => {
    if (value[0] && value[1]) {
      const start = format(value[0], 'd LLL yyyy');
      const end = format(value[1], 'd LLL yyyy');
      return `${start} to ${end}`;
    }
    return '';
  }, [value]);

  const presets = [
    'Today',
    'Yesterday',
    'This Week',
    'Last Week',
    'This Month',
    'Last Month',
    'Custom',
  ];

  const daysInMonth = useMemo(() => getDaysInMonth(displayDate), [displayDate]);
  const [open, setOpen] = useState(true);

  return (
    <Box p={3} sx={{ background: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>Weight Mismatch</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined">Download CSV</Button>
          <Button variant="contained" onClick={() => navigate('/disputes/create_claim')}>New Claim</Button>
        </Stack>
      </Box>

      {/* Search & Filter */}
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <TextField
          label="Search by AWB"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button variant="outlined" onClick={() => setOpenCalendar(true)}>
          {formattedDateRange || "Select Date Range"}
        </Button>
        <Button onClick={handleReset} variant="text" size="small" sx={{
          textTransform: 'none',
          color: '#1a73e8',
          '&:hover': { backgroundColor: 'rgba(26, 115, 232, 0.04)' }
        }}>
          Reset
        </Button>
      </Box>

      {/* Calendar Dialog */}
      <Dialog
        open={openCalendar}
        onClose={handleCloseCalendar}
        PaperProps={{
          sx: {
            width: '480px',
            maxHeight: '480px',
            height: '480px', // For a fixed height
            overflowX: 'hidden'
          }
        }}

      >
        <DialogContent sx={{ p: 0, '&:first-of-type': { pt: 0 } }}>
          <Paper elevation={0} sx={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 4,
          }}>
            <Grid container sx={{ flexGrow: 1 }}>
              {/* Sidebar */}
              <Grid item xs={4}>
                <Box sx={{
                  borderRight: '1px solid #e0e0e0',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}>
                  <List component="nav" sx={{ py: 2 }}>
                    {presets.map((preset) => (
                      <ListItemButton
                        key={preset}
                        onClick={() => setPresetRange(preset)}
                        selected={activePreset === preset}
                        sx={{
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(26, 115, 232, 0.1)',
                            color: '#1a73e8',
                            borderLeft: '4px solid #1a73e8',
                            pl: 2,
                            '&:hover': { backgroundColor: 'rgba(26, 115, 232, 0.15)' },
                          },
                          paddingY: '12px'
                        }}
                      >
                        <ListItemText primary={preset} />
                      </ListItemButton>
                    ))}
                  </List>
                </Box>
              </Grid>

              {/* Calendar */}
              <Grid item xs={8} sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', mb: 2 }}>
                  <IconButton onClick={() => setDisplayDate(subMonths(displayDate, 1))}><LeftArrow /></IconButton>
                  <Typography variant="h6" sx={{ flexGrow: 1, textAlign: 'center' }}>
                    {format(displayDate, 'LLLL yyyy')}
                  </Typography>
                  <IconButton onClick={() => setDisplayDate(addMonths(displayDate, 1))}><RightArrow /></IconButton>
                </Box>

                {/* Week headers */}
                <Grid container spacing={0} sx={{ textAlign: 'center' }}>
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                    <Grid item xs key={day}>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{day}</Typography>
                    </Grid>
                  ))}
                </Grid>

                {/* Calendar Days */}
                <Grid container spacing={0} sx={{ mt: 1 }}>
                  {daysInMonth.map((day) => {
                    const isSelected = value[0] && value[1] && isWithinInterval(day, { start: value[0], end: value[1] });
                    const isStart = value[0] && isSameDay(day, value[0]);
                    const isEnd = value[1] && isSameDay(day, value[1]);
                    const isCurrentMonth = getMonth(day) === getMonth(displayDate);

                    return (
                      <Grid item xs key={day.toISOString()} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                        <Box sx={{
                          position: 'relative',
                          width: 36,
                          height: 36,
                          borderRadius: '999px',
                          backgroundColor: isSelected ? 'rgba(26, 115, 232, 0.1)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <Button
                            variant="text"
                            onClick={() => handleDayClick(day)}
                            sx={{
                              minWidth: 36,
                              height: 36,
                              borderRadius: '999px',
                              backgroundColor: (isStart || isEnd) ? '#1a73e8' : 'transparent',
                              color: (isStart || isEnd) ? 'white' : (isCurrentMonth ? 'inherit' : 'text.disabled'),
                              '&:hover': {
                                backgroundColor: (isStart || isEnd) ? '#1565c0' : 'rgba(26, 115, 232, 0.1)',
                                color: (isStart || isEnd) ? 'white' : '#1a73e8',
                              }
                            }}
                          >
                            {format(day, 'd')}
                          </Button>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </Grid>
            </Grid>
            <DialogActions sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
              <Button onClick={handleReset} sx={{ textTransform: 'none', mr: 1, color: '#1a73e8' }}>Clear</Button>
              <Button onClick={handleDone} variant="contained" sx={{
                textTransform: 'none',
                backgroundColor: '#1a73e8',
                '&:hover': { backgroundColor: '#1565c0' }
              }}>
                Done
              </Button>
            </DialogActions>
          </Paper>
        </DialogContent>
      </Dialog>
      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>AWB</TableCell>
              <TableCell>Raised On</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Manifested Weight</TableCell>
              <TableCell>Charged Weight</TableCell>
              <TableCell>Shiping Price</TableCell>
              <TableCell>Sorter Images</TableCell>
              <TableCell>Raise Claim</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.map((row) => (
              <TableRow key={row.awb}>
                <TableCell>

                  <Typography sx={{ color: "blue", cursor: "pointer" }}>{row.awb}</Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: 10 }}>Order54</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontWeight: 600 }}>currier partner</Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: 10 }}>{row.raisedOn}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    color={row.status === "Delivered" ? "success" : "default"}
                    size="small"
                  />
                </TableCell>
                <TableCell>{row.manifestedWeight}</TableCell>
                <TableCell>{row.chargedWeight}</TableCell>
                <TableCell sx={{ color: row.costDiff.includes("+") ? "red" : "green" }}>
                  <Typography>Old price {row.costDiff}</Typography>
                  <Typography>New price {row.costDiff}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ color: "blue", cursor: "pointer" }}>
                    <VisibilityIcon fontSize="small" /> View Image
                  </Typography>
                </TableCell>
                <TableCell>
                  {/* <Typography sx={{ color: "blue", cursor: "pointer" }}>
                    <HelpOutlineIcon fontSize="small" /> Raise Claim
                  </Typography> */}
                  <Button onClick={() => setOpen(true)}>Raise Claim</Button>
                  <CreateClaimModal open={open} onClose={() => setOpen(false)} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}