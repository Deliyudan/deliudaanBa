import React, { useMemo, useState } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    Typography,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import {
    addDays,
    subDays,
    format,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    isSameDay,
    isWithinInterval,
    addMonths,
    subMonths,
    getMonth,
    startOfDay,
    endOfDay,
} from "date-fns";

function getDaysGrid(date) {
    const anchor = startOfWeek(startOfMonth(date));
    const days = [];
    for (let i = 0; i < 42; i++) days.push(addDays(anchor, i));
    return days;
}

export default function CalendarDate({ open, onClose, value, onChange, title = "Select Date Range" }) {
    const today = new Date();

    const [range, setRange] = useState(value ?? [null, null]);
    const [activePreset, setActivePreset] = useState("");
    const [displayDate, setDisplayDate] = useState(today);

    const [start, end] = value ?? range;
    const daysInGrid = useMemo(() => getDaysGrid(displayDate), [displayDate]);

    const formattedRange = useMemo(() => {
        if (start && end) return `${format(start, "d LLL yyyy")} to ${format(end, "d LLL yyyy")}`;
        return "";
    }, [start, end]);

    const presets = ["Today", "Yesterday", "This Week", "Last Week", "This Month", "Last Month", "Custom"];

    const setPresetRange = (preset) => {
        setActivePreset(preset);
        let s = null;
        let e = null;

        switch (preset) {
            case "Today":
                s = startOfDay(today);
                e = endOfDay(today);
                break;
            case "Yesterday": {
                const y = subDays(today, 1);
                s = startOfDay(y);
                e = endOfDay(y);
                break;
            }
            case "This Week":
                s = startOfWeek(today);
                e = endOfWeek(today);
                break;
            case "Last Week": {
                const w = subDays(today, 7);
                s = startOfWeek(w);
                e = endOfWeek(w);
                break;
            }
            case "This Month":
                s = startOfMonth(today);
                e = endOfMonth(today);
                break;
            case "Last Month": {
                const lm = subMonths(today, 1);
                s = startOfMonth(lm);
                e = endOfMonth(lm);
                break;
            }
            case "Custom":
            default:
                s = null;
                e = null;
                break;
        }

        if (onChange) onChange([s, e]);
        else setRange([s, e]);
    };

    const handleDayClick = (day) => {
        setActivePreset("Custom");
        const [s, e] = value ?? range;

        if (!s || (s && e)) {
            if (onChange) onChange([startOfDay(day), null]);
            else setRange([startOfDay(day), null]);
        } else {
            const newS = day < s ? startOfDay(day) : startOfDay(s);
            const newE = day < s ? endOfDay(s) : endOfDay(day);
            if (onChange) onChange([newS, newE]);
            else setRange([newS, newE]);
        }
    };

    const handleClear = () => {
        if (onChange) onChange([null, null]);
        else setRange([null, null]);
        setActivePreset("");
        setDisplayDate(today);
    };

    const handleDone = () => onClose?.();

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="subtitle1" fontWeight={700}>
                    {title}
                </Typography>
                <IconButton onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ display: "flex", gap: 2 }}>
                {/* Presets */}
                <Box sx={{ width: 220, borderRight: "1px solid #eee", pr: 1 }}>
                    <List dense>
                        {presets.map((p) => (
                            <ListItemButton
                                key={p}
                                selected={activePreset === p}
                                onClick={() => setPresetRange(p)}
                                sx={{
                                    "&.Mui-selected": {
                                        backgroundColor: "rgba(26,115,232,0.1)",
                                        color: "#1a73e8",
                                        borderLeft: "4px solid #1a73e8",
                                        pl: 2,
                                        "&:hover": { backgroundColor: "rgba(26,115,232,0.15)" },
                                    },
                                    py: 1.25,
                                }}
                            >
                                <ListItemText primary={p} />
                            </ListItemButton>
                        ))}
                    </List>
                </Box>

                {/* Calendar */}
                <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                        <IconButton onClick={() => setDisplayDate(subMonths(displayDate, 1))}>
                            <ChevronLeftIcon />
                        </IconButton>
                        <Typography variant="subtitle2" fontWeight={700}>
                            {format(displayDate, "LLLL yyyy")}
                        </Typography>
                        <IconButton onClick={() => setDisplayDate(addMonths(displayDate, 1))}>
                            <ChevronRightIcon />
                        </IconButton>
                    </Box>

                    {/* Week headers */}
                    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, mb: 0.5, px: 0.25 }}>
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                            <Typography key={d} variant="caption" align="center" sx={{ fontWeight: 700 }}>
                                {d}
                            </Typography>
                        ))}
                    </Box>

                    {/* Days grid */}
                    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, px: 0.25 }}>
                        {daysInGrid.map((day) => {
                            const inMonth = getMonth(day) === getMonth(displayDate);
                            const inRange = start && end && isWithinInterval(day, { start, end });
                            const isStart = start && isSameDay(day, start);
                            const isEnd = end && isSameDay(day, end);
                            return (
                                <Button
                                    key={day.toISOString()}
                                    onClick={() => handleDayClick(day)}
                                    sx={{
                                        minWidth: 36,
                                        height: 36,
                                        borderRadius: "999px",
                                        backgroundColor: isStart || isEnd ? "#1a73e8" : inRange ? "rgba(26,115,232,0.12)" : "transparent",
                                        color: isStart || isEnd ? "white" : inMonth ? "inherit" : "text.disabled",
                                        "&:hover": { backgroundColor: isStart || isEnd ? "#1565c0" : "rgba(26,115,232,0.18)" },
                                    }}
                                >
                                    {format(day, "d")}
                                </Button>
                            );
                        })}
                    </Box>

                    {/* Summary */}
                    <Typography variant="caption" sx={{ mt: 1.5, display: "block", color: "text.secondary" }}>
                        {formattedRange || "Select a range or use a preset"}
                    </Typography>
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 2, py: 1.25 }}>
                <Button onClick={handleClear} color="inherit">
                    Clear
                </Button>
                <Button variant="contained" onClick={handleDone}>
                    Done
                </Button>
            </DialogActions>
        </Dialog>
    );
}
