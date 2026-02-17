import React, { useState, useMemo } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    Grid,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    Paper,
    TextField,
    Typography,
    Checkbox,
} from "@mui/material";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import {
    addDays,
    addMonths,
    endOfMonth,
    endOfWeek,
    format,
    getMonth,
    isSameDay,
    isWithinInterval,
    startOfMonth,
    startOfWeek,
    subDays,
    subMonths,
} from "date-fns";

export default function MoreFiltersDialog({ open, onClose }) {
    const today = new Date();
    const [value, setValue] = useState([null, null]);
    const [activePreset, setActivePreset] = useState("Today");
    const [displayDate, setDisplayDate] = useState(today);
    const [selectedFilter, setSelectedFilter] = useState("Manifested Date");

    const presets = [
        "Today",
        "Yesterday",
        "This Week",
        "Last Week",
        "This Month",
        "Last Month",
        "Last 90 Days",
        "Custom",
    ];

    const filters = [
        "Manifested Date",
        "Pickup Location",
        "Transport Mode",
        "Payment Mode",
        "Risk Of Return",
        "Address Score",
    ];

    const pickupLocations = [
        "Amol hanmant patil",
        "asirvad courier",
        "Swamini life",
        "Gaurav1",
        "JBLPUR",
        "AB COMPANY",
        "evai",
        "Rama-Rama The Perfect Wear 01",
        "safeline homeopathy multispeciality clinic",
        "Ap Ainapur",
    ];

    const transportMode = ["Express", "Surface"]
    const paymentMode = ["Cash On Delivery", "Pickup", "Prepaid", "Replacement"]
    const riskOfReturn = ["Low", "Medium", "High"]
    const addressScore = ["Bad Address"]

    const getDaysInMonth = (date) => {
        const start = startOfWeek(startOfMonth(date));
        const days = [];
        for (let i = 0; i < 42; i++) {
            days.push(addDays(start, i));
        }
        return days;
    };

    const setPresetRange = (preset) => {
        setActivePreset(preset);
        let startDate = null;
        let endDate = null;

        switch (preset) {
            case "Today":
                startDate = today;
                endDate = today;
                break;
            case "Yesterday":
                startDate = subDays(today, 1);
                endDate = subDays(today, 1);
                break;
            case "This Week":
                startDate = startOfWeek(today);
                endDate = endOfWeek(today);
                break;
            case "Last Week":
                startDate = startOfWeek(subDays(today, 7));
                endDate = endOfWeek(subDays(today, 7));
                break;
            case "This Month":
                startDate = startOfMonth(today);
                endDate = endOfMonth(today);
                break;
            case "Last Month":
                startDate = startOfMonth(subMonths(today, 1));
                endDate = endOfMonth(subMonths(today, 1));
                break;
            case "Last 90 Days":
                startDate = subDays(today, 90);
                endDate = today;
                break;
            case "Custom":
                startDate = null;
                endDate = null;
                break;
            default:
                break;
        }
        setValue([startDate, endDate]);
    };

    const handleDayClick = (day) => {
        setActivePreset("Custom");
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

    const daysInMonth = useMemo(() => getDaysInMonth(displayDate), [displayDate]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: "900px",
                    maxHeight: "600px",
                    height: "600px",
                    overflowX: "hidden",
                },
            }}
        >
            <DialogContent dividers sx={{ p: 0, "&:first-of-type": { pt: 0 } }}>
                <Paper
                    elevation={0}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                        borderRadius: 2,
                        height: "100%",
                    }}
                >
                    <Grid container sx={{ flexGrow: 1, height: "100%" }}>
                        {/* Sidebar */}
                        <Grid item xs={3} sx={{ borderRight: "1px solid #e0e0e0" }}>
                            <List component="nav" sx={{ py: 2 }}>
                                {filters.map((filter) => (
                                    <ListItemButton
                                        key={filter}
                                        onClick={() => setSelectedFilter(filter)}
                                        selected={selectedFilter === filter}
                                        sx={{

                                            "&.Mui-selected": {
                                                backgroundColor: "rgba(26, 115, 232, 0.1)",
                                                color: "#1a73e8",
                                                borderLeft: "4px solid #1a73e8",
                                                pl: 2,
                                                "&:hover": {
                                                    backgroundColor: "rgba(26, 115, 232, 0.15)",
                                                },
                                            },
                                            paddingY: "12px",
                                        }}
                                    >
                                        <ListItemText primary={filter} />
                                    </ListItemButton>
                                ))}
                            </List>
                        </Grid>

                        {/* Right Panel */}
                        <Grid item xs={9} sx={{ p: 2 }}>
                            {/* Manifested Date → Calendar */}
                            {selectedFilter === "Manifested Date" && (
                                <Box sx={{ display: "flex", gap: 3 }}>
                                    {/* Presets - Vertical */}
                                    <List component="nav" sx={{ minWidth: "max-content" }}>
                                        {presets.map((preset) => (
                                            <ListItemButton
                                                key={preset}
                                                onClick={() => setPresetRange(preset)}
                                                selected={activePreset === preset}
                                                sx={{
                                                    width: "fit-content",     // shrink to text
                                                    minWidth: "auto",
                                                    borderRadius: "999px",    // pill shape
                                                    mb: 1,
                                                    px: 2,
                                                    py: 0.5,
                                                    "&.Mui-selected": {
                                                        backgroundColor: "#1a73e8",
                                                        color: "#fff",
                                                        fontWeight: 500,
                                                    },
                                                    "&:hover": {
                                                        backgroundColor: "rgba(26, 115, 232, 0.15)",
                                                    },
                                                }}
                                            >
                                                <ListItemText
                                                    primaryTypographyProps={{ variant: "body2" }}
                                                    primary={preset}
                                                />
                                            </ListItemButton>
                                        ))}
                                    </List>

                                    {/* Calendar Section */}
                                    <Box
                                        sx={{
                                            flexGrow: 1,
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 2,
                                            p: 2,
                                            bgcolor: "background.paper",
                                        }}
                                    >
                                        {/* Calendar Header */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <IconButton onClick={() => setDisplayDate(subMonths(displayDate, 1))}>
                                                <ChevronLeftIcon />
                                            </IconButton>
                                            <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "center" }}>
                                                {format(displayDate, "LLLL yyyy")}
                                            </Typography>
                                            <IconButton onClick={() => setDisplayDate(addMonths(displayDate, 1))}>
                                                <ChevronRightIcon />
                                            </IconButton>
                                        </Box>

                                        {/* Week headers */}
                                        <Grid container spacing={0} sx={{ textAlign: "center" }}>
                                            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                                                <Grid item xs key={day}>
                                                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                                        {day}
                                                    </Typography>
                                                </Grid>
                                            ))}
                                        </Grid>

                                        {/* Calendar Days */}
                                        <Grid container spacing={0} sx={{ mt: 1 }}>
                                            {daysInMonth.map((day) => {
                                                const isSelected =
                                                    value[0] &&
                                                    value[1] &&
                                                    isWithinInterval(day, { start: value[0], end: value[1] });
                                                const isStart = value[0] && isSameDay(day, value[0]);
                                                const isEnd = value[1] && isSameDay(day, value[1]);
                                                const isCurrentMonth = getMonth(day) === getMonth(displayDate);

                                                return (
                                                    <Grid
                                                        item
                                                        xs
                                                        key={day.toISOString()}
                                                        sx={{
                                                            display: "flex",
                                                            justifyContent: "center",
                                                            alignItems: "center",
                                                        }}
                                                    >
                                                        <Button
                                                            variant="text"
                                                            onClick={() => handleDayClick(day)}
                                                            sx={{
                                                                minWidth: 36,
                                                                height: 36,
                                                                borderRadius: "999px",
                                                                backgroundColor:
                                                                    isStart || isEnd
                                                                        ? "#1a73e8"
                                                                        : isSelected
                                                                            ? "rgba(26, 115, 232, 0.1)"
                                                                            : "transparent",
                                                                color:
                                                                    isStart || isEnd
                                                                        ? "white"
                                                                        : isCurrentMonth
                                                                            ? "inherit"
                                                                            : "text.disabled",
                                                                "&:hover": {
                                                                    backgroundColor:
                                                                        isStart || isEnd
                                                                            ? "#1565c0"
                                                                            : "rgba(26, 115, 232, 0.1)",
                                                                },
                                                            }}
                                                        >
                                                            {format(day, "d")}
                                                        </Button>
                                                    </Grid>
                                                );
                                            })}
                                        </Grid>
                                    </Box>
                                </Box>
                            )}


                            {/* Pickup Location → Checkbox list */}
                            {selectedFilter === "Pickup Location" && (
                                <Box>
                                    <TextField
                                        fullWidth
                                        placeholder="Search Pickup Location"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />

                                    {/* Scrollable list */}
                                    <Box
                                        sx={{
                                            maxHeight: 300, // 👈 adjust height as needed
                                            overflowY: "auto",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 1,
                                        }}
                                    >
                                        <List disablePadding>
                                            {pickupLocations.map((loc) => (
                                                <ListItemButton key={loc} dense>
                                                    <Checkbox size="small" />
                                                    <ListItemText primary={loc} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Box>
                                </Box>
                            )}

                            {/*Transport Mode → Checkbox list */}
                            {selectedFilter === "Transport Mode" && (
                                <Box>
                                    <TextField
                                        fullWidth
                                        placeholder="Search Pickup Location"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />

                                    {/* Scrollable list */}
                                    <Box
                                        sx={{
                                            maxHeight: 300, // 👈 adjust height as needed
                                            overflowY: "auto",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 1,
                                        }}
                                    >
                                        <List disablePadding>
                                            {transportMode.map((loc) => (
                                                <ListItemButton key={loc} dense>
                                                    <Checkbox size="small" />
                                                    <ListItemText primary={loc} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Box>
                                </Box>
                            )}


                            {/*Payment Mode → Checkbox list */}
                            {selectedFilter === "Payment Mode" && (
                                <Box>
                                    <TextField
                                        fullWidth
                                        placeholder="Search Pickup Location"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />

                                    {/* Scrollable list */}
                                    <Box
                                        sx={{
                                            maxHeight: 300, // 👈 adjust height as needed
                                            overflowY: "auto",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 1,
                                        }}
                                    >
                                        <List disablePadding>
                                            {paymentMode.map((loc) => (
                                                <ListItemButton key={loc} dense>
                                                    <Checkbox size="small" />
                                                    <ListItemText primary={loc} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Box>
                                </Box>
                            )}

                            {/*Risk Of Return → Checkbox list */}
                            {selectedFilter === "Risk Of Return" && (
                                <Box>
                                    <TextField
                                        fullWidth
                                        placeholder="Search Pickup Location"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />

                                    {/* Scrollable list */}
                                    <Box
                                        sx={{
                                            maxHeight: 300, // 👈 adjust height as needed
                                            overflowY: "auto",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 1,
                                        }}
                                    >
                                        <List disablePadding>
                                            {riskOfReturn.map((loc) => (
                                                <ListItemButton key={loc} dense>
                                                    <Checkbox size="small" />
                                                    <ListItemText primary={loc} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Box>
                                </Box>
                            )}

                               {/*Address Score → Checkbox list */}
                               {selectedFilter === "Address Score" && (
                                <Box>
                                    <TextField
                                        fullWidth
                                        placeholder="Search Pickup Location"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />

                                    {/* Scrollable list */}
                                    <Box
                                        sx={{
                                            maxHeight: 300, // 👈 adjust height as needed
                                            overflowY: "auto",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 1,
                                        }}
                                    >
                                        <List disablePadding>
                                            {addressScore.map((loc) => (
                                                <ListItemButton key={loc} dense>
                                                    <Checkbox size="small" />
                                                    <ListItemText primary={loc} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Box>
                                </Box>
                            )}

                        </Grid>
                    </Grid>

                    {/* Actions */}
                    <DialogActions
                        sx={{
                            p: 2,
                            borderTop: "1px solid #e0e0e0",
                            justifyContent: "end",
                        }}
                    >
                        <Button onClick={onClose} sx={{ textTransform: "none", mr: 1 }}>
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                textTransform: "none",
                                backgroundColor: "#1a73e8",
                                "&:hover": { backgroundColor: "#1565c0" },
                            }}
                        >
                            Apply
                        </Button>
                    </DialogActions>
                </Paper>
            </DialogContent>
        </Dialog>
    );
}
