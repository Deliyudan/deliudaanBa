import React from "react";
import { useState, useMemo } from 'react';
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Grid, InputAdornment, TextField,
  Button, Select, FormControl, InputLabel,
  Checkbox, Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Paper,
  Stack, Chip, Pagination, Menu, MenuItem, ListItemIcon, Popover, List, ListItemButton,
  ListItemText, Autocomplete, Popper, OutlinedInput, Fab, ListItem, Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import { addDays, subDays, format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, isWithinInterval, addMonths, subMonths, setMonth, getMonth, setYear, getYear } from 'date-fns';
import IconButton from '@mui/material/IconButton';
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SearchIcon from "@mui/icons-material/Search";
import InventoryIcon from "@mui/icons-material/Inventory2";
import PhoneIcon from "@mui/icons-material/Phone";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import HelpCenterOutlinedIcon from "@mui/icons-material/HelpCenterOutlined";
import AssignmentReturnedOutlinedIcon from '@mui/icons-material/AssignmentReturnedOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// date
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import ReadyForPickup from "./ShipmentStates/ReadyForPickup"
import ReadyToShip from "./ShipmentStates/ReadyToShip"
import InTransitTable from "./ShipmentStates/InTransit";
import OutputDeliveryTable from "./ShipmentStates/OutputDelivery"
import AllShipmentsTable from "./ShipmentStates/AllShipments";
import DeliveredTable from "./ShipmentStates/Delivered";
import RTOInTransitTable from "./ShipmentStates/RTOIn-Transit";
import NewSaveOrderTable from "./ShipmentStates/NewSaveOrder"
import { allShipmentsData } from "./ShipmentStates/AllShipments"
import { deliveredData } from "./ShipmentStates/Delivered"
import { inTransitData } from "./ShipmentStates/InTransit"
import { OutputDeliveryData } from "./ShipmentStates/OutputDelivery"
import { ReadyForPickupData } from "./ShipmentStates/ReadyForPickup";
import { readyToShipData } from "./ShipmentStates/ReadyToShip";
import { rtoInTransitData } from "./ShipmentStates/RTOIn-Transit";
import { NewOrderData } from "./ShipmentStates/NewSaveOrder"

import MoreFiltersDialog from "./MoreFilter/Morefilters";

