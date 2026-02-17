// import React from "react";
// import { useState, useMemo } from 'react';
// import { useNavigate } from "react-router-dom";
// import {
//   Box, Typography, Grid, InputAdornment, TextField,
//   Button, Select, FormControl, InputLabel,
//   Checkbox, Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Paper,
//   Stack, Chip, Pagination, Menu, MenuItem, ListItemIcon, Popover, List, ListItemButton,
//   ListItemText, Autocomplete, Popper, OutlinedInput, Fab, ListItem, Dialog, DialogTitle, DialogContent, DialogActions,
// } from "@mui/material";
// import { addDays, subDays, format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, isWithinInterval, addMonths, subMonths, setMonth, getMonth, setYear, getYear } from 'date-fns';
// import IconButton from '@mui/material/IconButton';
// import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import SearchIcon from "@mui/icons-material/Search";
// import InventoryIcon from "@mui/icons-material/Inventory2";
// import PhoneIcon from "@mui/icons-material/Phone";
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import HelpCenterOutlinedIcon from "@mui/icons-material/HelpCenterOutlined";
// import AssignmentReturnedOutlinedIcon from '@mui/icons-material/AssignmentReturnedOutlined';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// // date
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// import ReadyForPickup from "./ShipmentStates/ReadyForPickup"
// import ReadyToShip from "./ShipmentStates/ReadyToShip"
// import InTransitTable from "./ShipmentStates/InTransit";
// import OutputDeliveryTable from "./ShipmentStates/OutputDelivery"
// import AllShipmentsTable from "./ShipmentStates/AllShipments";
// import DeliveredTable from "./ShipmentStates/Delivered";
// import RTOInTransitTable from "./ShipmentStates/RTOIn-Transit";
// import NewSaveOrderTable from "./ShipmentStates/NewSaveOrder"
// import { allShipmentsData } from "./ShipmentStates/AllShipments"
// import { deliveredData } from "./ShipmentStates/Delivered"
// import { inTransitData } from "./ShipmentStates/InTransit"
// import { OutputDeliveryData } from "./ShipmentStates/OutputDelivery"
// import { ReadyForPickupData } from "./ShipmentStates/ReadyForPickup";
// import { readyToShipData } from "./ShipmentStates/ReadyToShip";
// import { rtoInTransitData } from "./ShipmentStates/RTOIn-Transit";
// import { NewOrderData } from "./ShipmentStates/NewSaveOrder"

// import MoreFiltersDialog from "./MoreFilter/Morefilters";

// const MyOrder = () => {
//   const navigate = useNavigate();
//   const handleUploadBulkOrder = () => {
//     // navigate to bulk-order page
//     navigate("/shipment/bulk-order");
//   };
//   const handleNewOrderShipment = () => {
//     // navigate to bulk-order page
//     navigate("/new/order");
//   };
//   const [menuAnchor, setMenuAnchor] = useState(null);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selected, setSelected] = useState("AWB");
//   const open = Boolean(anchorEl);
//   const [openMoreFilter, setOpenMoreFilter] = useState(false); // state for More Filters dialog

//   const handleOpenMoreFilter = () => setOpenMoreFilter(true);
//   const handleCloseMoreFilter = () => setOpenMoreFilter(false);

//   const options = [
//     { label: "AWB (Multi-search)", value: "AWB", icon: <LocalShippingIcon fontSize="small" /> },
//     { label: "Order ID (Multi-search)", value: "Order ID", icon: <InventoryIcon fontSize="small" /> },
//     { label: "Phone Number", value: "Phone", icon: <PhoneIcon fontSize="small" /> },
//   ];

//   const handleDownload = () => alert("Downloading shipments...");
//   const handleNewOrder = () => alert("Creating a new order...");

//   const handleClick = (event) => setAnchorEl(event.currentTarget);
//   const handleClose = (option) => {
//     if (option) setSelected(option);
//     setAnchorEl(null);
//   };

//   // pickup location
//   const [selectedLocations, setSelectedLocations] = useState([]);
//   const pickupLocations = [
//     "Kuch nayaa h",
//     "The Professional Couriers",
//     "Shree Gurudev Enterprises",
//     "Rama-Rama The Perfect Wear 01",
//   ];

//   const readyToShipData = [
//     { awb: 'AWB123456789', orderId: 'ORD-A-001', manifestedDate: '23-08-2023', manifestedTime: '10:30 AM', pickup: 'Mumbai', delivery: 'Bangalore', zone: 'A', transport: 'Air', payment: 'COD' },
//     { awb: 'AWB987654321', orderId: 'ORD-A-002', manifestedDate: '23-08-2023', manifestedTime: '11:00 AM', pickup: 'Delhi', delivery: 'Hyderabad', zone: 'B', transport: 'Road', payment: 'Prepaid' },
//   ];

//   // State to manage selected shipments across the entire page
//   const [selectedShipments, setSelectedShipments] = useState([]);

//   // State to manage which view is currently selected in the sidebar
//   const [selectedView, setSelectedView] = useState('New Save Order');

//   // A helper function to get the correct data array
//   const getCurrentTableData = () => {
//     switch (selectedView) {
//       case 'New Save Order':
//         return NewOrderData;
//       case 'Ready To Ship':
//         return readyToShipData;
//       case 'Ready For Pickup':
//         return ReadyForPickupData;
//       case 'In Transit':
//         return inTransitData;
//       case 'RTO In-Transit':
//         return rtoInTransitData;
//       case 'Output Delivery':
//         return OutputDeliveryData;
//       case 'Delivered':
//         return deliveredData;
//       case 'All Shipments':
//         return allShipmentsData;
//       // Add other cases for different shipment states
//       default:
//         return [];
//     }
//   };

//   const showActions = selectedShipments.length > 0;

//   // Handlers for the checkboxes in the table
//   const handleSelectAll = (event) => {
//     const data = getCurrentTableData();
//     if (event.target.checked) {
//       setSelectedShipments(data.map((s) => s.awb));
//     } else {
//       setSelectedShipments([]);
//     }
//   };

//   const handleSelectOne = (awb) => {
//     setSelectedShipments((prev) =>
//       prev.includes(awb) ? prev.filter((id) => id !== awb) : [...prev, awb]
//     );
//   };
//   // Function to render the correct table based on the selected view
//   const renderTableComponent = () => {
//     switch (selectedView) {
//       case 'New Save Order':
//         return <NewSaveOrderTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />
//       case 'Ready To Ship':
//         return <ReadyToShip
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'Ready For Pickup':
//         return <ReadyForPickup
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'In Transit':
//         return <InTransitTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'RTO In-Transit':
//         return <RTOInTransitTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'Output Delivery':
//         return <OutputDeliveryTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'Delivered':
//         return <DeliveredTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       case 'All Shipments':
//         return <AllShipmentsTable
//           selectedShipments={selectedShipments}
//           handleSelectAll={handleSelectAll}
//           handleSelectOne={handleSelectOne}
//           status={selectedView} />;
//       default:
//         return null;
//     }
//   };

//   // this is will pickup location

//   // State for the Popover's anchor element
//   const [pickupLocationMenuAnchor, setPickupLocationMenuAnchor] = useState(null);
//   const pickupLocationHandleDateClick = (event) => {
//     setPickupLocationMenuAnchor(event.currentTarget); // ✅ anchorEl must be a DOM element
//   };

//   const handlePickupLocationDateClose = () => {
//     setPickupLocationMenuAnchor(null); // ✅ always reset to null
//   };

//   // this is only for transport mode
//   // ===================== Transport Mode =====================
//   const [anchorTransport, setAnchorTransport] = useState(null);
//   const [selectedTransportModes, setSelectedTransportModes] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   const transportModes = ["Air", "Surface"];

//   const handleTransportClick = (event) => setAnchorTransport(event.currentTarget);
//   const handleTransportClose = () => setAnchorTransport(null);

//   const handleToggleTransportMode = (mode) => {
//     setSelectedTransportModes((prev) =>
//       prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
//     );
//   };

//   const handleClearAllTransportMode = () => setSelectedTransportModes([]);

//   const filteredOptions = transportModes.filter((mode) =>
//     mode.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // ===================== Payment Mode =====================
//   const [anchorPayment, setAnchorPayment] = useState(null);
//   const [selectedPaymentModes, setSelectedPaymentModes] = useState([]);

//   const paymentModes = ["Cash on Delivery", "Pickup", "Prepaid", "Replacement"];

//   const paymentModeHandleClick = (event) => setAnchorPayment(event.currentTarget);
//   const paymentModeHandleClose = () => setAnchorPayment(null);

//   const handleTogglePaymentMode = (mode) => {
//     setSelectedPaymentModes((prev) =>
//       prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
//     );
//   };

//   const handleClearAllPaymentMode = () => setSelectedPaymentModes([]);

//   // risk of return
//   const [anchorRiskOfReturn, setAnchorRiskOfReturn] = useState(null);
//   const [selectedRisks, setSelectedRisks] = useState([]);

//   const riskOfReturnOptions = ["High", "Medium", "Low"];

//   // Handlers
//   const riskOfReturnHandleButtonClick = (event) => {
//     setAnchorRiskOfReturn(event.currentTarget);
//   };

//   const riskOfReturnHandleClose = () => {
//     setAnchorRiskOfReturn(null);
//   };

//   const riskOfReturnHandleToggle = (option) => {
//     setSelectedRisks((prev) =>
//       prev.includes(option)
//         ? prev.filter((item) => item !== option)
//         : [...prev, option]
//     );
//   };

//   const handleClearAllRiskOfReturn = () => {
//     setSelectedRisks([]);
//   };

//   // pickup location
//   const [pickupSearchTerm, setPickupSearchTerm] = useState(""); // 👈 Add this

//   // hide and show filter section
//   const [filtersVisible, setFiltersVisible] = useState(false);

//   const [selectedButton, setSelectedButton] = useState(null);

//   // NEW Logic for dates
//   const [search, setSearch] = useState("");
//   const today = new Date();
//   const [value, setValue] = useState([null, null]);
//   const [activePreset, setActivePreset] = useState('');
//   const [displayDate, setDisplayDate] = useState(today);
//   const [openCalendar, setOpenCalendar] = useState(false);

//   const data = [
//     {
//       awb: "39173710003356",
//       raisedOn: "23 Aug, 2025 11:32 PM",
//       status: "Delivered",
//       manifestedWeight: "1000 g",
//       chargedWeight: "440 g (-560.00 g)",
//       costDiff: "- ₹15.58",
//     },
//     {
//       awb: "39173710002866",
//       raisedOn: "10 Aug, 2025 11:45 PM",
//       status: "Delivered",
//       manifestedWeight: "1000 g",
//       chargedWeight: "180 g (-820.00 g)",
//       costDiff: "- ₹40.73",
//     },
//     {
//       awb: "39173710002984",
//       raisedOn: "10 Aug, 2025 03:58 AM",
//       status: "Delivered",
//       manifestedWeight: "1000 g",
//       chargedWeight: "1040 g (+40.00 g)",
//       costDiff: "+ ₹15.56",
//     },
//     // Add more rows as needed
//   ];

//   const filteredData = data.filter((row) =>
//     row.awb.includes(search)
//   );

//   const getDaysInMonth = (date) => {
//     const start = startOfWeek(startOfMonth(date));
//     const days = [];
//     for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
//       days.push(addDays(start, i));
//     }
//     return days;
//   };

//   const LeftArrow = () => <ChevronLeftIcon />;
//   const RightArrow = () => <ChevronRightIcon />;

//   const setPresetRange = (preset) => {
//     setActivePreset(preset);
//     let startDate = null;
//     let endDate = null;

//     switch (preset) {
//       case 'Today':
//         startDate = today;
//         endDate = today;
//         break;
//       case 'Yesterday':
//         startDate = subDays(today, 1);
//         endDate = subDays(today, 1);
//         break;
//       case 'This Week':
//         startDate = startOfWeek(today);
//         endDate = endOfWeek(today);
//         break;
//       case 'Last Week':
//         startDate = startOfWeek(subDays(today, 7));
//         endDate = endOfWeek(subDays(today, 7));
//         break;
//       case 'This Month':
//         startDate = startOfMonth(today);
//         endDate = endOfMonth(today);
//         break;
//       case 'Last Month':
//         startDate = startOfMonth(subDays(today, 30));
//         endDate = endOfMonth(subDays(today, 30));
//         break;
//       case 'Custom':
//         startDate = null;
//         endDate = null;
//         break;
//       default:
//         break;
//     }
//     setValue([startDate, endDate]);
//   };

//   // Function to close the dialog
//   const handleCloseCalendar = () => {
//     setOpenCalendar(false);
//   };

//   // Function to reset the date picker to initial state
//   const handleReset = () => {
//     setValue([null, null]);
//     setActivePreset('');
//     setDisplayDate(today);
//   };

//   const handleDone = () => {
//     handleCloseCalendar();
//   };

//   const handleDayClick = (day) => {
//     setActivePreset('Custom');
//     const [start, end] = value;
//     if (!start || (start && end)) {
//       setValue([day, null]);
//     } else {
//       if (day < start) {
//         setValue([day, start]);
//       } else {
//         setValue([start, day]);
//       }
//     }
//   };

