import React, { useState } from "react";
import {
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    Divider,
    Stack,
    Chip,
    IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function CommunicationByDelhiveryB2B() {
    const [selected, setSelected] = useState(["NDR Verification", "Out for Delivery with OTP", "Non-Picked up Report (NPR)", "Reverse Shipment Out for Pickup"]);

    const alerts = [
        {
            title: "NDR Verification",
            desc: "Your shipment was not delivered due to some reason.",
            tag: "Recommended",
            price: "Free",
        },
        {
            title: "Out for Delivery",
            desc: "Your shipment delivery will be attempted today.",
            tag: "Recommended",
            price: "₹1.50",
        },
        {
            title: "Out for Delivery with OTP",
            desc: "Your delivery will be attempted today with secure OTP verification",
            tag: "New",
            price: "₹2.00",
        },
        {
            title: "Shipment Delivered",
            desc: "Your shipment has been delivered to customer.",
            price: "₹1.00",
        },
        {
            title: "Shipment Manifested",
            desc: "Your shipment is assigned to Delhivery for shipping.",
            price: "₹1.00",
        },
        {
            title: "Shipment Picked Up",
            desc: "Your shipment is picked up and is enroute to customer.",
            price: "₹1.00",
        },
    ];

    const reverseAlerts = [
        {
            title: "Non-Picked up Report (NPR)",
            desc: "Your reverse shipment was not picked up due to some reason.",
            tag: "Recommended",
            price: "Free",
        },
        {
            title: "Reverse Shipment Out for Pickup",
            desc: "Reverse shipment has been scheduled for pickup.",
            price: "Free",
        },
    ];

    const toggleSelect = (title) => {
        setSelected((prev) =>
            prev.includes(title)
                ? prev.filter((t) => t !== title)
                : [...prev, title]
        );
    };

    return (
        <Box p={3} sx={{ background: "#f8f9fa", minHeight: "100vh" }}>
            {/* Header */}
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                Communication by Delhivery
            </Typography>

            {/* Info Bar */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                sx={{
                    background: "#fff",
                    borderRadius: 2,
                    p: 2,
                    mb: 3,
                    boxShadow: 1,
                }}
            >
                <Typography>📲 Send shipment updates for key milestones via WhatsApp</Typography>
                <Typography>✅ Real time Verification of non delivered orders to improve deliverability</Typography>
                <Typography>📢 Drive brand awareness through enhanced post-purchase experience</Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Left Side */}
                <Grid item xs={9}>
                    <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                        Configure Consignee Whatsapp Alerts
                    </Typography>

                    {/* Forward Shipments */}
                    <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
                        FORWARD SHIPMENTS
                    </Typography>

                    {alerts.map((alert, index) => (
                        <Paper
                            key={index}
                            sx={{
                                p: 2,
                                mb: 2,
                                borderRadius: 2,
                                background: selected.includes(alert.title)
                                    ? "linear-gradient(90deg, #e8f0ff, #ffe9f0)"
                                    : "#fff",
                                border: selected.includes(alert.title) ? "1px solid #ddd" : "1px solid #eee",
                            }}
                            variant="outlined"
                        >
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {alert.title}{" "}
                                        {alert.tag && (
                                            <Chip
                                                size="small"
                                                label={alert.tag}
                                                color={alert.tag === "Recommended" ? "warning" : "success"}
                                                sx={{ ml: 1 }}
                                            />
                                        )}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {alert.desc} <a href="#">Preview</a>
                                    </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <Typography variant="body2" fontWeight="bold">
                                        {alert.price}
                                    </Typography>
                                    {selected.includes(alert.title) ? (
                                        <IconButton onClick={() => toggleSelect(alert.title)}>
                                            <CloseIcon />
                                        </IconButton>
                                    ) : (
                                        <Button size="small" variant="outlined" onClick={() => toggleSelect(alert.title)}>
                                            + Add
                                        </Button>
                                    )}
                                </Box>
                            </Stack>
                        </Paper>
                    ))}

                    {/* Reverse Shipments */}
                    <Typography variant="body2" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
                        REVERSE SHIPMENTS
                    </Typography>

                    {reverseAlerts.map((alert, index) => (
                        <Paper
                            key={index}
                            sx={{
                                p: 2,
                                mb: 2,
                                borderRadius: 2,
                                background: selected.includes(alert.title)
                                    ? "linear-gradient(90deg, #e8f0ff, #ffe9f0)"
                                    : "#fff",
                                border: selected.includes(alert.title) ? "1px solid #ddd" : "1px solid #eee",
                            }}
                            variant="outlined"
                        >
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {alert.title}{" "}
                                        {alert.tag && (
                                            <Chip
                                                size="small"
                                                label={alert.tag}
                                                color="warning"
                                                sx={{ ml: 1 }}
                                            />
                                        )}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {alert.desc} <a href="#">Preview</a>
                                    </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <Typography variant="body2" fontWeight="bold">
                                        {alert.price}
                                    </Typography>
                                    {selected.includes(alert.title) ? (
                                        <IconButton onClick={() => toggleSelect(alert.title)}>
                                            <CloseIcon />
                                        </IconButton>
                                    ) : (
                                        <Button size="small" variant="outlined" onClick={() => toggleSelect(alert.title)}>
                                            + Add
                                        </Button>
                                    )}
                                </Box>
                            </Stack>
                        </Paper>
                    ))}
                </Grid>

                {/* Right Side */}
                <Grid item xs={3}>
                    <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
                        <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
                            Selected Alerts
                        </Typography>
                        {selected.map((s, idx) => (
                            <Typography key={idx} variant="body2" sx={{ mb: 1 }}>
                                {s} – {alerts.find((a) => a.title === s)?.price || "Free"}
                            </Typography>
                        ))}

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="body2" fontWeight="bold">
                            Estimated cost per AWB ₹ 2.00
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            For NDR & Out for Delivery, a message will be delivered for every delivery attempt.
                        </Typography>

                        <Typography variant="caption" display="block" sx={{ mt: 2 }}>
                            By activating Communication by Delhivery you agree to sign our{" "}
                            <a href="#">Terms and Conditions</a>
                        </Typography>

                        <Stack direction="row" spacing={2} mt={2}>
                            <Button variant="outlined">Cancel</Button>
                            <Button variant="contained">Update</Button>
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}
