import React from "react";
import { useState, useMemo } from 'react';
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Button, TextField, Grid, Select, Dialog, DialogTitle, DialogContent, DialogActions,
  MenuItem, Table, TableHead, TableBody, TableRow, Popover, List, ListItemText, ListItemButton,
  TableCell, TableContainer, Paper, IconButton, Checkbox, Pagination, InputAdornment,
} from "@mui/material";
import { addDays, subDays, format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, isWithinInterval, addMonths, subMonths, setMonth, getMonth, setYear, getYear } from 'date-fns';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import SearchIcon from "@mui/icons-material/Search";
import PickupRequestDialog from "./MyOrderCreate/CreatePickupRequest"
// CreatePickupRequest
const PickupRequestsB2B = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [open, setOpen] = useState(false);
  // Sample table rows (replace with API data)
  const rows = [
    {
      id: "234359548",
      requestedOn: "20 Aug 2025",
      status: "Scheduled",
      location: "Gurudatta 1",
      picked: "0/1",
      pickupDate: "21 Aug 2025",
      lastUpdate: "20 Aug 2025 Scheduled",
    },
    {
      id: "234305776",
      requestedOn: "20 Aug 2025",
      status: "Scheduled",
      location: "Mahalunge Ingle jijai complex",
      picked: "0/1",
      pickupDate: "21 Aug 2025",
      lastUpdate: "20 Aug 2025 Scheduled",
    },
  ];

  const handleCreatePickupRequest = () => {
    // navigate to pickup request page
    navigate("/pickup-request/create");
  };


  // ===================== Status =====================

  const status = ["Pending", "In Progress", "Completed", "Cancelled"];
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [openStatus, setOpenStatus] = useState(false);

  const handleChangeStatus = (event) => {
    setSelectedStatus(event.target.value);
  };

  const handleClearAllStatus = () => {
    setSelectedStatus([]);
  };

  const handleCloseStatus = () => {
    setOpenStatus(false);
  };



  // ===================== Location =====================

  const location = ["Khandwa", "Gurudatta 1", "Mahalunge"];
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [openLocation, setOpenLocation] = useState(false);

  const handleChangeLocation = (event) => {
    setSelectedLocation(event.target.value);
  };

  const handleClearAllLocation = () => {
    setSelectedLocation([]);
  };

  const handleCloseLocation = () => {
    setOpenLocation(false);
  };

  //Calendar NEW Logic for dates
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


  const tomorrow = addDays(today, 1);