//   const formattedDateRange = useMemo(() => {
//     if (value[0] && value[1]) {
//       const start = format(value[0], 'd LLL yyyy');
//       const end = format(value[1], 'd LLL yyyy');
//       return `${start} to ${end}`;
//     }
//     return '';
//   }, [value]);

//   const presets = [
//     'Today',
//     'Yesterday',
//     'This Week',
//     'Last Week',
//     'This Month',
//     'Last Month',
//     'Custom',
//   ];

//   const daysInMonth = useMemo(() => getDaysInMonth(displayDate), [displayDate]);

//   // The Filter Section
//   const FilterSection = (

//     // second this is working fine
//     <Box sx={{ flexGrow: 1, p: 2 }}>
//       <Grid container spacing={2} alignItems="center">
//         {/* Search Box */}
//         <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 250 }}>
//           <Button
//             variant="outlined"
//             onClick={handleClick}
//             sx={{
//               borderRadius: "6px 0 0 6px",
//               px: 2,
//               textTransform: "none",
//               minWidth: "auto",
//             }}
//           >
//             {selected}
//           </Button>
//           <TextField
//             placeholder={`Search upto 100 ${selected}s`}
//             variant="outlined"
//             size="small"
//             fullWidth
//             sx={{ flex: 1, borderRadius: "0 6px 6px 0" }}
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <SearchIcon color="action" />
//                 </InputAdornment>
//               ),
//             }}
//           />
//           <Menu
//             anchorEl={anchorEl}
//             open={Boolean(anchorEl)}
//             onClose={() => handleClose(null)}
//           >
//             {options.map((option) => (
//               <MenuItem
//                 key={option.value}
//                 selected={selected === option.value}
//                 onClick={() => handleClose(option.value)}
//               >
//                 <ListItemIcon>{option.icon}</ListItemIcon>
//                 <ListItemText>{option.label}</ListItemText>
//                 {selected === option.value && <Typography color="primary">✓</Typography>}
//               </MenuItem>
//             ))}
//           </Menu>
//         </Box>

//         {/* Manifested Date */}
//         <Grid item xs={6} sm={3} md={2}>
//           <Button
//             variant="outlined"
//             fullWidth
//             endIcon={<ExpandMoreIcon sx={{ fontSize: 14 }} />}
//             // onClick={handleDateClick}
//             onClick={() => setOpenCalendar(true)}
//             sx={{
//               whiteSpace: "nowrap",
//               textTransform: "none",
//               display: "inline-flex",
//               fontSize: 11,
//               alignItems: "center",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}
//           >
//             {formattedDateRange || "Manifested Date"}

//           </Button>

//           {/* Calendar Dialog */}
//           <Dialog
//             open={openCalendar}
//             onClose={handleCloseCalendar}
//             PaperProps={{
//               sx: {
//                 width: '480px',
//                 maxHeight: '480px',
//                 height: '480px', // For a fixed height
//                 overflowX: 'hidden'
//               }
//             }}

//           >
//             <DialogContent sx={{ p: 0, '&:first-of-type': { pt: 0 } }}>
//               <Paper elevation={0} sx={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 overflow: 'hidden',
//                 borderRadius: 4,
//               }}>
//                 <Grid container sx={{ flexGrow: 1 }}>
//                   {/* Sidebar */}
//                   <Grid item xs={4}>
//                     <Box sx={{
//                       borderRight: '1px solid #e0e0e0',
//                       height: '100%',
//                       display: 'flex',
//                       flexDirection: 'column',
//                     }}>
//                       <List component="nav" sx={{ py: 2 }}>
//                         {presets.map((preset) => (
//                           <ListItemButton
//                             key={preset}
//                             onClick={() => setPresetRange(preset)}
//                             selected={activePreset === preset}
//                             sx={{
//                               '&.Mui-selected': {
//                                 backgroundColor: 'rgba(26, 115, 232, 0.1)',
//                                 color: '#1a73e8',
//                                 borderLeft: '4px solid #1a73e8',
//                                 pl: 2,
//                                 '&:hover': { backgroundColor: 'rgba(26, 115, 232, 0.15)' },
//                               },
//                               paddingY: '12px'
//                             }}
//                           >
//                             <ListItemText primary={preset} />
//                           </ListItemButton>
//                         ))}
//                       </List>
//                     </Box>
//                   </Grid>

//                   {/* Calendar */}
//                   <Grid item xs={8} sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                     <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', mb: 2 }}>
//                       <IconButton onClick={() => setDisplayDate(subMonths(displayDate, 1))}><LeftArrow /></IconButton>
//                       <Typography variant="h6" sx={{ flexGrow: 1, textAlign: 'center' }}>
//                         {format(displayDate, 'LLLL yyyy')}
//                       </Typography>
//                       <IconButton onClick={() => setDisplayDate(addMonths(displayDate, 1))}><RightArrow /></IconButton>
//                     </Box>

//                     {/* Week headers */}
//                     <Grid container spacing={0} sx={{ textAlign: 'center' }}>
//                       {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
//                         <Grid item xs key={day}>
//                           <Typography variant="caption" sx={{ color: 'text.secondary' }}>{day}</Typography>
//                         </Grid>
//                       ))}
//                     </Grid>

//                     {/* Calendar Days */}
//                     <Grid container spacing={0} sx={{ mt: 1 }}>
//                       {daysInMonth.map((day) => {
//                         const isSelected = value[0] && value[1] && isWithinInterval(day, { start: value[0], end: value[1] });
//                         const isStart = value[0] && isSameDay(day, value[0]);
//                         const isEnd = value[1] && isSameDay(day, value[1]);
//                         const isCurrentMonth = getMonth(day) === getMonth(displayDate);

//                         return (
//                           <Grid item xs key={day.toISOString()} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
//                             <Box sx={{
//                               position: 'relative',
//                               width: 36,
//                               height: 36,
//                               borderRadius: '999px',
//                               backgroundColor: isSelected ? 'rgba(26, 115, 232, 0.1)' : 'transparent',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                             }}>
//                               <Button
//                                 variant="text"
//                                 onClick={() => handleDayClick(day)}
//                                 sx={{
//                                   minWidth: 36,
//                                   height: 36,
//                                   borderRadius: '999px',
//                                   backgroundColor: (isStart || isEnd) ? '#1a73e8' : 'transparent',
//                                   color: (isStart || isEnd) ? 'white' : (isCurrentMonth ? 'inherit' : 'text.disabled'),
//                                   '&:hover': {
//                                     backgroundColor: (isStart || isEnd) ? '#1565c0' : 'rgba(26, 115, 232, 0.1)',
//                                     color: (isStart || isEnd) ? 'white' : '#1a73e8',
//                                   }
//                                 }}
//                               >
//                                 {format(day, 'd')}
//                               </Button>
//                             </Box>
//                           </Grid>
//                         );
//                       })}
//                     </Grid>
//                   </Grid>
//                 </Grid>
//                 <DialogActions sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
//                   <Button onClick={handleReset} sx={{ textTransform: 'none', mr: 1, color: '#1a73e8' }}>Clear</Button>
//                   <Button onClick={handleDone} variant="contained" sx={{
//                     textTransform: 'none',
//                     backgroundColor: '#1a73e8',
//                     '&:hover': { backgroundColor: '#1565c0' }
//                   }}>
//                     Done
//                   </Button>
//                 </DialogActions>
//               </Paper>
//             </DialogContent>
//           </Dialog>

//         </Grid>

//         {/* Pickup Location */}
//         <Grid item xs={6} sm={3} md={2.2}>
//           <Button
//             variant="outlined"
//             fullWidth
//             endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
//             onClick={pickupLocationHandleDateClick}
//             sx={{
//               whiteSpace: "nowrap",
//               textTransform: "none",
//               minWidth: "auto",
//               px: 1,
//               fontSize: 12,
//               justifyContent: "space-between",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}
//           >
//             {selectedLocations.length > 0 ? selectedLocations.join(", ") : "Pickup Location"}
//           </Button>
//           <Menu
//             anchorEl={pickupLocationMenuAnchor}
//             open={Boolean(pickupLocationMenuAnchor)}
//             onClose={handlePickupLocationDateClose}
//             PaperProps={{ style: { maxHeight: 300, width: 250 } }}
//           >
//             <Box sx={{ px: 1, pt: 0.5 }}>
//               <TextField
//                 size="small"
//                 fullWidth
//                 placeholder="Search Pickup Location"
//                 value={pickupSearchTerm}
//                 onChange={(e) => setPickupSearchTerm(e.target.value)}
//               />
//             </Box>
//             {pickupLocations
//               .filter((loc) => loc.toLowerCase().includes(pickupSearchTerm.toLowerCase()))
//               .map((loc) => (
//                 <MenuItem
//                   key={loc}
//                   value={loc}
//                   onClick={() => {
//                     if (selectedLocations.includes(loc)) {
//                       setSelectedLocations(selectedLocations.filter((item) => item !== loc));
//                     } else {
//                       setSelectedLocations([...selectedLocations, loc]);
//                     }
//                   }}
//                 >
//                   <Checkbox checked={selectedLocations.indexOf(loc) > -1} />
//                   <ListItemText primary={loc} />
//                 </MenuItem>
//               ))}
//             <Box sx={{ px: 2, pb: 1, pt: 0.5, display: "flex", justifyContent: "space-between" }}>
//               <Button size="small" color="error" onClick={() => setSelectedLocations([])} sx={{ textTransform: "none" }}>
//                 Clear All
//               </Button>
//               <Button variant="contained" size="small" onClick={handlePickupLocationDateClose} sx={{ borderRadius: "8px", textTransform: "none" }}>
//                 Done
//               </Button>
//             </Box>
//           </Menu>
//         </Grid>

//         {/* Transport Mode */}
//         <Grid item xs={6} sm={3} md={2.2}>
//           <Button
//             variant="outlined"
//             fullWidth
//             endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
//             onClick={handleTransportClick}
//             sx={{
//               whiteSpace: "nowrap",
//               textTransform: "none",
//               minWidth: "auto",
//               px: 1,
//               fontSize: 12,
//               justifyContent: "space-between",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}
//           >
//             {selectedTransportModes.length > 0 ? selectedTransportModes.join(", ") : "Transport Mode"}
//           </Button>
//           <Menu
//             anchorEl={anchorTransport}
//             open={Boolean(anchorTransport)}
//             onClose={handleTransportClose}
//             PaperProps={{ style: { maxHeight: 300, width: 220 } }}
//           >
//             <Box sx={{ px: 1, pt: 0.5 }}>
//               <TextField
//                 size="small"
//                 fullWidth
//                 placeholder="Search Transport Mode"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </Box>
//             {filteredOptions.map((option) => (
//               <MenuItem key={option} value={option} onClick={() => handleToggleTransportMode(option)}>
//                 <Checkbox checked={selectedTransportModes.indexOf(option) > -1} />
//                 <ListItemText primary={option} />
//               </MenuItem>
//             ))}
//             <Box sx={{ px: 2, pb: 1, display: "flex", justifyContent: "space-between" }}>
//               <Button onClick={handleClearAllTransportMode} sx={{ color: "red", textTransform: "none" }}>
//                 Clear All
//               </Button>
//               <Button variant="contained" size="small" onClick={handleTransportClose} sx={{ borderRadius: "8px", textTransform: "none" }}>
//                 Done
//               </Button>
//             </Box>
//           </Menu>
//         </Grid>

//         {/* Payment Mode */}
//         <Grid item xs={6} sm={3} md={2.2}>
//           <Button
//             variant="outlined"
//             fullWidth
//             endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
//             onClick={paymentModeHandleClick}
//             sx={{
//               whiteSpace: "nowrap",
//               textTransform: "none",
//               minWidth: "auto",
//               mx: 1,
//               // px:1,
//               fontSize: 12,
//               alignItems: "center",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}
//           >
//             {selectedPaymentModes.length > 0 ? selectedPaymentModes.join(", ") : "Payment Mode"}
//           </Button>
//           <Popover
//             open={Boolean(anchorPayment)}
//             anchorEl={anchorPayment}
//             onClose={paymentModeHandleClose}
//             anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
//           >
//             <List sx={{ width: 220, maxHeight: 250, overflow: "auto" }}>
//               {paymentModes.map((name) => (
//                 <MenuItem key={name} value={name} onClick={() => handleTogglePaymentMode(name)}>
//                   <Checkbox checked={selectedPaymentModes.includes(name)} />
//                   <ListItemText primary={name} />
//                 </MenuItem>
//               ))}
//             </List>
//             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, borderTop: "1px solid #e0e0e0" }}>
//               <Button onClick={handleClearAllPaymentMode} sx={{ color: "red", textTransform: "none" }}>Clear All</Button>
//               <Button onClick={paymentModeHandleClose} variant="contained" color="primary" sx={{ textTransform: "none" }}>Done</Button>
//             </Box>
//           </Popover>
//         </Grid>