const MyOrderB2B = () => {
  const navigate = useNavigate();
  const handleUploadBulkOrder = () => {
    // navigate to bulk-order page
    navigate('/b2b/bulk-orderb2b');
  };
  const handleNewOrderShipment = () => {
    // navigate to bulk-order page
    navigate('/b2b/new/order');
  };
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState("LR");
  const open = Boolean(anchorEl);
  const [openMoreFilter, setOpenMoreFilter] = useState(false); // state for More Filters dialog

  const handleOpenMoreFilter = () => setOpenMoreFilter(true);
  const handleCloseMoreFilter = () => setOpenMoreFilter(false);

  const options = [
    { label: "LR (Multi-search)", value: "LR", icon: <LocalShippingIcon fontSize="small" /> },
    { label: "Order ID (Multi-search)", value: "Order ID", icon: <InventoryIcon fontSize="small" /> },
    { label: "Phone Number", value: "Phone", icon: <PhoneIcon fontSize="small" /> },
  ];



  const handleDownload = () => alert("Downloading shipments...");
  const handleNewOrder = () => alert("Creating a new order...");

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = (option) => {
    if (option) setSelected(option);
    setAnchorEl(null);
  };

  // pickup location
  const [selectedLocations, setSelectedLocations] = useState([]);
  const pickupLocations = [
    "Kuch nayaa h",
    "The Professional Couriers",
    "Shree Gurudev Enterprises",
    "Rama-Rama The Perfect Wear 01",
  ];

  const readyToShipData = [
    { awb: 'AWB123456789', orderId: 'ORD-A-001', manifestedDate: '23-08-2023', manifestedTime: '10:30 AM', pickup: 'Mumbai', delivery: 'Bangalore', zone: 'A', transport: 'Air', payment: 'COD' },
    { awb: 'AWB987654321', orderId: 'ORD-A-002', manifestedDate: '23-08-2023', manifestedTime: '11:00 AM', pickup: 'Delhi', delivery: 'Hyderabad', zone: 'B', transport: 'Road', payment: 'Prepaid' },
  ];



  // State to manage selected shipments across the entire page
  const [selectedShipments, setSelectedShipments] = useState([]);



  // State to manage which view is currently selected in the sidebar
  const [selectedView, setSelectedView] = useState('New Save Order');

  // A helper function to get the correct data array
  const getCurrentTableData = () => {
    switch (selectedView) {
      case 'New Save Order':
        return NewOrderData;
      case 'Ready To Ship':
        return readyToShipData;
      case 'Ready For Pickup':
        return ReadyForPickupData;
      case 'In Transit':
        return inTransitData;
      case 'RTO In-Transit':
        return rtoInTransitData;
      case 'Output Delivery':
        return OutputDeliveryData;
      case 'Delivered':
        return deliveredData;
      case 'All Shipments':
        return allShipmentsData;
      // Add other cases for different shipment states
      default:
        return [];
    }
  };

  const showActions = selectedShipments.length > 0;

  // Handlers for the checkboxes in the table
  const handleSelectAll = (event) => {
    const data = getCurrentTableData();
    if (event.target.checked) {
      setSelectedShipments(data.map((s) => s.awb));
    } else {
      setSelectedShipments([]);
    }
  };

  const handleSelectOne = (awb) => {
    setSelectedShipments((prev) =>
      prev.includes(awb) ? prev.filter((id) => id !== awb) : [...prev, awb]
    );
  };
  // Function to render the correct table based on the selected view
  const renderTableComponent = () => {
    switch (selectedView) {
      case 'New Save Order':
        return <NewSaveOrderTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />
      case 'Ready To Ship':
        return <ReadyToShip
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'Ready For Pickup':
        return <ReadyForPickup
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'In Transit':
        return <InTransitTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'RTO In-Transit':
        return <RTOInTransitTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'Output Delivery':
        return <OutputDeliveryTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'Delivered':
        return <DeliveredTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      case 'All Shipments':
        return <AllShipmentsTable
          selectedShipments={selectedShipments}
          handleSelectAll={handleSelectAll}
          handleSelectOne={handleSelectOne}
          status={selectedView} />;
      default:
        return null;
    }
  };

  // this is will pickup location

  // State for the Popover's anchor element
  const [pickupLocationMenuAnchor, setPickupLocationMenuAnchor] = useState(null);
  const pickupLocationHandleDateClick = (event) => {
    setPickupLocationMenuAnchor(event.currentTarget); // ✅ anchorEl must be a DOM element
  };

  const handlePickupLocationDateClose = () => {
    setPickupLocationMenuAnchor(null); // ✅ always reset to null
  };



  // this is only for transport mode
  // ===================== Transport Mode =====================
  const [anchorTransport, setAnchorTransport] = useState(null);
  const [selectedTransportModes, setSelectedTransportModes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const transportModes = ["Air", "Surface"];

  const handleTransportClick = (event) => setAnchorTransport(event.currentTarget);
  const handleTransportClose = () => setAnchorTransport(null);

  const handleToggleTransportMode = (mode) => {
    setSelectedTransportModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleClearAllTransportMode = () => setSelectedTransportModes([]);

  const filteredOptions = transportModes.filter((mode) =>
    mode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ===================== Payment Mode =====================
  const [anchorPayment, setAnchorPayment] = useState(null);
  const [selectedPaymentModes, setSelectedPaymentModes] = useState([]);

  const paymentModes = ["Cash on Delivery", "Pickup", "Prepaid", "Replacement"];

  const paymentModeHandleClick = (event) => setAnchorPayment(event.currentTarget);
  const paymentModeHandleClose = () => setAnchorPayment(null);

  const handleTogglePaymentMode = (mode) => {
    setSelectedPaymentModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleClearAllPaymentMode = () => setSelectedPaymentModes([]);



  // risk of return
  const [anchorRiskOfReturn, setAnchorRiskOfReturn] = useState(null);
  const [selectedRisks, setSelectedRisks] = useState([]);

  const riskOfReturnOptions = ["High", "Medium", "Low"];

  // Handlers
  const riskOfReturnHandleButtonClick = (event) => {
    setAnchorRiskOfReturn(event.currentTarget);
  };

  const riskOfReturnHandleClose = () => {
    setAnchorRiskOfReturn(null);
  };

  const riskOfReturnHandleToggle = (option) => {
    setSelectedRisks((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleClearAllRiskOfReturn = () => {
    setSelectedRisks([]);
  };



  // pickup location
  const [pickupSearchTerm, setPickupSearchTerm] = useState(""); // 👈 Add this

  // hide and show filter section
  const [filtersVisible, setFiltersVisible] = useState(false);



  const [selectedButton, setSelectedButton] = useState(null);





  // NEW Logic for dates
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

  // The Filter Section
  const FilterSection = (

    // second this is working fine
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid container spacing={2} alignItems="center">
        {/* Search Box */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 250 }}>
          <Button
            variant="outlined"
            onClick={handleClick}
            sx={{
              borderRadius: "6px 0 0 6px",
              px: 2,
              textTransform: "none",
              minWidth: "auto",
            }}
          >
            {selected}
          </Button>
          <TextField
            placeholder={`Search upto 100 ${selected}s`}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ flex: 1, borderRadius: "0 6px 6px 0" }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => handleClose(null)}
          >
            {options.map((option) => (
              <MenuItem
                key={option.value}
                selected={selected === option.value}
                onClick={() => handleClose(option.value)}
              >
                <ListItemIcon>{option.icon}</ListItemIcon>
                <ListItemText>{option.label}</ListItemText>
                {selected === option.value && <Typography color="primary">✓</Typography>}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        {/* Manifested Date */}
        <Grid item xs={6} sm={3} md={2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 14 }} />}
            // onClick={handleDateClick}
            onClick={() => setOpenCalendar(true)}
            sx={{
              whiteSpace: "nowrap",
              textTransform: "none",
              display: "inline-flex",
              fontSize: 11,
              alignItems: "center",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {formattedDateRange || "Manifested Date"}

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

        {/* Pickup Location */}
        <Grid item xs={6} sm={3} md={2.2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
            onClick={pickupLocationHandleDateClick}
            sx={{
              whiteSpace: "nowrap",
              textTransform: "none",
              minWidth: "auto",
              px: 1,
              fontSize: 12,
              justifyContent: "space-between",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {selectedLocations.length > 0 ? selectedLocations.join(", ") : "Pickup Location"}
          </Button>
          <Menu
            anchorEl={pickupLocationMenuAnchor}
            open={Boolean(pickupLocationMenuAnchor)}
            onClose={handlePickupLocationDateClose}
            PaperProps={{ style: { maxHeight: 300, width: 250 } }}
          >
            <Box sx={{ px: 1, pt: 0.5 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Search Pickup Location"
                value={pickupSearchTerm}
                onChange={(e) => setPickupSearchTerm(e.target.value)}
              />
            </Box>
            {pickupLocations
              .filter((loc) => loc.toLowerCase().includes(pickupSearchTerm.toLowerCase()))
              .map((loc) => (
                <MenuItem
                  key={loc}
                  value={loc}
                  onClick={() => {
                    if (selectedLocations.includes(loc)) {
                      setSelectedLocations(selectedLocations.filter((item) => item !== loc));
                    } else {
                      setSelectedLocations([...selectedLocations, loc]);
                    }
                  }}
                >
                  <Checkbox checked={selectedLocations.indexOf(loc) > -1} />
                  <ListItemText primary={loc} />
                </MenuItem>
              ))}
            <Box sx={{ px: 2, pb: 1, pt: 0.5, display: "flex", justifyContent: "space-between" }}>
              <Button size="small" color="error" onClick={() => setSelectedLocations([])} sx={{ textTransform: "none" }}>
                Clear All
              </Button>
              <Button variant="contained" size="small" onClick={handlePickupLocationDateClose} sx={{ borderRadius: "8px", textTransform: "none" }}>
                Done
              </Button>
            </Box>
          </Menu>
        </Grid>

        {/* Transport Mode */}
        <Grid item xs={6} sm={3} md={2.2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
            onClick={handleTransportClick}
            sx={{
              whiteSpace: "nowrap",
              textTransform: "none",
              minWidth: "auto",
              px: 1,
              fontSize: 12,
              justifyContent: "space-between",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {selectedTransportModes.length > 0 ? selectedTransportModes.join(", ") : "Transport Mode"}
          </Button>
          <Menu
            anchorEl={anchorTransport}
            open={Boolean(anchorTransport)}
            onClose={handleTransportClose}
            PaperProps={{ style: { maxHeight: 300, width: 220 } }}
          >
            <Box sx={{ px: 1, pt: 0.5 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Search Transport Mode"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>
            {filteredOptions.map((option) => (
              <MenuItem key={option} value={option} onClick={() => handleToggleTransportMode(option)}>
                <Checkbox checked={selectedTransportModes.indexOf(option) > -1} />
                <ListItemText primary={option} />
              </MenuItem>
            ))}
            <Box sx={{ px: 2, pb: 1, display: "flex", justifyContent: "space-between" }}>
              <Button onClick={handleClearAllTransportMode} sx={{ color: "red", textTransform: "none" }}>
                Clear All
              </Button>
              <Button variant="contained" size="small" onClick={handleTransportClose} sx={{ borderRadius: "8px", textTransform: "none" }}>
                Done
              </Button>
            </Box>
          </Menu>
        </Grid>

        {/* Payment Mode */}
        <Grid item xs={6} sm={3} md={2.2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
            onClick={paymentModeHandleClick}
            sx={{
              whiteSpace: "nowrap",
              textTransform: "none",
              minWidth: "auto",
              mx: 1,
              // px:1,
              fontSize: 12,
              alignItems: "center",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {selectedPaymentModes.length > 0 ? selectedPaymentModes.join(", ") : "Payment Mode"}
          </Button>
          <Popover
            open={Boolean(anchorPayment)}
            anchorEl={anchorPayment}
            onClose={paymentModeHandleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          >
            <List sx={{ width: 220, maxHeight: 250, overflow: "auto" }}>
              {paymentModes.map((name) => (
                <MenuItem key={name} value={name} onClick={() => handleTogglePaymentMode(name)}>
                  <Checkbox checked={selectedPaymentModes.includes(name)} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </List>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, borderTop: "1px solid #e0e0e0" }}>
              <Button onClick={handleClearAllPaymentMode} sx={{ color: "red", textTransform: "none" }}>Clear All</Button>
              <Button onClick={paymentModeHandleClose} variant="contained" color="primary" sx={{ textTransform: "none" }}>Done</Button>
            </Box>
          </Popover>
        </Grid>

        {/* Risk of Return */}
        <Grid item xs={6} sm={3} md={2.2}>
          <Button
            variant="outlined"
            fullWidth
            endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
            onClick={riskOfReturnHandleButtonClick}
            sx={{
              whiteSpace: "nowrap",
              textTransform: "none",
              fontSize: 12,
              justifyContent: "space-between",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {selectedRisks.length > 0 ? selectedRisks.join(", ") : "Risk Of Return"}
          </Button>
          <Popover
            open={Boolean(anchorRiskOfReturn)}
            anchorEl={anchorRiskOfReturn}
            onClose={riskOfReturnHandleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
          >
            <List sx={{ minWidth: 200, maxHeight: 200, overflowY: "auto" }}>
              {riskOfReturnOptions.map((option) => (
                <ListItemButton key={option} onClick={() => riskOfReturnHandleToggle(option)} sx={{ py: 0 }}>
                  <Checkbox edge="start" checked={selectedRisks.includes(option)} tabIndex={-1} disableRipple />
                  <ListItemText primary={option} />
                </ListItemButton>
              ))}
            </List>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, borderTop: "1px solid #e0e0e0" }}>
              <Button onClick={handleClearAllRiskOfReturn} sx={{ color: "red", textTransform: "none" }}>Clear All</Button>
              <Button variant="contained" color="primary" size="small" onClick={riskOfReturnHandleClose}>Done</Button>
            </Box>
          </Popover>
        </Grid>

        {/* More Filters */}
        <Grid item xs={6} sm={3} md={2}>
          <Button variant="contained" endIcon={<KeyboardArrowRightIcon />}
            onClick={handleOpenMoreFilter} // <-- open dialog
            sx={{
              // whiteSpace: "nowrap",
              // backgroundColor: "#f5f5f7",
              // color: "#000",
              // textTransform: "none"

              whiteSpace: "nowrap",
              textTransform: "none",
              fontSize: 12,
              justifyContent: "space-between",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
            More Filters
          </Button>
          {/* Dialog component */}
          <MoreFiltersDialog open={openMoreFilter} onClose={handleCloseMoreFilter} />
        </Grid>

      </Grid>
    </Box>

  );

  const buttons = [
    { label: "Print Shipping Label", icon: <PrintOutlinedIcon />, variant: "outlined" },
    { label: "Create Manifest", icon: <AssignmentReturnedOutlinedIcon />, variant: "outlined" },
    { label: "Handover to Courier Partner", icon: <LocalShippingOutlinedIcon />, variant: "outlined" },
    { label: "Need Help", icon: <HelpCenterOutlinedIcon />, variant: "outlined" },
    { label: "Bulk Ship Now", icon: <KeyboardArrowRightIcon />, variant: "contained", color: "primary" },
  ];
  // The Action Buttons section to show when items are selected
  const ActionButtons = (

    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid container spacing={2}>
        {buttons.map((btn, index) => {
          const isSelected = selectedButton === index;
          return (
            <Grid item key={index} xs="auto">
              <Button
                variant={btn.variant}
                startIcon={btn.icon}
                sx={{
                  whiteSpace: "nowrap",
                  textTransform: "none",
                  px: 2,
                  py: 1,
                  bgcolor: isSelected ? "primary.main" : "inherit",
                  color: isSelected ? "#fff" : "inherit",
                  "&:hover": {
                    bgcolor: isSelected ? "primary.dark" : undefined,
                    color: isSelected ? "#fff" : "inherit",
                  },
                  minWidth: "fit-content",
                }}
                onClick={() => setSelectedButton(index)}
              >
                {btn.label}
              </Button>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
        {/* Sidebar */}
        <Box sx={{ width: 140, borderRight: '1px solid #ddd', p: 2 }}>
          <Typography variant="h6" gutterBottom>Shipment States</Typography>
          {['New Save Order', 'Ready To Ship', 'Ready For Pickup', 'In Transit', 'RTO In-Transit', 'Output Delivery', 'Delivered', 'All Shipments'].map((item) => (
            <Typography
              key={item}
              sx={{
                py: 1,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontWeight: selectedView === item ? 'bold' : 'normal',
                color: selectedView === item ? 'primary.main' : 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
              onClick={() => setSelectedView(item)}
            >
              {item}
            </Typography>
          ))}
        </Box>

        {/* Main Content */}
        <Box sx={{ flex: 1, p: 3, overflowX: "auto" }}>

          {/* Top Bar */}
          <Box sx={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", mb: 3, gap: 1,
          }}>
            {/* Selected View - hidden on mobile */}
            <Box
              sx={{
                fontSize: "1.2rem", fontWeight: "bold", display: { xs: "none", sm: "block" }, // hide on xs screens
              }}>{selectedView}</Box>

            {/* Buttons */}
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", }}>
              <Button variant="contained" onClick={handleDownload}
                sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}> Download report </Button>
              <Button variant="outlined" onClick={handleUploadBulkOrder}
                sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}>Upload bulk Shipments</Button>
              <Button variant="contained" color="primary" onClick={handleNewOrderShipment}
                sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}> New Order</Button>
            </Box>
          </Box>


          {/* Conditional Rendering for Filters or Action Buttons */}
          {showActions ? ActionButtons : FilterSection}

          {/* Pickup Reminder */}

          <Paper

            sx={{
              display: { xs: "none", sm: "flex" }, // responsive
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
              borderRadius: "8px",
              mb: 2,
            }}

          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AccessTimeIcon sx={{ color: "text.secondary" }} />
              <Typography>Schedule pickup within <b>22.47 Hrs</b> to ensure a pickup happens tomorrow.</Typography>
            </Box>
            {/* Button hidden on xs screens */}
            <Button
              variant="contained"
              sx={{
                bgcolor: "#212121", color: "#fff", display: { xs: "none", sm: "inline-flex" }, // hide on mobile
              }}
            >Add All Orders to Pickup</Button>
          </Paper>


          {/* Orders Table */}

          {/* Orders Table - this is the dynamic part */}
          <Box sx={{ position: 'relative' }}>
            {renderTableComponent()}

            {/* Pagination and View Options */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2" color="text.secondary">Showing 1 - {readyToShipData.length} of {readyToShipData.length}</Typography>
                <Typography variant="body2" color="text.secondary">|</Typography>
                <Typography variant="body2" color="text.secondary">Show</Typography>
                <select style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '4px 8px' }}>
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
                <Typography variant="body2" color="text.secondary">per page</Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2">1</Typography>
                <Button variant="text" size="small"><Typography variant="body2">Go to Page</Typography></Button>
                <Pagination count={1} page={1} />
              </Stack>
            </Box>


          </Box>
        </Box>

      </Box>
    </LocalizationProvider>
  );
};

export default MyOrderB2B;