const defaultDateRange = `${format(today, "dd MMM yyyy")} to ${format(
  tomorrow,
  "dd MMM yyyy"
)}`;
  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          Pickup Requests
        </Typography>
        <Button
          variant="contained"
          sx={{ borderRadius: "8px", background: "#000" }}
          onClick={() => setOpen(true)}
        >
          + Create Pickup Request
        </Button>
        <PickupRequestDialog open={open} onClose={() => setOpen(false)} />
      </Box>

      {/* Filters */}
      <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            placeholder="Search pickup ID"
            size="small"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>


        {/* Calendar Date */}
        <Grid item xs={6} sm={3} md={2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 14 }} />}
            // onClick={handleDateClick}
            onClick={() => setOpenCalendar(true)}
            // sx={{
            //   whiteSpace: "nowrap",
            //   textTransform: "none",
            //   display: "inline-flex",
            //   fontSize: 11,
            //   alignItems: "center",
            //   overflow: "hidden",
            //   textOverflow: "ellipsis",
            // }}
            sx={{
              whiteSpace: "normal",   // allow multi-line
              wordBreak: "break-word", // wrap long text
              textTransform: "none",
              fontSize: 11,
              lineHeight: 1.2,
              textAlign: "left",      // align neatly inside button
              alignItems: "flex-start",
            }}
            
          >
            {formattedDateRange || defaultDateRange}

          </Button>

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

        </Grid>

        <Grid item xs={12} md={3} sm={3}>
          <Select
            multiple
            displayEmpty
            fullWidth
            size="small"
            open={openStatus}
            onOpen={() => setOpenStatus(true)}
            onClose={handleCloseStatus}
            value={selectedStatus}
            onChange={handleChangeStatus}
            renderValue={(selected) =>
              selected.length === 0 ? "Status" : selected.join(", ")
            }
            MenuProps={{
              PaperProps: {
                sx: {
                  maxHeight: 250,
                  width: 250,
                },
              },
            }}
          >
            {status.map((name) => (
              <MenuItem key={name} value={name}>
                <Checkbox checked={selectedStatus.includes(name)} />
                <ListItemText primary={name} />
              </MenuItem>
            ))}

            {/* Footer with Clear & Done */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1,
                borderTop: "1px solid #e0e0e0",
              }}
            >
              <Button
                onClick={handleClearAllStatus}
                sx={{ color: "red", textTransform: "none" }}
              >
                Clear All
              </Button>
              <Button
                onClick={handleCloseStatus}
                variant="contained"
                color="primary"
                sx={{ textTransform: "none" }}
              >
                Done
              </Button>
            </Box>
          </Select>
        </Grid>


        <Grid item xs={12} md={3}>
          <Select
            multiple
            displayEmpty
            fullWidth
            size="small"
            open={openLocation}
            onOpen={() => setOpenLocation(true)}
            onClose={handleCloseLocation}
            value={selectedLocation}
            onChange={handleChangeLocation}
            renderValue={(selected) =>
              selected.length === 0 ? "Pickup Location" : selected.join(", ")
            }
            MenuProps={{
              PaperProps: {
                sx: {
                  maxHeight: 250,
                  width: 250,
                },
              },
            }}
          >
            {location.map((name) => (
              <MenuItem key={name} value={name}>
                <Checkbox checked={selectedLocation.includes(name)} />
                <ListItemText primary={name} />
              </MenuItem>
            ))}

            {/* Footer with Clear & Done */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1,
                borderTop: "1px solid #e0e0e0",
              }}
            >
              <Button
                onClick={handleClearAllLocation}
                sx={{ color: "red", textTransform: "none" }}
              >
                Clear All
              </Button>
              <Button
                onClick={handleCloseLocation}
                variant="contained"
                color="primary"
                sx={{ textTransform: "none" }}
              >
                Done
              </Button>
            </Box>
          </Select>
        </Grid>
      </Grid>



      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox />
              </TableCell>
              <TableCell>Pickup ID</TableCell>
              <TableCell>Requested On</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Pickup Location</TableCell>
              <TableCell>Picked / Expected AWBs</TableCell>
              <TableCell>Pickup Date</TableCell>
              <TableCell>Last Update</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i}>
                <TableCell padding="checkbox">
                  <Checkbox />
                </TableCell>
                <TableCell>
                  <Button variant="text">{row.id}</Button>
                </TableCell>
                <TableCell>{row.requestedOn}</TableCell>
                <TableCell>
                  <Box
                    sx={{
                      color:
                        row.status === "Scheduled"
                          ? "#e6a700"
                          : row.status === "Picked"
                            ? "green"
                            : row.status === "Cancelled"
                              ? "red"
                              : "gray",
                      fontWeight: "bold",
                    }}
                  >
                    {row.status}
                  </Box>
                </TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.picked}</TableCell>
                <TableCell>{row.pickupDate}</TableCell>
                <TableCell>{row.lastUpdate}</TableCell>
                <TableCell>
                  <Button size="small" color="primary">
                    Raise Issue
                  </Button>
                  <Button size="small" color="error">
                    Cancel Pickup
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
        }}
      >
        <Typography variant="body2">
          Showing 1 - {rows.length} of 25
        </Typography>
        <Pagination count={5} color="primary" />
      </Box>
    </Box>
  );
};

export default PickupRequestsB2B;