//         {/* Risk of Return */}
//         <Grid item xs={6} sm={3} md={2.2}>
//           <Button
//             variant="outlined"
//             fullWidth
//             endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
//             onClick={riskOfReturnHandleButtonClick}
//             sx={{
//               whiteSpace: "nowrap",
//               textTransform: "none",
//               fontSize: 12,
//               justifyContent: "space-between",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}
//           >
//             {selectedRisks.length > 0 ? selectedRisks.join(", ") : "Risk Of Return"}
//           </Button>
//           <Popover
//             open={Boolean(anchorRiskOfReturn)}
//             anchorEl={anchorRiskOfReturn}
//             onClose={riskOfReturnHandleClose}
//             anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
//             transformOrigin={{ vertical: "top", horizontal: "left" }}
//           >
//             <List sx={{ minWidth: 200, maxHeight: 200, overflowY: "auto" }}>
//               {riskOfReturnOptions.map((option) => (
//                 <ListItemButton key={option} onClick={() => riskOfReturnHandleToggle(option)} sx={{ py: 0 }}>
//                   <Checkbox edge="start" checked={selectedRisks.includes(option)} tabIndex={-1} disableRipple />
//                   <ListItemText primary={option} />
//                 </ListItemButton>
//               ))}
//             </List>
//             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, borderTop: "1px solid #e0e0e0" }}>
//               <Button onClick={handleClearAllRiskOfReturn} sx={{ color: "red", textTransform: "none" }}>Clear All</Button>
//               <Button variant="contained" color="primary" size="small" onClick={riskOfReturnHandleClose}>Done</Button>
//             </Box>
//           </Popover>
//         </Grid>

//         {/* More Filters */}
//         <Grid item xs={6} sm={3} md={2}>
//           <Button variant="contained" endIcon={<KeyboardArrowRightIcon />}
//             onClick={handleOpenMoreFilter} // <-- open dialog
//             sx={{
//               // whiteSpace: "nowrap",
//               // backgroundColor: "#f5f5f7",
//               // color: "#000",
//               // textTransform: "none"

//               whiteSpace: "nowrap",
//               textTransform: "none",
//               fontSize: 12,
//               justifyContent: "space-between",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//             }}>
//             More Filters
//           </Button>
//           {/* Dialog component */}
//           <MoreFiltersDialog open={openMoreFilter} onClose={handleCloseMoreFilter} />
//         </Grid>

//       </Grid>
//     </Box>

//   );

//   const buttons = [
//     { label: "Print Shipping Label", icon: <PrintOutlinedIcon />, variant: "outlined" },
//     { label: "Create Manifest", icon: <AssignmentReturnedOutlinedIcon />, variant: "outlined" },
//     { label: "Handover to Courier Partner", icon: <LocalShippingOutlinedIcon />, variant: "outlined" },
//     { label: "Need Help", icon: <HelpCenterOutlinedIcon />, variant: "outlined" },
//     { label: "Bulk Ship Now", icon: <KeyboardArrowRightIcon />, variant: "contained", color: "primary" },
//   ];
//   // The Action Buttons section to show when items are selected
//   const ActionButtons = (

//     <Box sx={{ flexGrow: 1, p: 2 }}>
//       <Grid container spacing={2}>
//         {buttons.map((btn, index) => {
//           const isSelected = selectedButton === index;
//           return (
//             <Grid item key={index} xs="auto">
//               <Button
//                 variant={btn.variant}
//                 startIcon={btn.icon}
//                 sx={{
//                   whiteSpace: "nowrap",
//                   textTransform: "none",
//                   px: 2,
//                   py: 1,
//                   bgcolor: isSelected ? "primary.main" : "inherit",
//                   color: isSelected ? "#fff" : "inherit",
//                   "&:hover": {
//                     bgcolor: isSelected ? "primary.dark" : undefined,
//                     color: isSelected ? "#fff" : "inherit",
//                   },
//                   minWidth: "fit-content",
//                 }}
//                 onClick={() => setSelectedButton(index)}
//               >
//                 {btn.label}
//               </Button>
//             </Grid>
//           );
//         })}
//       </Grid>
//     </Box>
//   );

//   return (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <Box sx={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
//         {/* Sidebar */}
//         <Box sx={{ width: 140, borderRight: '1px solid #ddd', p: 2 }}>
//           <Typography variant="h6" gutterBottom>Shipment States</Typography>
//           {['New Save Order', 'Ready To Ship', 'Ready For Pickup', 'In Transit', 'RTO In-Transit', 'Output Delivery', 'Delivered', 'All Shipments'].map((item) => (
//             <Typography
//               key={item}
//               sx={{
//                 py: 1,
//                 cursor: 'pointer',
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//                 fontWeight: selectedView === item ? 'bold' : 'normal',
//                 color: selectedView === item ? 'primary.main' : 'text.primary',
//                 '&:hover': { color: 'primary.main' },
//               }}
//               onClick={() => setSelectedView(item)}
//             >
//               {item}
//             </Typography>
//           ))}
//         </Box>

//         {/* Main Content */}
//         <Box sx={{ flex: 1, p: 3, overflowX: "auto" }}>

//           {/* Top Bar */}
//           <Box sx={{
//             display: "flex", justifyContent: "space-between", alignItems: "center",
//             flexWrap: "wrap", mb: 3, gap: 1,
//           }}>
//             {/* Selected View - hidden on mobile */}
//             <Box
//               sx={{
//                 fontSize: "1.2rem", fontWeight: "bold", display: { xs: "none", sm: "block" }, // hide on xs screens
//               }}>{selectedView}</Box>

//             {/* Buttons */}
//             <Box
//               sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", }}>
//               <Button variant="contained" onClick={handleDownload}
//                 sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}> Download report </Button>
//               <Button variant="outlined" onClick={handleUploadBulkOrder}
//                 sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}>Upload bulk Shipments</Button>
//               <Button variant="contained" color="primary" onClick={handleNewOrderShipment}
//                 sx={{ borderRadius: "8px", whiteSpace: "nowrap" }}> New Order</Button>
//             </Box>
//           </Box>

//           {/* Conditional Rendering for Filters or Action Buttons */}
//           {showActions ? ActionButtons : FilterSection}

//           {/* Pickup Reminder */}

//           <Paper

//             sx={{
//               display: { xs: "none", sm: "flex" }, // responsive
//               alignItems: "center",
//               justifyContent: "space-between",
//               p: 2,
//               borderRadius: "8px",
//               mb: 2,
//             }}

//           >
//             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//               <AccessTimeIcon sx={{ color: "text.secondary" }} />
//               <Typography>Schedule pickup within <b>22.47 Hrs</b> to ensure a pickup happens tomorrow.</Typography>
//             </Box>
//             {/* Button hidden on xs screens */}
//             <Button
//               variant="contained"
//               sx={{
//                 bgcolor: "#212121", color: "#fff", display: { xs: "none", sm: "inline-flex" }, // hide on mobile
//               }}
//             >Add All Orders to Pickup</Button>
//           </Paper>

//           {/* Orders Table */}

//           {/* Orders Table - this is the dynamic part */}
//           <Box sx={{ position: 'relative' }}>
//             {renderTableComponent()}

//             {/* Pagination and View Options */}
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <Typography variant="body2" color="text.secondary">Showing 1 - {readyToShipData.length} of {readyToShipData.length}</Typography>
//                 <Typography variant="body2" color="text.secondary">|</Typography>
//                 <Typography variant="body2" color="text.secondary">Show</Typography>
//                 <select style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '4px 8px' }}>
//                   <option value="10">10</option>
//                   <option value="25">25</option>
//                   <option value="50">50</option>
//                 </select>
//                 <Typography variant="body2" color="text.secondary">per page</Typography>
//               </Stack>
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <Typography variant="body2">1</Typography>
//                 <Button variant="text" size="small"><Typography variant="body2">Go to Page</Typography></Button>
//                 <Pagination count={1} page={1} />
//               </Stack>
//             </Box>

//           </Box>
//         </Box>

//       </Box>
//     </LocalizationProvider>
//   );
// };

// export default MyOrder;

// MyOrder.jsx
// import React, { useEffect, useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchOrders } from '../../api/myOrder/getOrderSlice'; // <-- adjust path as needed
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   Grid,
//   Stack,
//   TextField,
//   InputAdornment,
//   Menu,
//   MenuItem,
//   ListItemIcon,
//   ListItemText,
//   Checkbox,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   TableContainer,
//   Pagination,
//   Select,
//   Chip,
//   IconButton,
//   Drawer,
//   Divider,
//   useTheme,
//   useMediaQuery
// } from '@mui/material';

// import MenuIcon from '@mui/icons-material/Menu';
// import SearchIcon from '@mui/icons-material/Search';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import InventoryIcon from '@mui/icons-material/Inventory2';
// import PhoneIcon from '@mui/icons-material/Phone';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
// import AssignmentReturnedOutlinedIcon from '@mui/icons-material/AssignmentReturnedOutlined';
// import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
// import HelpCenterOutlinedIcon from '@mui/icons-material/HelpCenterOutlined';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import MoreVertIcon from '@mui/icons-material/MoreVert';

// // Your CalendarDate component (adjust path if needed)
// import CalendarDate from '../../components/Calendar/CalendarDate';
// import { green } from '@mui/material/colors';

// /* -------------------------
//    PickupDeliveryCell (UI)
//    ------------------------- */
// const PickupDeliveryCell = ({ pickup, delivery }) => {
//   return (
//     <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//       {/* Left timeline */}
//       <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
//         {/* Circle */}
//         <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' }} />
//         {/* Dashed Line */}
//         <Box sx={{ width: 2, height: 16, borderLeft: '2px dashed #666', my: 0.5 }} />
//         {/* Square */}
//         <Box sx={{ width: 10, height: 10, backgroundColor: 'primary.main' }} />
//       </Box>

//       {/* Right side text */}
//       <Box>
//         <Typography sx={{ mb: 0.5, fontWeight: 500, fontSize: { xs: 12, sm: 13 } }}>{pickup}</Typography>
//         <Typography sx={{ color: 'text.secondary', fontSize: { xs: 11, sm: 12 } }}>{delivery}</Typography>
//       </Box>
//     </Box>
//   );
// };

// /* -------------------------
//    MyOrder component
//    ------------------------- */
// const MyOrder = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));

//   // Redux orders
//   const ordersState = useSelector((s) => s.orders ?? { loading: false, data: [], error: null });
//   // hide print / pod for New Save Order view

//   // UI state
//   const [menuAnchor, setMenuAnchor] = useState(null); // search-type menu anchor
//   const [searchType, setSearchType] = useState('Order ID');
//   const [search, setSearch] = useState('');
//   const [dateRange, setDateRange] = useState([null, null]);
//   const [calendarOpen, setCalendarOpen] = useState(false);

//   const [selectedView, setSelectedView] = useState('New Save Order'); // shipment state view
//   const [selectedShipments, setSelectedShipments] = useState([]);
//   const [selectedLocations, setSelectedLocations] = useState([]);

//   // mobile drawer for shipment states
//   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

//   // transport & payment filters
//   const [anchorTransport, setAnchorTransport] = useState(null);
//   const [selectedTransportModes, setSelectedTransportModes] = useState([]);
//   const [anchorPayment, setAnchorPayment] = useState(null);
//   const [selectedPaymentModes, setSelectedPaymentModes] = useState([]);
//   const paymentModes = ['COD', 'Prepaid'];

//   // Pickup menu
//   // const [pickupMenuAnchor, setPickupMenuAnchor] = useState(null);
//   // const [pickupSearchTerm, setPickupSearchTerm] = useState('');
//   // const pickupLocations = ['Kuch nayaa h', 'The Professional Couriers', 'Shree Gurudev Enterprises', 'Rama-Rama The Perfect Wear 01'];

//   // external pagination controls (1-based)
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // per-row menu (MoreVert)
//   const [rowMenuAnchor, setRowMenuAnchor] = useState(null);
//   const [rowMenuId, setRowMenuId] = useState(null);
//   const handleRowMenuOpen = (e, id) => {
//     setRowMenuAnchor(e.currentTarget);
//     setRowMenuId(id);
//   };
//   const handleRowMenuClose = () => {
//     setRowMenuAnchor(null);
//     setRowMenuId(null);
//   };

//   // search-type options
//   const options = [
//     // { label: "AWB (Multi-search)", value: "AWB", icon: <LocalShippingIcon fontSize="small" /> },
//     { label: 'Order ID', value: 'Order ID', icon: <InventoryIcon fontSize="small" /> },
//     { label: 'Phone Number', value: 'Phone', icon: <PhoneIcon fontSize="small" /> }
//   ];

//   const normalizeMode = (m) => {
//     if (!m && m !== 0) return '';
//     const s = String(m).trim().toLowerCase();
//     // Title case: "surface" -> "Surface", "express" -> "Express"
//     return s.length ? s.charAt(0).toUpperCase() + s.slice(1) : '';
//   };

//   // ✅ Only derive delivery types (Surface / Express) from shipment & orderDetails
//   const transportModes = useMemo(() => {
//     if (!Array.isArray(ordersState.data)) return [];

//     const modes = ordersState.data
//       .map(
//         (order) => order?.shipment?.deliveryType || order?.orderDetails?.deliveryType || order?.metaData?.packages?.[0]?.deliveryType || ''
//       )
//       .filter(Boolean)
//       .map((m) => {
//         const s = String(m).trim().toLowerCase();
//         // normalize case: surface -> Surface
//         if (s === 'surface') return 'Surface';
//         if (s === 'express') return 'Express';
//         return s.charAt(0).toUpperCase() + s.slice(1);
//       });

//     // unique & sorted
//     return Array.from(new Set(modes)).sort();
//   }, [ordersState.data]);

