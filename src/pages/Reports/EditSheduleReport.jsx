import React, { useState } from "react";
import {
    Box, Typography, TextField, Button, MenuItem,
    Chip, Paper, Checkbox, FormControl, InputLabel,
    Select, OutlinedInput, Dialog, DialogContent, DialogTitle, DialogActions
} from "@mui/material";

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { StaticTimePicker } from '@mui/x-date-pickers/StaticTimePicker';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import dayjs from 'dayjs';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";

export default function EditReportDialog({ open, handleClose }) {
    const navigate = useNavigate();
    const [emails, setEmails] = useState([]);
    const [newEmail, setNewEmail] = useState("");
    const [frequency, setFrequency] = useState("Every Month");
    const [selectedDays, setSelectedDays] = useState([]);
    const [selectedDates, setSelectedDates] = useState([]);

    // ✅ Add Email
    const handleAddEmail = (e) => {
        if (e.key === "Enter" && newEmail.trim() !== "" && newEmail.includes("@")) {
            setEmails([...emails, newEmail.trim()]);
            setNewEmail("");
        }
    };

    // ✅ Handle Day toggle
    const handleDayToggle = (day) => {
        setSelectedDays((prev) =>
            prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
        );
    };

    // ✅ Handle Date change
    const handleDateChange = (event) => {
        setSelectedDates(event.target.value);
    };

    // ✅ Summary function
    const getSummaryText = () => {
        if (frequency === "Every Month" && selectedDates.length > 0) {
            const dates = [...selectedDates].sort((a, b) => a - b);
            if (dates.length <= 3) {
                return dates.map((d) => `${d}th`).join(", ");
            }
            return `${dates[0]}th, ${dates[1]}th & more`;
        }
        if (frequency === "Every Week" && selectedDays.length > 0) {
            const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const sortedDays = dayNames.filter((_, idx) => selectedDays.includes(idx));
            if (sortedDays.length <= 3) {
                return sortedDays.join(", ");
            }
            return `${sortedDays[0]}, ${sortedDays[1]} & more`;
        }
        return "";
    };

    const [openTimePicker, setOpenTimePicker] = useState(false);
    const [timeValue, setTimeValue] = useState(new Date());

    const handleOpenTimePicker = () => setOpenTimePicker(true);
    const handleCloseTimePicker = () => setOpenTimePicker(false);

    // New state for DatePicker
    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [dateValue, setDateValue] = useState(null);

    const handleOpenDatePicker = () => setOpenDatePicker(true);
    const handleCloseDatePicker = () => setOpenDatePicker(false);


    const orderTypesOptions = ["COD", "Pre-paid", "Pickup", "REPL"];
    const orderStatusOptions = ["Manifested", "In Transit", "Pending", "Dispatched", "Delivered", "Open", "Scheduled", "DTO", "RTO", "Not Picked", "Closed", "Canceled", "LOST"];
    const subStatusOptions = ["Returned", "Undelivered", "Delivered", "Lost", "Pick-up Pending"];

    // State for selected values
    const [orderTypes, setOrderTypes] = useState([]);
    const [orderStatuses, setOrderStatuses] = useState([]);
    const [subStatuses, setSubStatuses] = useState([]);

    // State to control menu open/close
    const [openOrderTypes, setOpenOrderTypes] = useState(false);
    const [openOrderStatuses, setOpenOrderStatuses] = useState(false);
    const [openSubStatuses, setOpenSubStatuses] = useState(false);

    // Handlers for menu state
    const handleCloseOrderTypes = () => setOpenOrderTypes(false);
    const handleCloseOrderStatuses = () => setOpenOrderStatuses(false);
    const handleCloseSubStatuses = () => setOpenSubStatuses(false);

    // Handlers for selected values
    const handleOrderTypeChange = (event) => {
        const { value } = event.target;
        setOrderTypes(typeof value === 'string' ? value.split(',') : value);
    };

    const handleOrderStatusChange = (event) => {
        const { value } = event.target;
        setOrderStatuses(typeof value === 'string' ? value.split(',') : value);
    };

    const handleSubStatusChange = (event) => {
        const { value } = event.target;
        setSubStatuses(typeof value === 'string' ? value.split(',') : value);
    };

    const handleSelectAllOrderTypes = () => {
        setOrderTypes(orderTypesOptions);
    };

    const handleSelectAllOrderStatuses = () => {
        setOrderStatuses(orderStatusOptions);
    };

    const handleSelectAllSubStatuses = () => {
        setSubStatuses(subStatusOptions);
    };

    const handleRemoveOrderType = (value) => {
        setOrderTypes((prev) => prev.filter((item) => item !== value));
    };


    return (

        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="md"
        >
            <DialogTitle>Edit Scheduled Report</DialogTitle>
            <DialogContent dividers>

                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <Box sx={{ p: 4, display: "flex", gap: 4 }}>
                        <Box
                            sx={{
                                position: "fixed",
                                top: 90,
                                left: 70,
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                zIndex: 10,
                            }}
                        >
                            <ArrowBackIcon sx={{ cursor: "pointer" }} />
                            <Typography variant="h6" fontWeight="600"
                                onClick={() => navigate(-1)}
                            >
                                Schedule Report
                            </Typography>
                        </Box>

                        {/* Left Section */}
                        <Box sx={{ flex: 1 }}>
                            {/* Report Details */}
                            <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }} variant="outlined">
                                <Typography fontWeight="600" mb={2}>
                                    Report Details
                                </Typography>

                                {/* Report Type */}
                                <TextField
                                    select
                                    fullWidth
                                    label="Please select a report type"
                                    size="small"
                                    defaultValue="Order Report"
                                    sx={{ mb: 2 }}
                                    disabled
                                >
                                    <MenuItem value="Order Report">Order Report</MenuItem>
                                </TextField>

                                {/* Report Name */}
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Report Name"
                                    placeholder="Enter Report Name"
                                    sx={{ mb: 2 }}
                                    disabled
                                />

                                {/* Email IDs */}
                                {/* Email IDs */}
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Recipients Email IDs"
                                    placeholder="Enter Email"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                    onKeyDown={handleAddEmail}
                                    error={newEmail && !newEmail.includes("@")}
                                    helperText={
                                        newEmail && !newEmail.includes("@")
                                            ? "Please enter a valid email ID."
                                            : ""
                                    }
                                />

                                <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                                    {emails.map((email, i) => (
                                        <Chip
                                            key={i}
                                            label={email}
                                            onDelete={() => {
                                                // remove that email
                                                setEmails(emails.filter((_, index) => index !== i));
                                            }}
                                            color={email.includes("@") ? "default" : "error"} // highlight invalid emails in red
                                        />
                                    ))}
                                </Box>

                            </Paper>

                            {/* Report Content */}
                            <Paper sx={{ p: 3, borderRadius: 2 }} variant="outlined">
                                <Typography fontWeight="600" mb={2}>
                                    Report Content
                                </Typography>

                                {/* Order Type */}
                                {/* <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <InputLabel>Select Order Type</InputLabel>
                                    <Select
                                        multiple
                                        value={orderTypes}
                                        onChange={handleOrderTypeChange}
                                        open={openOrderTypes}
                                        onClose={handleCloseOrderTypes}
                                        onOpen={() => setOpenOrderTypes(true)}
                                        input={<OutlinedInput label="Select Order Type" />}
                                        renderValue={(selected) => selected.join(', ')}
                                    >
                                        {orderTypesOptions.map((sub) => (
                                            <MenuItem key={sub} value={sub}>
                                                <Checkbox checked={orderTypes.indexOf(sub) > -1} />
                                                {sub}
                                            </MenuItem>
                                        ))}
                                        <Box sx={{ display: "flex", justifyContent: "space-between", p: 1, borderTop: '1px solid #ccc' }}>
                                            <Button onClick={handleSelectAllOrderTypes}>Select All</Button>
                                            <Button onClick={handleCloseOrderTypes} sx={{ bgcolor: "black", color: "white" }}>Done</Button>
                                        </Box>
                                    </Select>
                                </FormControl> */}

                                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <InputLabel>Select Order Type</InputLabel>
                                    <Select
                                        multiple
                                        value={orderTypes}
                                        onChange={handleOrderTypeChange}
                                        open={openOrderTypes}
                                        onClose={handleCloseOrderTypes}
                                        onOpen={() => setOpenOrderTypes(true)}
                                        input={<OutlinedInput label="Select Order Type" />}
                                        renderValue={(selected) => (
                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                {selected.map((value) => (
                                                    <Chip
                                                        key={value}
                                                        label={value}
                                                        onDelete={() => handleRemoveOrderType(value)}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                    >
                                        {orderTypesOptions.map((sub) => (
                                            <MenuItem key={sub} value={sub}>
                                                <Checkbox checked={orderTypes.indexOf(sub) > -1} />
                                                {sub}
                                            </MenuItem>
                                        ))}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                p: 1,
                                                borderTop: "1px solid #ccc",
                                            }}
                                        >
                                            <Button onClick={handleSelectAllOrderTypes}>Select All</Button>
                                            <Button
                                                onClick={handleCloseOrderTypes}
                                                sx={{ bgcolor: "black", color: "white" }}
                                            >
                                                Done
                                            </Button>
                                        </Box>
                                    </Select>
                                </FormControl>


                                {/* Order Status */}
                                <Typography fontWeight="600" mb={2}>
                                    Order Status
                                </Typography>
                                {/* <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <InputLabel>Select Order Status</InputLabel>
                                    <Select
                                        multiple
                                        value={orderStatuses}
                                        onChange={handleOrderStatusChange}
                                        open={openOrderStatuses}
                                        onClose={handleCloseOrderStatuses}
                                        onOpen={() => setOpenOrderStatuses(true)}
                                        input={<OutlinedInput label="Select Order Status" />}
                                        renderValue={(selected) => selected.join(', ')}
                                    >
                                        {orderStatusOptions.map((sub) => (
                                            <MenuItem key={sub} value={sub}>
                                                <Checkbox checked={orderStatuses.indexOf(sub) > -1} />
                                                {sub}
                                            </MenuItem>
                                        ))}
                                        <Box sx={{ display: "flex", justifyContent: "space-between", p: 1, borderTop: '1px solid #ccc' }}>
                                            <Button onClick={handleSelectAllOrderStatuses}>Select All</Button>
                                            <Button onClick={handleCloseOrderStatuses} sx={{ bgcolor: "black", color: "white" }}>Done</Button>
                                        </Box>
                                    </Select>
                                </FormControl> */}

                                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <InputLabel>Select Order Status</InputLabel>
                                    <Select
                                        multiple
                                        value={orderStatuses}
                                        onChange={handleOrderStatusChange}
                                        open={openOrderStatuses}
                                        onClose={handleCloseOrderStatuses}
                                        onOpen={() => setOpenOrderStatuses(true)}
                                        input={<OutlinedInput label="Select Order Status" />}
                                        renderValue={(selected) => {
                                            const visible = selected.slice(0, 5);
                                            const hiddenCount = selected.length - visible.length;

                                            return (
                                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                    {visible.map((value) => (
                                                        <Chip
                                                            key={value}
                                                            label={value}
                                                            onDelete={() => handleDelete(value)}
                                                            size="small"
                                                        />
                                                    ))}
                                                    {hiddenCount > 0 && <Chip label={`+${hiddenCount}`} size="small" />}
                                                </Box>
                                            );
                                        }}
                                    >
                                        {orderStatusOptions.map((sub) => (
                                            <MenuItem key={sub} value={sub}>
                                                <Checkbox checked={orderStatuses.indexOf(sub) > -1} />
                                                {sub}
                                            </MenuItem>
                                        ))}

                                        {/* Footer buttons */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                p: 1,
                                                borderTop: "1px solid #ccc",
                                            }}
                                        >
                                            <Button onClick={handleSelectAllOrderStatuses}>Select All</Button>
                                            <Button
                                                onClick={handleCloseOrderStatuses}
                                                sx={{ bgcolor: "black", color: "white" }}
                                            >
                                                Done
                                            </Button>
                                        </Box>
                                    </Select>
                                </FormControl>


                                {/* Sub Status */}
                                <Typography fontWeight="600" mb={2}>
                                    Sub Status
                                </Typography>
                                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <InputLabel id="sub-status-label">Select Order Sub-status</InputLabel>
                                    <Select
                                        labelId="sub-status-label"
                                        multiple
                                        value={subStatuses}
                                        onChange={handleSubStatusChange}
                                        open={openSubStatuses}
                                        onClose={handleCloseSubStatuses}
                                        onOpen={() => setOpenSubStatuses(true)}
                                        input={<OutlinedInput label="Select Order Sub-status" />}
                                        renderValue={(selected) => (
                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                {selected.map((value) => (
                                                    <Chip
                                                        key={value}
                                                        label={value}
                                                        onDelete={() => handleRemoveSubStatus(value)}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                    >
                                        {subStatusOptions.map((sub) => (
                                            <MenuItem key={sub} value={sub}>
                                                <Checkbox checked={subStatuses.indexOf(sub) > -1} />
                                                {sub}
                                            </MenuItem>
                                        ))}

                                        {/* Footer Buttons */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                p: 1,
                                                borderTop: "1px solid #ccc",
                                            }}
                                        >
                                            <Button onClick={handleSelectAllSubStatuses}>Select All</Button>
                                            <Button
                                                onClick={handleCloseSubStatuses}
                                                sx={{ bgcolor: "black", color: "white" }}
                                            >
                                                Done
                                            </Button>
                                        </Box>
                                    </Select>
                                </FormControl>

                            </Paper>
                        </Box>

                        {/* Right Section */}
                        <Box sx={{ width: 350 }}>
                            <Paper sx={{ p: 3, borderRadius: 2 }} variant="outlined">
                                <Typography fontWeight="600" mb={2}>
                                    Frequency Details
                                </Typography>

                                {/* Frequency Buttons */}
                                <Box display="flex" gap={1} mb={2}>
                                    {["Every Month", "Every Week", "Every Day"].map((freq) => (
                                        <Button
                                            key={freq}
                                            variant={frequency === freq ? "contained" : "outlined"}
                                            onClick={() => setFrequency(freq)}
                                        >
                                            {freq}
                                        </Button>
                                    ))}
                                </Box>

                                {/* Conditional Rendering */}
                                {frequency === "Every Month" && (
                                    <>
                                        <TextField
                                            fullWidth
                                            label="Select Dates"
                                            size="small"
                                            onClick={handleOpenDatePicker}
                                            sx={{ mb: 2 }}
                                            InputProps={{
                                                readOnly: true,
                                            }}
                                            value={dateValue ? dayjs(dateValue).format('MMM D, YYYY') : ''}
                                        />
                                        <Dialog open={openDatePicker} onClose={handleCloseDatePicker}>
                                            <DialogContent>
                                                <DatePicker
                                                    value={dateValue}
                                                    onChange={(newValue) => {
                                                        setDateValue(newValue);
                                                        handleCloseDatePicker();
                                                    }}
                                                />
                                            </DialogContent>
                                        </Dialog>
                                    </>
                                )}

                                {frequency === "Every Week" && (
                                    <Box
                                        display="flex"
                                        flexWrap="wrap"
                                        gap={1}
                                        mb={2}
                                    >
                                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, idx) => (
                                            <Button
                                                key={day}
                                                variant={selectedDays.includes(idx) ? "contained" : "outlined"}
                                                onClick={() => handleDayToggle(idx)}
                                            >
                                                {day}
                                            </Button>
                                        ))}
                                    </Box>
                                )}

                                {/* Select Time */}
                                <TextField
                                    fullWidth
                                    label="Select Time"
                                    size="small"
                                    value={timeValue.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    onClick={handleOpenTimePicker}
                                    sx={{ mb: 2 }}
                                    InputProps={{
                                        readOnly: true,
                                    }}
                                />
                                <Dialog open={openTimePicker} onClose={handleCloseTimePicker}>
                                    <DialogContent>
                                        <StaticTimePicker
                                            displayStaticWrapperAs="desktop"
                                            value={timeValue}
                                            onChange={(newValue) => {
                                                setTimeValue(newValue);
                                            }}
                                            onAccept={handleCloseTimePicker}
                                        />
                                    </DialogContent>
                                </Dialog>


                                {/* Get Data For */}
                                <Box display="flex" gap={1} mb={2}>
                                    <TextField
                                        select
                                        size="small"
                                        defaultValue={1}
                                        sx={{ width: "40%" }}
                                    >
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <MenuItem key={num} value={num}>
                                                {num}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                    <TextField
                                        select
                                        size="small"
                                        defaultValue="Days"
                                        sx={{ width: "60%" }}
                                    >
                                        <MenuItem value="Days">Days</MenuItem>
                                        <MenuItem value="Weeks">Weeks</MenuItem>
                                        <MenuItem value="Month">Month</MenuItem>
                                    </TextField>
                                </Box>

                                {/* Info Note */}
                                <Typography
                                    variant="body2"
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 1,
                                        background: "#F5F7FF",
                                        color: "#4353FF",
                                        mb: 2,
                                    }}
                                >
                                    It can take up to 24 hrs in sending your first report
                                </Typography>

                                {/* Info Footer */}
                                <Typography variant="body2" color="text.secondary">
                                    We’ll send reports every <b>{frequency}</b> on <b>{getSummaryText()}</b>{" "}
                                    with the last <b>1 day data</b> with the selected report content.
                                </Typography>
                            </Paper>
                        </Box>
                    </Box>
                </LocalizationProvider>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} variant="outlined">Cancel</Button>
                <Button variant="contained" onClick={handleClose}>Save</Button>
            </DialogActions>
        </Dialog>
    );
}