import React, { useState, useEffect } from "react";
import {
    Box, Typography, Button, Chip, TextField,
    Divider, Paper, IconButton, Link, Checkbox, FormControlLabel,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function RaiseTicket({ onClose }) {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [awbNumbers, setAwbNumbers] = useState("");
    const [showCCInput, setShowCCInput] = useState(false);
    const [ccEmails, setCcEmails] = useState([]);
    const [ccInputValue, setCcInputValue] = useState("");

    const categories = [
        "Protect VAS",
        "Channel integration",
        "Behaviour complaint against staff",
        "Tech Support",
        "Account",
    ];

    const subCategories = [
        "Reattempt or Delay in delivery / consignee pickup",
        "Delay in delivery to seller/merchant (DTO/RTO)",
    ];

    const handleReset = () => {
        setSelectedCategory(null);
        setSelectedSubCategory(null);
        setAwbNumbers("");
        setCcEmails([]);
        setCcInputValue("");
    };

    const handleAddCC = (e) => {
        if (e.key === "Enter" && ccInputValue.trim() !== "") {
            e.preventDefault();
            if (!ccEmails.includes(ccInputValue.trim())) {
                setCcEmails([...ccEmails, ccInputValue.trim()]);
            }
            setCcInputValue("");
        }
    };

    const handleDeleteCC = (email) => {
        setCcEmails(ccEmails.filter((cc) => cc !== email));
    };

    // Utility function to format date
    const formatDateTime = (date) => {
        return new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }).format(date);
    };

    const [currentTime, setCurrentTime] = useState(formatDateTime(new Date()));

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(formatDateTime(new Date()));
        }, currentTime); // update every 1 min
        return () => clearInterval(timer);
    }, []);

    return (
        <Paper
            sx={{
                maxWidth: 500,
                borderRadius: "12px",
                boxShadow: 3,
                height: "80vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Fixed Header */}
            <Box
                sx={{
                    flexShrink: 0,
                    backgroundColor: "#fff",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2,
                    borderBottom: "1px solid #eee",
                }}
            >
                <Typography variant="h6" fontWeight="600">
                    Raise a ticket
                </Typography>
                <IconButton size="small" onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </Box>

            {/* Scrollable Content */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    p: 2,
                }}
            >
                {/* Categories */}
                <Box mb={2}>
                    {categories.map((cat, i) => (
                        <Chip
                            key={i}
                            label={cat}
                            clickable
                            onClick={() => setSelectedCategory(cat)}
                            sx={{
                                mr: 1,
                                mb: 1,
                                background:
                                    selectedCategory === cat ? "#111" : "rgba(0,0,0,0.05)",
                                color: selectedCategory === cat ? "#fff" : "#000",
                                fontWeight: 500,
                            }}
                        />
                    ))}
                    <Typography variant="caption" display="block" color="text.secondary" mt={1}>
                        {currentTime}
                    </Typography>
                </Box>

                {/* Subcategory */}
                {selectedCategory && (
                    <Box mb={2}>
                        <Typography variant="subtitle2" fontWeight="600" mb={1}>
                            Select a subcategory
                        </Typography>
                        {subCategories.map((sub, i) => (
                            <Chip
                                key={i}
                                label={sub}
                                clickable
                                onClick={() => setSelectedSubCategory(sub)}
                                sx={{
                                    mr: 1,
                                    mb: 1,
                                    background:
                                        selectedSubCategory === sub
                                            ? "#111"
                                            : "rgba(0,0,0,0.05)",
                                    color: selectedSubCategory === sub ? "#fff" : "#000",
                                    fontWeight: 500,
                                }}
                            />
                        ))}
                        <Typography variant="caption" display="block" color="text.secondary" mt={1}>
                            {currentTime}
                        </Typography>
                    </Box>
                )}

                {/* AWB input */}
                {selectedSubCategory && (
                    <Box mb={2}>
                        <Typography variant="subtitle2" fontWeight="600" mb={1}>
                            Enter the relevant AWB number(s). You can also upload the AWB list
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="Enter AWBs separated by commas"
                            value={awbNumbers}
                            onChange={(e) => setAwbNumbers(e.target.value)}
                            size="small"
                            sx={{ mb: 1 }}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            <Button
                                variant="outlined"
                                size="small"
                                component="label"
                                sx={{
                                    borderRadius: "8px",
                                    textTransform: "none",
                                }}
                            >
                                Upload AWB List
                                <input type="file" hidden />
                            </Button>
                            <Typography variant="caption" color="text.secondary">
                                To upload a CSV file,{" "}
                                <Link href="#" underline="hover">
                                    follow this format
                                </Link>
                                <br />
                                Max AWBs allowed: 500 (for CSV)
                                <br />
                                Max file size: 2MB
                            </Typography>
                            <Button
                                variant="contained"
                                sx={{
                                    background: "#111",
                                    borderRadius: "8px",
                                    textTransform: "none",
                                }}
                            >
                                Proceed
                            </Button>
                        </Box>
                        <Typography variant="caption" display="block" color="text.secondary" mt={1}>
                            {currentTime}
                        </Typography>
                    </Box>
                )}

                <Divider sx={{ my: 2 }} />

                {/* CC Emails input */}
                {showCCInput && (
                    <Box mb={2}>
                        <Typography variant="body2" fontWeight="500" mb={1}>
                            Please add a list of emails you want to share as CC
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                gap: 1,
                                px: 1,
                                py: 0.5,
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                minHeight: 40,
                                "&:focus-within": {
                                    borderColor: "#1976d2",
                                },
                            }}
                        >
                            {ccEmails.map((email, i) => (
                                <Chip
                                    key={i}
                                    label={email}
                                    onDelete={() => handleDeleteCC(email)}
                                    sx={{
                                        height: 28,
                                        "& .MuiChip-label": { fontSize: "0.85rem" },
                                    }}
                                />
                            ))}

                            <input
                                type="text"
                                placeholder="Enter emails for CC (Separated by commas)"
                                value={ccInputValue}
                                onChange={(e) => setCcInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if ((e.key === "Enter" || e.key === ",") && ccInputValue.trim() !== "") {
                                        e.preventDefault();
                                        const newEmail = ccInputValue.trim().replace(/,$/, "");
                                        if (!ccEmails.includes(newEmail)) {
                                            setCcEmails([...ccEmails, newEmail]);
                                        }
                                        setCcInputValue("");
                                    }
                                }}
                                style={{
                                    flex: 1,
                                    minWidth: 150,
                                    border: "none",
                                    outline: "none",
                                    fontSize: "0.9rem",
                                    padding: "6px 4px",
                                }}
                            />
                        </Box>
                    </Box>
                )}

            </Box>

            {/* Fixed Footer */}
            <Box
                sx={{
                    flexShrink: 0,
                    backgroundColor: "#fff",
                    borderTop: "1px solid #eee",
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <FormControlLabel
                    control={<Checkbox defaultChecked />}
                    label={<Typography variant="body2">Email notifications</Typography>}
                />
                <Box>
                    <Button
                        variant="text"
                        sx={{ textTransform: "none", mr: 2, color: "#1976d2" }}
                        onClick={() => setShowCCInput(true)}
                    >
                        Add more CC emails
                    </Button>
                    <Button
                        variant="text"
                        sx={{ textTransform: "none", color: "#1976d2" }}
                        onClick={handleReset}
                    >
                        Reset Categories
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
}