//   // fetch orders on mount
//   useEffect(() => {
//     dispatch(fetchOrders());
//   }, [dispatch]);

//   // map API order -> row
//   const mapOrderToRow = (o) => {
//     const orderId = o?.orderDetails?.orderId ?? o?.metaData?.packages?.[0]?.refnum ?? o?._id ?? '-';
//     const manifestedDate = o?.createdAt ?? o?.manifestedDate ?? '-';
//     const status = o?.status ?? '-';
//     const pickup = o?.pickupDestinationDetails?.pickupPincode ?? o?.orderDetails?.pickupPoint ?? o?.metaData?.packages?.[0]?.client ?? '-';
//     const delivery =
//       (o?.destinationDetails?.city ? o.destinationDetails.city : '') +
//       (o?.destinationDetails?.state ? `, ${o.destinationDetails.state}` : '');
//     const lastUpdate = o?.updatedAt ?? '-';
//     const companyDetails = o?.metaData?.packages?.[0]?.client ?? o?.sellerDetails?.businessName ?? '-';
//     const paymentType = o?.modeInvoiceDetails?.payment_mode ?? o?.metaData?.packages?.[0]?.payment ?? '-';
//     const manifestedWeight = o?.weightDimensionsDetails?.weight ? `${o.weightDimensionsDetails.weight} g` : '-';
//     const chargedWeight = o?.weightDimensionsDetails?.applicableWeight ? `${o.weightDimensionsDetails.applicableWeight} g` : '-';

//     return {
//       id: o?._id ?? orderId,
//       orderId,
//       manifestedDate,
//       status,
//       pickup,
//       delivery,
//       lastUpdate,
//       companyDetails,
//       paymentType,
//       manifestedWeight,
//       chargedWeight,
//       raw: o
//     };
//   };

//   // rows from API
//   const rowsFromApi = useMemo(() => {
//     const arr = Array.isArray(ordersState.data) ? ordersState.data : [];
//     return arr.map(mapOrderToRow);
//   }, [ordersState.data]);

//   // helper normalize & status map
//   const normalize = (s = '') => s.toString().trim().toLowerCase();
//   const statusToViewMap = {
//     'save new order': 'New Save Order',
//     'new save order': 'New Save Order',
//     'ready to ship': 'Ready To Ship',
//     'ready for pickup': 'Ready For Pickup',
//     'in transit': 'In Transit',
//     'rto in-transit': 'RTO In-Transit',
//     'rto in transit': 'RTO In-Transit',
//     'output delivery': 'Output Delivery',
//     delivered: 'Delivered'
//   };
//   const getViewForStatus = (status) => statusToViewMap[normalize(status)] ?? null;

//   // filtered rows based on UI filters
//   const filteredData = useMemo(() => {
//     let rows = rowsFromApi.slice();

//     // status filter
//     if (selectedView && selectedView !== 'All Shipments') {
//       const target = selectedView;
//       rows = rows.filter((r) => {
//         const view = getViewForStatus(r.status);
//         if (view) return view === target;
//         const s = normalize(r.status ?? '');
//         const kw = normalize(target).split(' ').filter(Boolean);
//         return kw.some((k) => s.includes(k));
//       });
//     }

//     // search
//     if (search?.trim()) {
//       const q = search.trim().toLowerCase();
//       if (searchType === 'Order ID') rows = rows.filter((r) => r.orderId && r.orderId.toLowerCase().includes(q));
//       else if (searchType === 'Phone')
//         rows = rows.filter((r) => (r.raw?.destinationDetails?.phoneNumber || '').toString().toLowerCase().includes(q));
//       else rows = rows.filter((r) => r.orderId && r.orderId.toLowerCase().includes(q));
//     }

//     // date range
//     if (dateRange && dateRange[0] && dateRange[1]) {
//       const [sRaw, eRaw] = dateRange;
//       const s = new Date(sRaw);
//       const e = new Date(eRaw);
//       rows = rows.filter((r) => {
//         if (!r.manifestedDate) return false;
//         const d = new Date(r.manifestedDate);
//         return d >= s && d <= e;
//       });
//     }

//     // transport filter (if present in raw)
//     if (selectedTransportModes.length > 0) {
//       rows = rows.filter((r) => {
//         const rawMode =
//           r.raw?.shipment?.deliveryType ||
//           r.raw?.orderDetails?.deliveryType ||
//           r.raw?.metaData?.packages?.[0]?.deliveryType ||
//           r.raw?.transportMode ||
//           '';
//         return selectedTransportModes.includes(normalizeMode(rawMode));
//       });
//     }

//     // payment filter
//     if (selectedPaymentModes.length > 0) {
//       rows = rows.filter((r) => selectedPaymentModes.includes((r.raw?.modeInvoiceDetails?.payment_mode || '').toString()));
//     }

//     // pickup location filter
//     if (selectedLocations.length > 0) {
//       rows = rows.filter((r) => selectedLocations.includes(String(r.pickup)));
//     }

//     return rows;
//   }, [rowsFromApi, selectedView, search, searchType, dateRange, selectedTransportModes, selectedPaymentModes, selectedLocations]);

//   // paging (external controls)
//   const total = filteredData.length;
//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const safePage = Math.min(Math.max(1, page), totalPages);
//   const startIdx = (safePage - 1) * rowsPerPage;
//   const endIdx = startIdx + rowsPerPage;
//   const pagedRows = filteredData.slice(startIdx, endIdx);

//   // reset selection when view changes
//   useEffect(() => setSelectedShipments([]), [selectedView]);

//   // header checkbox helpers
//   const allOnPageSelected = pagedRows.length > 0 && pagedRows.every((r) => selectedShipments.includes(r.id));
//   const someOnPageSelected = pagedRows.some((r) => selectedShipments.includes(r.id)) && !allOnPageSelected;

//   const hidePrintPOD = selectedView === 'New Save Order';

//   // selection handlers
//   const handleSelectAll = (checked) => {
//     if (checked) setSelectedShipments(pagedRows.map((r) => r.id));
//     else setSelectedShipments([]);
//   };
//   const handleSelectOne = (id) => {
//     setSelectedShipments((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
//   };

//   // top actions
//   const handleDownload = () => alert(`Downloading ${total} shipments (demo)`);
//   const handleUploadBulkOrder = () => navigate('/shipment/bulk-order');
//   const handleNewOrderShipment = () => navigate('/new/order');

//   // search menu handlers
//   const handleOpenSearchMenu = (e) => setMenuAnchor(e.currentTarget);
//   const handleCloseSearchMenu = (val) => {
//     if (val) setSearchType(val);
//     setMenuAnchor(null);
//   };

//   // transport menu handlers
//   const handleTransportClick = (e) => setAnchorTransport(e.currentTarget);
//   const handleTransportClose = () => setAnchorTransport(null);
//   const handleToggleTransportMode = (mode) => {
//     const m = normalizeMode(mode);
//     setSelectedTransportModes((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));
//   };
//   const handleClearTransport = () => setSelectedTransportModes([]);

//   // payment menu handlers
//   const handlePaymentClick = (e) => setAnchorPayment(e.currentTarget);
//   const handlePaymentClose = () => setAnchorPayment(null);
//   const handleTogglePaymentMode = (mode) =>
//     setSelectedPaymentModes((prev) => (prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]));
//   const handleClearPayment = () => setSelectedPaymentModes([]);

//   // pickup toggler
//   const togglePickup = (loc) => setSelectedLocations((prev) => (prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]));

//   // columns (kept compact)
//   const columns = [
//     { id: 'awbOrder', label: 'Order ID', minWidth: 160 },
//     { id: 'action', label: 'Action', minWidth: 120 },
//     { id: 'manifestedDate', label: 'Manifested Date', minWidth: 140 },
//     { id: 'status', label: 'Status', minWidth: 120 },
//     { id: 'pickupDelivery', label: 'Pickup and Delivery details', minWidth: 220 },
//     { id: 'lastUpdate', label: 'Last update', minWidth: 140 },
//     { id: 'company', label: 'Company name', minWidth: 160 },
//     { id: 'payment', label: 'Payment Type', minWidth: 120 }
//   ];

//   const shipmentStates = [
//     'New Save Order',
//     'Ready To Ship',
//     'Ready For Pickup',
//     'In Transit',
//     'RTO In-Transit',
//     'Output Delivery',
//     'Delivered',
//     'All Shipments'
//   ];

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial' }}>
//       {/* Sidebar (visible on sm+) */}
//       {isSmUp && (
//         <Box sx={{ width: { sm: 160, md: 180 }, borderRight: '1px solid #ddd', p: 1.5 }}>
//           <Typography variant="h3" gutterBottom sx={{ fontSize: { sm: 16, md: 16 } }}>
//             Shipment States
//           </Typography>
//           {shipmentStates.map((item) => (
//             <Typography
//               key={item}
//               sx={{
//                 py: 1,
//                 cursor: 'pointer',
//                 fontWeight: selectedView === item ? 700 : 500,
//                 color: selectedView === item ? 'primary.main' : 'text.primary',
//                 fontSize: { xs: 11, sm: 12, md: 14 },
//                 '&:hover': { color: 'primary.main' },
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis'
//               }}
//               onClick={() => setSelectedView(item)}
//             >
//               {item}
//             </Typography>
//           ))}
//         </Box>
//       )}

//       {/* Main */}
//       <Box sx={{ flex: 1, p: { xs: 1.25, sm: 2.5 }, maxWidth: '100%', overflowX: 'auto' }}>
//         {/* Top bar with mobile hamburger */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap' }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             {!isSmUp && (
//               <IconButton onClick={() => setMobileDrawerOpen(true)} size="small" aria-label="open shipment states" sx={{ mr: 0.5 }}>
//                 <MenuIcon />
//               </IconButton>
//             )}
//             <Typography sx={{ fontSize: { xs: 15, sm: 17 }, fontWeight: 700 }}>{selectedView}</Typography>
//           </Box>

//           <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
//             <Button variant="contained" onClick={handleDownload} size="small" sx={{ fontSize: { xs: 11, sm: 13 } }}>
//               Download
//             </Button>
//             <Button variant="outlined" onClick={handleUploadBulkOrder} size="small" sx={{ fontSize: { xs: 11, sm: 13 } }}>
//               Upload bulk
//             </Button>
//             <Button variant="contained" color="primary" onClick={handleNewOrderShipment} size="small" sx={{ fontSize: { xs: 11, sm: 13 } }}>
//               New Order
//             </Button>
//           </Box>
//         </Box>

//         {/* Filters */}
//         <Box sx={{ mb: 1 }}>
//           <Grid container spacing={1} alignItems="center">
//             <Grid item xs={12} sm={6} md={5}>
//               <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                 <Button
//                   variant="outlined"
//                   onClick={handleOpenSearchMenu}
//                   sx={{ borderRadius: '6px 0 0 6px', px: 1.25, minWidth: 84, fontSize: { xs: 11, sm: 12 } }}
//                   size="small"
//                 >
//                   {searchType}
//                 </Button>
//                 <TextField
//                   placeholder={`Search ${searchType}s`}
//                   variant="outlined"
//                   size="small"
//                   fullWidth
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <SearchIcon fontSize="small" />
//                       </InputAdornment>
//                     )
//                   }}
//                   sx={{ '& .MuiInputBase-input': { fontSize: { xs: 12, sm: 13 } } }}
//                 />
//                 <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => handleCloseSearchMenu(null)}>
//                   {options.map((option) => (
//                     <MenuItem key={option.value} onClick={() => handleCloseSearchMenu(option.value)}>
//                       <ListItemIcon sx={{ minWidth: 30 }}>{option.icon}</ListItemIcon>
//                       <ListItemText sx={{ ml: 0 }}>{option.label}</ListItemText>
//                     </MenuItem>
//                   ))}
//                 </Menu>
//               </Box>
//             </Grid>

//             <Grid item xs={6} sm={3} md={2}>
//               <Button
//                 variant="outlined"
//                 fullWidth
//                 endIcon={<ExpandMoreIcon />}
//                 onClick={() => setCalendarOpen(true)}
//                 size="small"
//                 sx={{ fontSize: { xs: 11, sm: 12 } }}
//               >
//                 {dateRange && dateRange[0] && dateRange[1]
//                   ? `${new Date(dateRange[0]).toLocaleDateString()} - ${new Date(dateRange[1]).toLocaleDateString()}`
//                   : 'Manifested Date'}
//               </Button>
//               <CalendarDate
//                 open={calendarOpen}
//                 onClose={() => setCalendarOpen(false)}
//                 value={dateRange}
//                 onChange={setDateRange}
//                 title="Manifested Date"
//               />
//             </Grid>

//             <Grid item xs={6} sm={3} md={2}>
//               <Button
//                 variant="outlined"
//                 fullWidth
//                 endIcon={<ExpandMoreIcon />}
//                 onClick={handleTransportClick}
//                 size="small"
//                 sx={{ fontSize: { xs: 11, sm: 12 } }}
//               >
//                 {selectedTransportModes.length > 0 ? selectedTransportModes.join(', ') : 'Transport'}
//               </Button>
//             </Grid>

//             <Grid item xs={6} sm={3} md={2}>
//               <Button
//                 variant="outlined"
//                 fullWidth
//                 endIcon={<ExpandMoreIcon />}
//                 onClick={handlePaymentClick}
//                 size="small"
//                 sx={{ fontSize: { xs: 11, sm: 12 } }}
//               >
//                 {selectedPaymentModes.length > 0 ? selectedPaymentModes.join(', ') : 'Payment'}
//               </Button>
//             </Grid>
//           </Grid>
//         </Box>

//         {/* Bulk action buttons */}
//         {selectedShipments.length > 0 && (
//           <Box sx={{ mb: 1, p: 0.5 }}>
//             <Stack direction="row" spacing={1} flexWrap="wrap">
//               {[
//                 { label: 'Print', icon: <PrintOutlinedIcon /> },
//                 { label: 'Manifest', icon: <AssignmentReturnedOutlinedIcon /> },
//                 { label: 'Handover', icon: <LocalShippingOutlinedIcon /> },
//                 { label: 'Help', icon: <HelpCenterOutlinedIcon /> },
//                 { label: 'Bulk Ship', icon: <KeyboardArrowRightIcon /> }
//               ]
//                 // filter out Print (and POD if present) when on New Save Order
//                 .filter((b) => {
//                   if (hidePrintPOD && (b.label === 'Print' || b.label === 'POD')) return false;
//                   return true;
//                 })
//                 .map((b, i) => (
//                   <Button
//                     key={i}
//                     size="small"
//                     variant="outlined"
//                     startIcon={b.icon}
//                     sx={{ textTransform: 'none', fontSize: { xs: 11, sm: 12 }, mb: { xs: 0.5, sm: 0 } }}
//                   >
//                     {b.label}
//                   </Button>
//                 ))}
//             </Stack>
//           </Box>
//         )}

//         {/* Orders Table */}
//         <Box sx={{ position: 'relative' }}>
//           <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
//             <Table stickyHeader size="small">
//               <TableHead>
//                 <TableRow>
//                   <TableCell>
//                     <Checkbox
//                       checked={allOnPageSelected}
//                       indeterminate={someOnPageSelected}
//                       onChange={(e) => handleSelectAll(e.target.checked)}
//                       size="small"
//                     />
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Order ID</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', textAlign: 'center', fontSize: { xs: 12, sm: 13 } }}>Action</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Manifested Date</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Status</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Pickup and Delivery details</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Last update</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Company name</TableCell>
//                   <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: 12, sm: 13 } }}>Payment Type</TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {pagedRows.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={9} sx={{ textAlign: 'center', py: 4 }}>
//                       <Typography color="text.secondary">No shipments found.</Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   pagedRows.map((r) => (
//                     <TableRow key={r.id}>
//                       <TableCell>
//                         <Checkbox checked={selectedShipments.includes(r.id)} onChange={() => handleSelectOne(r.id)} size="small" />
//                       </TableCell>

//                       <TableCell>
//                         <Typography
//                           color="primary"
//                           sx={{ cursor: 'pointer', fontWeight: 'bold', mb: 0.5, fontSize: { xs: 12, sm: 13 } }}
//                           onClick={() => console.log('open')}
//                         ></Typography>
//                         <Typography variant="body2" sx={{ fontSize: { xs: 12, sm: 13 } }}>
//                           {r.orderId}
//                         </Typography>
//                       </TableCell>

//                       <TableCell sx={{ textAlign: 'right' }}>
//                         <Stack direction="row" spacing={1} justifyContent="flex-end">
//                           {!hidePrintPOD && (
//                             <Button
//                               variant="outlined"
//                               size="small"
//                               sx={{ whiteSpace: 'nowrap', fontSize: { xs: 10.5, sm: 12 } }}
//                               onClick={() => console.log('print')}
//                             >
//                               <PrintOutlinedIcon sx={{ mr: 0.5 }} /> Print Label
//                             </Button>
//                           )}

//                           <Button
//                             variant="outlined"
//                             size="small"
//                             sx={{ whiteSpace: 'nowrap', fontSize: { xs: 10.5, sm: 12 } }}
//                             onClick={() => console.log('ship')}
//                           >
//                             Ship now
//                           </Button>

//                           {!hidePrintPOD && (
//                             <Button
//                               variant="outlined"
//                               size="small"
//                               sx={{ whiteSpace: 'nowrap', fontSize: { xs: 10.5, sm: 12 } }}
//                               onClick={() => console.log('pod')}
//                             >
//                               POD
//                             </Button>
//                           )}

//                           <IconButton size="small" onClick={(e) => handleRowMenuOpen(e, r.id)}>
//                             <MoreVertIcon />
//                           </IconButton>
//                         </Stack>
//                       </TableCell>

//                       <TableCell>
//                         <Typography variant="body2" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                           {r.manifestedDate ? new Date(r.manifestedDate).toLocaleString() : 'N/A'}
//                         </Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Typography sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                           {(r.status || '').replace(/([a-z])([A-Z])/g, '$1 $2')}
//                         </Typography>
//                       </TableCell>

//                       <TableCell>
//                         <PickupDeliveryCell pickup={r.pickup} delivery={r.delivery} />
//                       </TableCell>

//                       <TableCell>
//                         <Typography sx={{ mb: 0.5, fontSize: { xs: 11, sm: 12 } }}>
//                           {r.lastUpdate ? new Date(r.lastUpdate).toLocaleString() : '-'}
//                         </Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Typography sx={{ mb: 0.5, fontSize: { xs: 11, sm: 12 } }}>{r.companyDetails}</Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Typography sx={{ mb: 0.5, fontSize: { xs: 11, sm: 12 } }}>{r.paymentType}</Typography>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {/* Pagination and View Options */}
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, flexWrap: 'wrap', gap: 1 }}>
//             <Stack direction="row" alignItems="center" spacing={1}>
//               <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 {`Showing ${total === 0 ? 0 : startIdx + 1} - ${Math.min(endIdx, total)} of ${total}`}
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 |
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 Show
//               </Typography>

//               <Select
//                 size="small"
//                 value={rowsPerPage}
//                 onChange={(e) => {
//                   setRowsPerPage(Number(e.target.value));
//                   setPage(1);
//                 }}
//                 sx={{ minWidth: 72, height: 32 }}
//               >
//                 <MenuItem value={10}>10</MenuItem>
//                 <MenuItem value={25}>25</MenuItem>
//                 <MenuItem value={50}>50</MenuItem>
//               </Select>

//               <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 per page
//               </Typography>
//             </Stack>

//             <Stack direction="row" alignItems="center" spacing={1}>
//               <Typography variant="body2" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 {safePage}
//               </Typography>
//               <Button variant="text" size="small" sx={{ fontSize: { xs: 11, sm: 12 } }}>
//                 <Typography variant="body2">Go to Page</Typography>
//               </Button>
//               <Pagination count={totalPages} page={safePage} onChange={(_, p) => setPage(p)} color="primary" size="small" />
//             </Stack>
//           </Box>
//         </Box>
//       </Box>

//       {/* Row menu */}
//       <Menu
//         anchorEl={rowMenuAnchor}
//         open={Boolean(rowMenuAnchor)}
//         onClose={handleRowMenuClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <MenuItem
//           onClick={() => {
//             console.log('download invoice', rowMenuId);
//             handleRowMenuClose();
//           }}
//         >
//           Download Invoice
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             console.log('edit order', rowMenuId);
//             handleRowMenuClose();
//           }}
//         >
//           Edit Order
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             console.log('clone order', rowMenuId);
//             handleRowMenuClose();
//           }}
//         >
//           Clone Order
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             console.log('cancel order', rowMenuId);
//             handleRowMenuClose();
//           }}
//           sx={{ color: 'error.main' }}
//         >
//           Cancel Order
//         </MenuItem>
//       </Menu>

//       {/* Transport Menu */}
//       <Menu
//         anchorEl={anchorTransport}
//         open={Boolean(anchorTransport)}
//         onClose={handleTransportClose}
//         PaperProps={{ style: { maxHeight: 260, width: 220 } }}
//       >
//         {transportModes.map((mode) => (
//           <MenuItem key={mode} onClick={() => handleToggleTransportMode(mode)}>
//             <Checkbox checked={selectedTransportModes.includes(mode)} size="small" />
//             <ListItemText>{mode}</ListItemText>
//           </MenuItem>
//         ))}

//         <Box sx={{ px: 1, py: 1, display: 'flex', justifyContent: 'space-between' }}>
//           <Button size="small" color="error" onClick={handleClearTransport}>
//             Clear
//           </Button>
//           <Button size="small" variant="contained" onClick={handleTransportClose}>
//             Done
//           </Button>
//         </Box>
//       </Menu>

//       {/* Payment Menu */}
//       <Menu
//         anchorEl={anchorPayment}
//         open={Boolean(anchorPayment)}
//         onClose={handlePaymentClose}
//         PaperProps={{ style: { maxHeight: 260, width: 220 } }}
//       >
//         {paymentModes.map((mode) => (
//           <MenuItem key={mode} onClick={() => handleTogglePaymentMode(mode)}>
//             <Checkbox checked={selectedPaymentModes.includes(mode)} size="small" />
//             <ListItemText>{mode}</ListItemText>
//           </MenuItem>
//         ))}
//         <Box sx={{ px: 1, py: 1, display: 'flex', justifyContent: 'space-between' }}>
//           <Button size="small" color="error" onClick={handleClearPayment}>
//             Clear
//           </Button>
//           <Button size="small" variant="contained" onClick={handlePaymentClose}>
//             Done
//           </Button>
//         </Box>
//       </Menu>

//       {/* Pickup Menu */}
//       {/* <Menu
//         anchorEl={pickupMenuAnchor}
//         open={Boolean(pickupMenuAnchor)}
//         onClose={() => setPickupMenuAnchor(null)}
//         PaperProps={{ style: { maxHeight: 300, width: 260 } }}
//       >
//         <Box sx={{ px: 1, pt: 0.5 }}>
//           <TextField
//             size="small"
//             fullWidth
//             placeholder="Search Pickup Location"
//             value={pickupSearchTerm}
//             onChange={(e) => setPickupSearchTerm(e.target.value)}
//           />
//         </Box>
//         {pickupLocations
//           .filter((loc) => loc.toLowerCase().includes(pickupSearchTerm.toLowerCase()))
//           .map((loc) => (
//             <MenuItem key={loc} onClick={() => togglePickup(loc)}>
//               <Checkbox checked={selectedLocations.includes(loc)} size="small" />
//               <ListItemText>{loc}</ListItemText>
//             </MenuItem>
//           ))}
//         <Box sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between' }}>
//           <Button size="small" color="error" onClick={() => setSelectedLocations([])}>
//             Clear All
//           </Button>
//           <Button variant="contained" size="small" onClick={() => setPickupMenuAnchor(null)}>
//             Done
//           </Button>
//         </Box>
//       </Menu> */}

//       {/* Mobile Drawer for Shipment States */}
//       <Drawer anchor="left" open={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)}>
//         <Box sx={{ width: 260, p: 2 }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//             <Typography variant="h6" sx={{ fontSize: 16 }}>
//               Shipment States
//             </Typography>
//             <IconButton size="small" onClick={() => setMobileDrawerOpen(false)}>
//               <MenuIcon />
//             </IconButton>
//           </Box>
//           <Divider sx={{ mb: 1 }} />
//           {shipmentStates.map((item) => (
//             <Box key={item} sx={{ mb: 0.5 }}>
//               <Typography
//                 onClick={() => {
//                   setSelectedView(item);
//                   setMobileDrawerOpen(false);
//                 }}
//                 sx={{
//                   cursor: 'pointer',
//                   fontWeight: selectedView === item ? 700 : 500,
//                   color: selectedView === item ? 'primary.main' : 'text.primary',
//                   fontSize: { xs: 13 },
//                   '&:hover': { color: 'primary.main' }
//                 }}
//               >
//                 {item}
//               </Typography>
//             </Box>
//           ))}
//         </Box>
//       </Drawer>
//     </Box>
//   );
// };

// export default MyOrder;

// download excel file code apply on this
// 

import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { markPickup, resetMarkPickup } from '../../api/myOrder/markPickupSlice';
import { toast } from 'react-toastify';
import { fetchOrders } from '../../api/myOrder/getOrderSlice';
import CalendarDate from '../../components/Calendar/CalendarDate';
import {
  Box,
  Typography,
  Grid,
  InputAdornment,
  TextField,
  Button,
  Checkbox,
  Paper,
  Stack,
  Pagination,
  Menu,
  MenuItem,
  ListItemText,
  Popover,
  MenuItem as MuiMenuItem,
  CircularProgress
} from '@mui/material';
import { format, startOfDay, endOfDay } from 'date-fns';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import ReadyForPickup from './ShipmentStates/ReadyForPickup';
import ReadyToShip from './ShipmentStates/ReadyToShip';
import InTransitTable from './ShipmentStates/InTransit';
import OutputDeliveryTable from './ShipmentStates/OutputDelivery';
import AllShipmentsTable from './ShipmentStates/AllShipments';
import DeliveredTable from './ShipmentStates/Delivered';
import RTOInTransitTable from './ShipmentStates/RTOIn-Transit';
import NewSaveOrderTable from './ShipmentStates/NewSaveOrder';
import MoreFiltersDialog from './MoreFilter/Morefilters';
import AddToPickupDialog from './AddToPickupDialog';

// Import Excel libraries
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

/* ---------- safe getter & mapper ---------- */
const safeGet = (obj, path, fallback = '') => {
  if (!obj || !path) return fallback;
  try {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj) ?? fallback;
  } catch {
    return fallback;
  }
};

const mapApiOrderToRow = (o = {}) => {
  const pkg = safeGet(o, 'metaData.packages.0', null) || safeGet(o, 'package', null) || null;

  const awbFromTop = o.awb || '';
  const awb = awbFromTop;

  const orderId = o.orderId || safeGet(o, 'orderDetails.orderId') || pkg?.refnum || '';

  const manifestedDateISO = o.createdAt || o.updatedAt || '';
  let manifestedDate = '';
  if (manifestedDateISO) {
    try {
      manifestedDate = format(new Date(manifestedDateISO), 'd LLL yyyy');
    } catch {
      manifestedDate = String(manifestedDateISO);
    }
  }

  const manifestedTimeISO = o.createdAt || '';
  let manifestedTime = '';
  if (manifestedTimeISO) {
    try {
      manifestedTime = format(new Date(manifestedTimeISO), 'hh:mm a');
    } catch {
      manifestedTime = '';
    }
  }

  const pickupPincode =
    safeGet(o, 'pickupDestinationDetails.pickupPincode') ||
    safeGet(o, 'orderDetails.pickupPincode') ||
    safeGet(o, 'shipment.pickupPincode') ||
    safeGet(o, 'shipment.pickupPoint') ||
    '';

  const destinationPincode =
    safeGet(o, 'pickupDestinationDetails.destinationPincode') ||
    safeGet(o, 'destinationDetails.destinationPincode') ||
    (safeGet(o, 'destinationDetails.city') ? `${safeGet(o, 'destinationDetails.city')}, ${safeGet(o, 'destinationDetails.state')}` : '') ||
    '';

  const lastUpdateISO = o.updatedAt || o.createdAt || '';
  let lastUpdate = '';
  if (lastUpdateISO) {
    try {
      lastUpdate = format(new Date(lastUpdateISO), 'd LLL yyyy, hh:mm a');
    } catch {
      lastUpdate = String(lastUpdateISO);
    }
  }

  const companyDetails = pkg?.client || safeGet(o, 'seller.businessName') || safeGet(o, 'sellerDetails.businessName') || '';

  const paymentType = safeGet(o, 'paymentMethod.method') || safeGet(o, 'modeInvoiceDetails.payment_mode') || pkg?.payment || '';

  const transport = (safeGet(o, 'shipment.deliveryType') || safeGet(o, 'orderDetails.deliveryType') || '').toString();

  const status = o.status || '';

  const itemsArray = Array.isArray(o.otherDetails?.items) ? o.otherDetails.items : [];
  const itemProductDetails = itemsArray.map((it) => it?.productDetail).filter(Boolean);

  const productDetail =
    safeGet(o, 'invoice.productDetail') ||
    safeGet(o, 'otherDetails.productDetail') ||
    (itemProductDetails.length ? itemProductDetails.join(', ') : '');

  const riskOfReturn = safeGet(o, 'metaData.risk') || safeGet(o, 'risk') || '';

  return {
    raw: o,
    _id: o._id,
    id: o._id,
    mongoId: o._id,
    awb,
    orderId,
    manifestedDateISO,
    manifestedDate,
    manifestedTime,
    status,
    pickupPincode,
    destinationPincode,
    pickup: pickupPincode,
    delivery: destinationPincode,
    lastUpdateISO,
    lastUpdate,
    companyDetails,
    paymentType,
    transport,
    productDetail,
    productDetails: productDetail,
    riskOfReturn
  };
};

const mapApiOrders = (arr = []) => (Array.isArray(arr) ? arr.map(mapApiOrderToRow) : []);

/* --------------------- MyOrder Component --------------------- */
const MyOrder = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const ordersState = useSelector(
    (s) =>
      s.orders ?? {
        loading: false,
        data: [],
        error: null,
        meta: null
      }
  );
  const cancelOrderState = useSelector((s) => s.cancelOrder ?? { success: false });
  const markPickupState = useSelector((state) => state.markPickup || {});

  // --- status mapping ---
  const statusDisplayToParam = {
    'Manifest': 'NewSaveOrder',
    'Ready To Ship': 'ReadyToShip',
    'Ready For Pickup': 'ReadyForPickup',
    'In Transit': 'InTransit',
    'RTO In-Transit': 'RTOIn-Transit',
    'Output Delivery': 'OutputDelivery',
    Delivered: 'Delivered',
    'All Shipments': 'AllShipments'
  };
  const paramToStatusDisplay = Object.entries(statusDisplayToParam).reduce((acc, [k, v]) => {
    acc[v] = k;
    return acc;
  }, {});

  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));

  // UI / Search / Pagination
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileStatusAnchor, setMobileStatusAnchor] = useState(null);
  const [selectedSearchType, setSelectedSearchType] = useState('AWB');
  const [openMoreFilter, setOpenMoreFilter] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openPickupDialog, setOpenPickupDialog] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Table selection & view
  const [selectedShipments, setSelectedShipments] = useState([]);

  const getInitialViewFromQuery = useCallback(() => {
    const q = new URLSearchParams(location.search);
    const s = q.get('status');
    if (s) {
      return paramToStatusDisplay[s] || Object.keys(statusDisplayToParam).find((k) => statusDisplayToParam[k] === s) || s;
    }
    return 'Manifest';
  }, [location.search, paramToStatusDisplay, statusDisplayToParam]);

  const [selectedView, setSelectedView] = useState(getInitialViewFromQuery);

  // Filters
  const [manifestedRange, setManifestedRange] = useState([null, null]);
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Pickup Location multi-select
  const [pickupLocationMenuAnchor, setPickupLocationMenuAnchor] = useState(null);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [pickupSearchTerm, setPickupSearchTerm] = useState('');

  // Transport Mode multi-select
  const [anchorTransport, setAnchorTransport] = useState(null);
  const [selectedTransportModes, setSelectedTransportModes] = useState([]);
  const [transportSearchTerm, setTransportSearchTerm] = useState('');
  const transportModesStatic = ['Express', 'Surface'];

  // Payment Mode multi-select
  const [anchorPayment, setAnchorPayment] = useState(null);
  const [selectedPaymentModes, setSelectedPaymentModes] = useState([]);
  const paymentModesStatic = ['Cash on Delivery', 'Pickup', 'Prepaid', 'Replacement'];

  // Risk of Return
  const [anchorRiskOfReturn, setAnchorRiskOfReturn] = useState(null);
  const [selectedRisks, setSelectedRisks] = useState([]);
  const riskOfReturnOptions = ['High', 'Medium', 'Low'];

  // Excel Download Function (from code #2)
  const handleDownload = async () => {
    if (currentData.length === 0) {
      toast.warning('No data available to export');
      return;
    }

    setIsExporting(true);
    
    try {
      // Prepare the data for export
      const exportData = currentData.map((row) => {
        const exportRow = {};
        
        // AWB column - only for tables that have it
        if (selectedView !== 'Manifest') {
          exportRow['AWB Number'] = row.awb || '';
        }
        
        // Common columns for all tables (including New Save Order)
        exportRow['Order ID'] = row.orderId || '';
        exportRow['Manifested Date'] = row.manifestedDate || '';
        exportRow['Manifested Time'] = row.manifestedTime || '';
        exportRow['Status'] = row.status || '';
        exportRow['Pickup Pincode'] = row.pickupPincode || '';
        exportRow['Destination Pincode'] = row.destinationPincode || '';
        exportRow['Last Update'] = row.lastUpdate || '';
        exportRow['Company/Client'] = row.companyDetails || '';
        exportRow['Payment Type'] = row.paymentType || '';
        exportRow['Transport Mode'] = row.transport || '';
        exportRow['Product Details'] = row.productDetail || '';
        exportRow['Risk of Return'] = row.riskOfReturn || '';
        exportRow['Pickup Location'] = row.pickup || '';
        exportRow['Delivery Location'] = row.delivery || '';
        exportRow['Mongo ID'] = row._id || '';
        exportRow['Manifested Date (ISO)'] = row.manifestedDateISO || '';
        exportRow['Last Update (ISO)'] = row.lastUpdateISO || '';
        
        // Add any additional columns based on selectedView
        switch (selectedView) {
          case 'Manifest':
            // Already handled above (no AWB)
            break;
          case 'Ready To Ship':
            // You could add Ready To Ship specific columns here
            break;
          case 'In Transit':
            // In Transit specific columns
            break;
          // ... other views
          default:
            break;
        }
        
        return exportRow;
      });

      // Create worksheet
      const worksheet = XLSX.utils.json_to_sheet(exportData);
      
      // Auto-size columns
      const maxWidths = {};
      exportData.forEach((row) => {
        Object.keys(row).forEach((key) => {
          const cellValue = String(row[key] || '');
          const currentMax = maxWidths[key] || key.length;
          maxWidths[key] = Math.max(currentMax, cellValue.length);
        });
      });
      
      worksheet['!cols'] = Object.keys(maxWidths).map((key) => ({
        wch: Math.min(maxWidths[key] + 2, 50)
      }));

      // Create workbook with sheet name as selected view
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, selectedView);

      // Generate Excel file
      const excelBuffer = XLSX.write(workbook, { 
        bookType: 'xlsx', 
        type: 'array' 
      });
      
      const blob = new Blob([excelBuffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' 
      });

      // Create filename with relevant info
      let filename = `Shipments_${selectedView.replace(/[^a-zA-Z0-9]/g, '_')}`;
      
      // Add date range if selected
      if (manifestedRange[0] && manifestedRange[1]) {
        const fromDate = format(manifestedRange[0], 'dd-MMM-yy');
        const toDate = format(manifestedRange[1], 'dd-MMM-yy');
        filename += `_${fromDate}_to_${toDate}`;
      }
      
      // Add search term if exists
      if (search.trim()) {
        filename += `_search_${search.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '_')}`;
      }
      
      // Add timestamp
      const timestamp = format(new Date(), 'yyyy-MM-dd_HH-mm');
      filename += `_${timestamp}.xlsx`;

      // Save file
      saveAs(blob, filename);
      
      toast.success(`Report downloaded: ${filename}`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export report. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // UI helpers
  const handleClickSearchType = (event) => setAnchorEl(event.currentTarget);
  const handleCloseSearchType = (val) => {
    if (val) setSelectedSearchType(val);
    setAnchorEl(null);
  };

  const pickupLocationHandleDateClick = (event) => setPickupLocationMenuAnchor(event.currentTarget);
  const handlePickupLocationDateClose = () => setPickupLocationMenuAnchor(null);

  const handleTransportClick = (e) => setAnchorTransport(e.currentTarget);
  const handleTransportClose = () => setAnchorTransport(null);
  const handleToggleTransportMode = (mode) =>
    setSelectedTransportModes((prev) => (prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]));
  const handleClearAllTransportMode = () => setSelectedTransportModes([]);

  const paymentModeHandleClick = (e) => setAnchorPayment(e.currentTarget);
  const paymentModeHandleClose = () => setAnchorPayment(null);
  const handleTogglePaymentMode = (mode) =>
    setSelectedPaymentModes((prev) => (prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]));
  const handleClearAllPaymentMode = () => setSelectedPaymentModes([]);

  const riskOfReturnHandleButtonClick = (e) => setAnchorRiskOfReturn(e.currentTarget);
  const riskOfReturnHandleClose = () => setAnchorRiskOfReturn(null);
  const riskOfReturnHandleToggle = (option) =>
    setSelectedRisks((prev) => (prev.includes(option) ? prev.filter((i) => i !== option) : [...prev, option]));
  const handleClearAllRiskOfReturn = () => setSelectedRisks([]);

  // mobile status menu
  const openMobileStatusMenu = (e) => setMobileStatusAnchor(e.currentTarget);
  const closeMobileStatusMenu = () => setMobileStatusAnchor(null);

  // Sync selectedView with URL
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const statusParam = q.get('status');
    if (statusParam) {
      const display =
        paramToStatusDisplay[statusParam] ||
        Object.keys(statusDisplayToParam).find((k) => statusDisplayToParam[k] === statusParam) ||
        statusParam;
      if (display && display !== selectedView) setSelectedView(display);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const handleDownloadInvoice = (e, shipments) => {
    e?.stopPropagation?.();

    
    const shipmentList = Array.isArray(shipments)
      ? shipments
      : [shipments];

    navigate('/shipment/invoice', {
      state: { shipments: shipmentList }
    });
  };

  const handleLabel = (shipment) => {
    let orderIds = [];

    if (Array.isArray(shipment)) {
      // shipment is array of objects
      orderIds = shipment.map((s) => s._id || s.orderId);
    } else if (selectedShipments.length > 1) {
      // multiple selected
      orderIds = selectedShipments;
    } else {
      // single shipment
      orderIds = [shipment._id || shipment.orderId];
    }

    if (!orderIds.length) {
      alert('No shipment selected for printing!');
      return;
    }

    // Redirect to LabelPrintPage with multiple orderIds as query
    navigate(`/shipment/label?orderIds=${orderIds.join(',')}`);
  };


  // Update URL when selectedView changes
  useEffect(() => {
    const param = statusDisplayToParam[selectedView] || selectedView;
    const q = new URLSearchParams(location.search);
    if (q.get('status') !== param) {
      q.set('status', param);
      navigate({ pathname: '/shipment/my-order', search: `?${q.toString()}` }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedView]);

  // On view change: first fetch
  useEffect(() => {
    const statusParam = statusDisplayToParam[selectedView] || selectedView || undefined;

    setSelectedShipments([]);
    setPage(1);

    const payload = {
      ...(statusParam && statusParam !== 'AllShipments' ? { status: statusParam } : {}),
      page: 1,
      limit: rowsPerPage
    };

    dispatch(fetchOrders(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, selectedView]);

  // Page / filter-driven fetch
  useEffect(() => {
    const statusParam = statusDisplayToParam[selectedView] || selectedView || undefined;

    const payload = {
      ...(statusParam && statusParam !== 'AllShipments' ? { status: statusParam } : {}),
      page,
      limit: rowsPerPage,
      search: search || undefined,
      pickupPincodes: selectedLocations.length ? selectedLocations : undefined,
      transportModes: selectedTransportModes.length ? selectedTransportModes : undefined,
      paymentModes: selectedPaymentModes.length ? selectedPaymentModes : undefined,
      riskOfReturn: selectedRisks.length ? selectedRisks : undefined,
      dateFrom: manifestedRange[0] ? startOfDay(manifestedRange[0]).toISOString() : undefined,
      dateTo: manifestedRange[1] ? endOfDay(manifestedRange[1]).toISOString() : undefined
    };

    dispatch(fetchOrders(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    dispatch,
    page,
    rowsPerPage,
    JSON.stringify(selectedLocations),
    JSON.stringify(selectedTransportModes),
    JSON.stringify(selectedPaymentModes),
    JSON.stringify(selectedRisks),
    search,
    manifestedRange[0]?.toString(),
    manifestedRange[1]?.toString(),
    selectedView
  ]);

  // Refetch after cancel success
  useEffect(() => {
    if (!cancelOrderState.success) return;

    const statusParam = statusDisplayToParam[selectedView] || selectedView || undefined;

    const payload = {
      ...(statusParam && statusParam !== 'AllShipments' ? { status: statusParam } : {}),
      page,
      limit: rowsPerPage,
      search: search || undefined,
      pickupPincodes: selectedLocations.length ? selectedLocations : undefined,
      transportModes: selectedTransportModes.length ? selectedTransportModes : undefined,
      paymentModes: selectedPaymentModes.length ? selectedPaymentModes : undefined,
      riskOfReturn: selectedRisks.length ? selectedRisks : undefined,
      dateFrom: manifestedRange[0] ? startOfDay(manifestedRange[0]).toISOString() : undefined,
      dateTo: manifestedRange[1] ? endOfDay(manifestedRange[1]).toISOString() : undefined
    };

    dispatch(fetchOrders(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cancelOrderState.success,
    dispatch,
    selectedView,
    page,
    rowsPerPage,
    search,
    JSON.stringify(selectedLocations),
    JSON.stringify(selectedTransportModes),
    JSON.stringify(selectedPaymentModes),
    JSON.stringify(selectedRisks),
    manifestedRange[0]?.toString(),
    manifestedRange[1]?.toString()
  ]);

  // Refetch after successful pickup
  useEffect(() => {
    if (markPickupState.status !== 'succeeded') return;

    setSelectedShipments([]);
    setOpenPickupDialog(false);
    dispatch(fetchOrders({ status: statusDisplayToParam[selectedView] }));
    dispatch(resetMarkPickup());
  }, [markPickupState.status, dispatch, selectedView]);

  /* ----------------- DATA MAPPING ----------------- */
  const rowsFromApi = useMemo(() => {
    const root = ordersState?.data;

    let arr = [];

    // Case 1: data is already an array of orders
    if (Array.isArray(root)) {
      arr = root;
    }
    // Case 2: data is { orders: [...] }
    else if (Array.isArray(root?.orders)) {
      arr = root.orders;
    }
    // Case 3: data is full response { statusCode, data: { orders: [...] } }
    else if (Array.isArray(root?.data?.orders)) {
      arr = root.data.orders;
    }

    return mapApiOrders(arr);
  }, [ordersState?.data]);

  const serverMeta = useMemo(() => {
    // If meta is already stored separately
    if (ordersState?.meta && ordersState.meta.page !== undefined) {
      return ordersState.meta;
    }

    const root = ordersState?.data;

    // Case 1: data = { pagination: {...} }
    if (root?.pagination && root.pagination.page !== undefined) {
      return root.pagination;
    }

    // Case 2: data = full response { statusCode, data: { orders, pagination } }
    if (root?.data?.pagination && root.data.pagination.page !== undefined) {
      return root.data.pagination;
    }

    return null;
  }, [ordersState]);

  const pickupLocationsFromData = useMemo(() => {
    const s = new Set();
    rowsFromApi.forEach((r) => {
      if (r.pickupPincode) s.add(String(r.pickupPincode));
      if (r.destinationPincode) s.add(String(r.destinationPincode));
      const pcode = safeGet(r.raw, 'pickupDestinationDetails.pickupPincode');
      if (pcode) s.add(String(pcode));
      const destCode =
        safeGet(r.raw, 'pickupDestinationDetails.destinationPincode') || safeGet(r.raw, 'destinationDetails.destinationPincode');
      if (destCode) s.add(String(destCode));
    });
    return Array.from(s).sort();
  }, [rowsFromApi]);

  const transportOptionsFromData = useMemo(() => {
    const s = new Set();
    rowsFromApi.forEach((r) => {
      if (r.transport) s.add(String(r.transport));
    });
    return Array.from(s.size ? s : new Set(transportModesStatic));
  }, [rowsFromApi, transportModesStatic]);

  const paymentOptionsFromData = useMemo(() => {
    const s = new Set();
    rowsFromApi.forEach((r) => {
      if (r.paymentType) s.add(String(r.paymentType));
    });
    return Array.from(s.size ? s : new Set(paymentModesStatic));
  }, [rowsFromApi, paymentModesStatic]);

  const isServerPaged = !!(serverMeta && serverMeta.page !== undefined);

  // FIXED: Always apply client-side filtering
  const filteredRows = useMemo(() => {
    let result = rowsFromApi;
    
    // Apply date filtering if dates are selected
    const [start, end] = manifestedRange;
    if (start && end) {
      result = result.filter((r) => {
        if (!r.manifestedDateISO) return false;
        
        try {
          const orderDate = new Date(r.manifestedDateISO);
          const startDate = startOfDay(start);
          const endDate = endOfDay(end);
          
          // Check if order date is within range
          return orderDate >= startDate && orderDate <= endDate;
        } catch {
          return false;
        }
      });
    }
    
    // Apply pickup location filter
    if (selectedLocations.length > 0) {
      result = result.filter((r) => {
        const matchesPickup = selectedLocations.some((loc) => {
          const locStr = String(loc || '').toLowerCase();
          const rowPickup = String(r.pickupPincode || r.pickup || '').toLowerCase();
          const rowDestination = String(r.destinationPincode || r.delivery || '').toLowerCase();
          const rawPickup = String(
            safeGet(r.raw, 'pickupDestinationDetails.pickupPincode') || safeGet(r.raw, 'shipment.pickupPincode') || ''
          ).toLowerCase();
          const rawDestination = String(
            safeGet(r.raw, 'pickupDestinationDetails.destinationPincode') || safeGet(r.raw, 'destinationDetails.destinationPincode') || ''
          ).toLowerCase();
          return (
            rowPickup.includes(locStr) || rowDestination.includes(locStr) || rawPickup.includes(locStr) || rawDestination.includes(locStr)
          );
        });
        return matchesPickup;
      });
    }
    
    // Apply transport mode filter
    if (selectedTransportModes.length > 0) {
      result = result.filter((r) => {
        const lowTransport = (r.transport || '').toLowerCase();
        return selectedTransportModes.some((m) => lowTransport.includes(String(m).toLowerCase()));
      });
    }
    
    // Apply payment mode filter
    if (selectedPaymentModes.length > 0) {
      result = result.filter((r) => {
        const lowPay = (r.paymentType || '').toLowerCase();
        return selectedPaymentModes.some((m) => lowPay.includes(String(m).toLowerCase()));
      });
    }
    
    // Apply risk of return filter
    if (selectedRisks.length > 0) {
      result = result.filter((r) => {
        const riskVal = (r.riskOfReturn || '').toLowerCase();
        return selectedRisks.some((rr) => riskVal.includes(String(rr).toLowerCase()));
      });
    }
    
    // Apply search filter
    if (search && search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((r) => {
        const inAwb = (r.awb || '').toLowerCase().includes(q);
        const inOrder = (r.orderId || '').toLowerCase().includes(q);
        const phoneInRaw = (safeGet(r.raw, 'destinationDetails.phoneNumber') || safeGet(r.raw, 'consignee.phoneNumber') || '')
          .toString()
          .toLowerCase()
          .includes(q);
        return inAwb || inOrder || phoneInRaw;
      });
    }
    
    return result;
  }, [
    rowsFromApi, 
    manifestedRange, 
    selectedLocations, 
    selectedTransportModes, 
    selectedPaymentModes, 
    selectedRisks, 
    search
  ]);

  const buckets = useMemo(() => {
    const b = {
      NewSaveOrder: [],
      ReadyToShip: [],
      ReadyForPickup: [],
      InTransit: [],
      'RTOIn-Transit': [],
      OutputDelivery: [],
      Delivered: [],
      AllShipments: []
    };
    filteredRows.forEach((r) => {
      const s = (r.status || '').toString().trim();
      switch (s) {
        case 'NewSaveOrder':
          b.NewSaveOrder.push(r);
          break;
        case 'ReadyToShip':
          b.ReadyToShip.push(r);
          break;
        case 'ReadyForPickup':
          b.ReadyForPickup.push(r);
          break;
        case 'InTransit':
          b.InTransit.push(r);
          break;
        case 'RTOIn-Transit':
        case 'RTOInTransit':
          b['RTOIn-Transit'].push(r);
          break;
        case 'OutputDelivery':
          b.OutputDelivery.push(r);
          break;
        case 'Delivered':
          b.Delivered.push(r);
          break;
        default:
          break;
      }
      b.AllShipments.push(r);
    });
    return b;
  }, [filteredRows]);

  const currentData = useMemo(() => {
    switch (selectedView) {
      case 'Manifest':
        return buckets.NewSaveOrder;
      case 'Ready To Ship':
        return buckets.ReadyToShip;
      case 'Ready For Pickup':
        return buckets.ReadyForPickup;
      case 'In Transit':
        return buckets.InTransit;
      case 'RTO In-Transit':
        return buckets['RTOIn-Transit'];
      case 'Output Delivery':
        return buckets.OutputDelivery;
      case 'Delivered':
        return buckets.Delivered;
      case 'All Shipments':
        return buckets.AllShipments;
      default:
        return [];
    }
  }, [selectedView, buckets]);

  // Calculate total and pagination based on filtered data
  const total = currentData.length;

  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * rowsPerPage;
  const endIdx = Math.min(startIdx + rowsPerPage, total);

  // Always use client-side pagination since we're filtering client-side
  const pagedData = currentData.slice(startIdx, endIdx);

  // Debug logging (optional - remove in production)
  useEffect(() => {
    console.log('Filtering Debug:', {
      selectedView,
      manifestedRange: manifestedRange.map(d => d ? format(d, 'yyyy-MM-dd') : null),
      rowsFromApiCount: rowsFromApi.length,
      filteredRowsCount: filteredRows.length,
      currentDataCount: currentData.length,
      pagedDataCount: pagedData.length,
      startIdx,
      endIdx,
      total,
      totalPages
    });
  }, [selectedView, manifestedRange, rowsFromApi, filteredRows, currentData, pagedData, startIdx, endIdx, total, totalPages]);

  // selection reset on filters
  useEffect(() => {
    setSelectedShipments([]);
    setPage(1);
  }, [selectedView, manifestedRange, selectedLocations, selectedTransportModes, selectedPaymentModes, selectedRisks, search]);

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedShipments(currentData.map((r) => r._id));
    } else {
      setSelectedShipments([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedShipments((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleUploadBulkOrder = () => navigate('/shipment/bulk-order');
  const handleNewOrderShipment = () => navigate('/new/order');

  /* -------------------- RENDER -------------------- */
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial' }}>
        {/* Sidebar */}
        {isSmUp ? (
          <Box sx={{ width: 140, borderRight: '1px solid #ddd', p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Shipment States
            </Typography>
            {Object.keys(statusDisplayToParam).map((item) => (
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
                  '&:hover': { color: 'primary.main' }
                }}
                onClick={() => setSelectedView(item)}
              >
                {item}
              </Typography>
            ))}
          </Box>
        ) : null}

        {/* Main Content */}
        <Box sx={{ flex: 1, p: { xs: 1, sm: 3 }, overflowX: 'auto' }}>
          {/* Mobile top bar */}
          {isXs && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 2,
                gap: 1
              }}
            >
              <Button
                variant="outlined"
                startIcon={<MenuIcon />}
                endIcon={<ArrowDropDownIcon />}
                onClick={openMobileStatusMenu}
                sx={{
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  flex: '1 1 auto'
                }}
              >
                {selectedView}
              </Button>
              <Menu anchorEl={mobileStatusAnchor} open={Boolean(mobileStatusAnchor)} onClose={closeMobileStatusMenu}>
                {Object.keys(statusDisplayToParam).map((item) => (
                  <MenuItem
                    key={item}
                    onClick={() => {
                      setSelectedView(item);
                      closeMobileStatusMenu();
                    }}
                  >
                    {item}
                  </MenuItem>
                ))}
              </Menu>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  onClick={handleDownload}
                  sx={{ borderRadius: '8px', whiteSpace: 'nowrap', px: 1 }}
                  disabled={isExporting || currentData.length === 0}
                >
                  {isExporting ? 'Exporting...' : 'Download'}
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNewOrderShipment}
                  sx={{ borderRadius: '8px', whiteSpace: 'nowrap', px: 1 }}
                >
                  New
                </Button>
              </Box>
            </Box>
          )}

          {/* Desktop top bar */}
          {!isXs && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                mb: 3,
                gap: 1
              }}
            >
              <Box sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedView}</Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Button
                  variant="contained"
                  onClick={handleDownload}
                  sx={{ borderRadius: '8px', whiteSpace: 'nowrap' }}
                  disabled={isExporting || currentData.length === 0}
                  startIcon={isExporting ? <CircularProgress size={16} /> : null}
                >
                  {isExporting ? 'Exporting...' : 'Download report'}
                </Button>
                <Button variant="outlined" onClick={handleUploadBulkOrder} sx={{ borderRadius: '8px', whiteSpace: 'nowrap' }}>
                  Upload bulk Shipments
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNewOrderShipment}
                  sx={{ borderRadius: '8px', whiteSpace: 'nowrap' }}
                >
                  New Order
                </Button>
              </Box>
            </Box>
          )}

          {/* Filters */}
          <Box sx={{ flexGrow: 1, p: 2 }}>
            <Grid container spacing={2} alignItems="center">
              {/* Search */}
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={handleClickSearchType}
                    sx={{
                      borderRadius: '6px 0 0 6px',
                      px: 2,
                      textTransform: 'none',
                      minWidth: 'auto'
                    }}
                  >
                    {selectedSearchType}
                  </Button>
                  <TextField
                    placeholder={`Search ${selectedSearchType}`}
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      )
                    }}
                  />
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => handleCloseSearchType(null)}>
                    <MenuItem onClick={() => handleCloseSearchType('AWB')}>AWB</MenuItem>
                    <MenuItem onClick={() => handleCloseSearchType('Order ID')}>Order ID</MenuItem>
                    <MenuItem onClick={() => handleCloseSearchType('Phone')}>Phone</MenuItem>
                  </Menu>
                </Box>
              </Grid>

              {/* Manifested Date */}
              <Grid item xs={6} sm={3} md={2}>
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ExpandMoreIcon sx={{ fontSize: 14 }} />}
                  onClick={() => setCalendarOpen(true)}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    display: 'inline-flex',
                    fontSize: 11,
                    alignItems: 'center'
                  }}
                >
                  {manifestedRange[0] && manifestedRange[1]
                    ? `${format(manifestedRange[0], 'd LLL yyyy')} to ${format(manifestedRange[1], 'd LLL yyyy')}`
                    : 'Manifested Date'}
                </Button>
              </Grid>

              {/* Pickup Location */}
              <Grid item xs={6} sm={3} md={2.2}>
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
                  onClick={pickupLocationHandleDateClick}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    minWidth: 'auto',
                    px: 1,
                    fontSize: 12,
                    justifyContent: 'space-between'
                  }}
                >
                  {selectedLocations.length > 0 ? selectedLocations.join(', ') : 'Pickup Pincode'}
                </Button>
              </Grid>

              {/* Transport Mode */}
              <Grid item xs={6} sm={3} md={2.2}>
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
                  onClick={handleTransportClick}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    minWidth: 'auto',
                    px: 1,
                    fontSize: 12,
                    justifyContent: 'space-between'
                  }}
                >
                  {selectedTransportModes.length > 0 ? selectedTransportModes.join(', ') : 'Transport Mode'}
                </Button>
              </Grid>

              {/* Payment Mode */}
              <Grid item xs={6} sm={3} md={2.2}>
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ExpandMoreIcon sx={{ fontSize: 12 }} />}
                  onClick={paymentModeHandleClick}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    minWidth: 'auto',
                    mx: 1,
                    fontSize: 12
                  }}
                >
                  {selectedPaymentModes.length > 0 ? selectedPaymentModes.join(', ') : 'Payment Mode'}
                </Button>
              </Grid>

              {/* Risk of Return */}
              <Grid item xs={6} sm={3} md={2.2}>
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
                  onClick={riskOfReturnHandleButtonClick}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    fontSize: 12
                  }}
                >
                  {selectedRisks.length > 0 ? selectedRisks.join(', ') : 'Risk Of Return'}
                </Button>
              </Grid>

              {/* More Filters */}
              <Grid item xs={6} sm={3} md={2}>
                <Button
                  variant="contained"
                  endIcon={<KeyboardArrowRightIcon />}
                  onClick={() => setOpenMoreFilter(true)}
                  sx={{
                    whiteSpace: 'nowrap',
                    textTransform: 'none',
                    fontSize: 12
                  }}
                >
                  More Filters
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Pickup Location Menu */}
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
            {pickupLocationsFromData
              .filter((loc) => loc.toLowerCase().includes(pickupSearchTerm.toLowerCase()))
              .map((loc) => (
                <MuiMenuItem
                  key={loc}
                  value={loc}
                  onClick={() => {
                    if (selectedLocations.includes(loc)) setSelectedLocations(selectedLocations.filter((i) => i !== loc));
                    else setSelectedLocations([...selectedLocations, loc]);
                  }}
                >
                  <Checkbox checked={selectedLocations.indexOf(loc) > -1} />
                  <ListItemText primary={loc} />
                </MuiMenuItem>
              ))}
            <Box
              sx={{
                px: 2,
                pb: 1,
                pt: 0.5,
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <Button size="small" color="error" onClick={() => setSelectedLocations([])} sx={{ textTransform: 'none' }}>
                Clear All
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={handlePickupLocationDateClose}
                sx={{ borderRadius: '8px', textTransform: 'none' }}
              >
                Done
              </Button>
            </Box>
          </Menu>

          {/* Transport Menu */}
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
                value={transportSearchTerm}
                onChange={(e) => setTransportSearchTerm(e.target.value)}
              />
            </Box>
            {transportOptionsFromData
              .filter((opt) => opt.toLowerCase().includes(transportSearchTerm.toLowerCase()))
              .map((option) => (
                <MuiMenuItem key={option} value={option} onClick={() => handleToggleTransportMode(option)}>
                  <Checkbox checked={selectedTransportModes.indexOf(option) > -1} />
                  <ListItemText primary={option} />
                </MuiMenuItem>
              ))}
            <Box
              sx={{
                px: 2,
                pb: 1,
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <Button onClick={handleClearAllTransportMode} sx={{ color: 'red', textTransform: 'none' }}>
                Clear All
              </Button>
              <Button variant="contained" size="small" onClick={handleTransportClose} sx={{ borderRadius: '8px', textTransform: 'none' }}>
                Done
              </Button>
            </Box>
          </Menu>

          {/* Payment Popover */}
          <Popover
            open={Boolean(anchorPayment)}
            anchorEl={anchorPayment}
            onClose={paymentModeHandleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          >
            <Box>
              {paymentOptionsFromData.map((name) => (
                <MuiMenuItem key={name} value={name} onClick={() => handleTogglePaymentMode(name)}>
                  <Checkbox checked={selectedPaymentModes.includes(name)} />
                  <ListItemText primary={name} />
                </MuiMenuItem>
              ))}
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1,
                borderTop: '1px solid #e0e0e0'
              }}
            >
              <Button onClick={handleClearAllPaymentMode} sx={{ color: 'red', textTransform: 'none' }}>
                Clear All
              </Button>
              <Button onClick={paymentModeHandleClose} variant="contained" color="primary" sx={{ textTransform: 'none' }}>
                Done
              </Button>
            </Box>
          </Popover>

          {/* Risk of return Popover */}
          <Popover
            open={Boolean(anchorRiskOfReturn)}
            anchorEl={anchorRiskOfReturn}
            onClose={riskOfReturnHandleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          >
            <Box>
              {riskOfReturnOptions.map((option) => (
                <MuiMenuItem key={option} onClick={() => riskOfReturnHandleToggle(option)}>
                  <Checkbox edge="start" checked={selectedRisks.includes(option)} tabIndex={-1} disableRipple />
                  <ListItemText primary={option} />
                </MuiMenuItem>
              ))}
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1,
                borderTop: '1px solid #e0e0e0'
              }}
            >
              <Button onClick={handleClearAllRiskOfReturn} sx={{ color: 'red', textTransform: 'none' }}>
                Clear All
              </Button>
              <Button variant="contained" color="primary" size="small" onClick={riskOfReturnHandleClose}>
                Done
              </Button>
            </Box>
          </Popover>

          {/* More filters dialog */}
          <MoreFiltersDialog open={openMoreFilter} onClose={() => setOpenMoreFilter(false)} />

          {/* Pickup Reminder */}
          <Paper
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderRadius: '8px',
              mb: 2
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AccessTimeIcon sx={{ color: 'text.secondary' }} />
              <Typography>
                Schedule pickup within <b>22.47 Hrs</b> to ensure a pickup happens tomorrow.
              </Typography>
            </Box>
            <Button
              variant="contained"
              sx={{
                bgcolor: '#212121',
                color: '#fff',
                display: { xs: 'none', sm: 'inline-flex' }
              }}
            >
              Add All Orders to Pickup
            </Button>
          </Paper>

          {/* -------- Bulk Action Bar (shown when rows are selected) -------- */}
          {selectedShipments.length > 0 && selectedView === 'Ready To Ship' && (
            <Paper
              elevation={2}
              sx={{
                position: 'sticky',
                top: 0,
                zIndex: 30,
                mb: 2,
                px: 2,
                py: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: 2,
                backgroundColor: '#fff'
              }}
            >
              {/* Left: Selected Count */}
              <Stack direction="row" alignItems="center" spacing={2}>
                <Typography
                  sx={{
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1,
                    backgroundColor: '#f1f3f4',
                    fontWeight: 600
                  }}
                >
                  {selectedShipments.length} Selected
                </Typography>

                <Button variant="contained" color="primary" onClick={() => setOpenPickupDialog(true)}>
                  Add to Pickup
                </Button>
              </Stack>

              <AddToPickupDialog
                open={openPickupDialog}
                onClose={() => setOpenPickupDialog(false)}
                selectedShipments={selectedShipments}
              />

              {/* Right: Actions */}
              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  onClick={() => handleLabel(selectedShipments.map(id => currentData.find(r => r._id === id)))}
                  disabled={!selectedShipments.length}
                >
                  Print Shipping Label
                </Button>

                <Button
                  variant="outlined"
                  disabled={!selectedShipments.length}
                  onClick={(e) =>
                    handleDownloadInvoice(
                      e,
                      selectedShipments.map(id =>
                        currentData.find(r => r._id === id)
                      )
                    )
                  }
                >
                  Print Invoices
                </Button>


                <Button
                  variant="outlined"
                  onClick={() => {
                    console.log('Escalate:', selectedShipments);
                  }}
                >
                  Escalate
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => {
                    console.log('Revert to Pending:', selectedShipments);
                  }}
                >
                  Revert to Pending
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => {
                    console.log('Cancel Shipments:', selectedShipments);
                  }}
                >
                  Cancel Shipment
                </Button>
              </Stack>
            </Paper>
          )}

          {/* Table Area */}
          <Box sx={{ position: 'relative' }}>
            {ordersState.loading && (
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  zIndex: 20
                }}
              >
                <CircularProgress />
              </Box>
            )}

            {selectedView === 'Manifest' && (
              <NewSaveOrderTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'Ready To Ship' && (
              <ReadyToShip
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'Ready For Pickup' && (
              <ReadyForPickup
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'In Transit' && (
              <InTransitTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'RTO In-Transit' && (
              <RTOInTransitTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'Output Delivery' && (
              <OutputDeliveryTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'Delivered' && (
              <DeliveredTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}
            {selectedView === 'All Shipments' && (
              <AllShipmentsTable
                selectedShipments={selectedShipments}
                handleSelectAll={handleSelectAll}
                handleSelectOne={handleSelectOne}
                status={selectedView}
                data={pagedData}
              />
            )}

            {/* Pagination */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 2,
                gap: 1
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2" color="text.secondary">
                  Showing {total === 0 ? 0 : startIdx + 1} - {endIdx} of {total}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  |
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Show
                </Typography>
                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(1);
                  }}
                  style={{
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    padding: '4px 8px'
                  }}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <Typography variant="body2" color="text.secondary">
                  per page
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2">Page</Typography>
                <Pagination count={totalPages} page={safePage} onChange={(_, p) => setPage(p)} />
              </Stack>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Calendar dialog */}
      <CalendarDate
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        value={manifestedRange}
        onChange={(range) => {
          const [s, e] = range || [null, null];
          setManifestedRange([s ? startOfDay(s) : null, e ? endOfDay(e) : null]);
        }}
        title="Select Manifested Date Range"
      />
    </LocalizationProvider>
  );
};

export default MyOrder;