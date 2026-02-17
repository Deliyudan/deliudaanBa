import React, { useState } from "react";
import {
    Box, Typography, Tabs, Tab, TextField,
    Paper, Table, TableHead, TableRow, TableCell, TableBody,
    Button, Divider, Chip, TableContainer,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import UpdateConsigneeAddress from "./UpdateConsigneeAddress"
import MailOutlineIcon from "@mui/icons-material/MailOutline";
export default function ConsigneeDetails() {
    const location = useLocation();
    const data = location.state || {}; // object containing all passed fields


    const [tab, setTab] = useState(0);
    const [openDialog, setOpenDialog] = useState(false); // <-- State to control dialog

    const handleTabChange = (e, newValue) => {
        setTab(newValue);
    };

    const handleOpenDialog = () => setOpenDialog(true);
    const handleCloseDialog = () => setOpenDialog(false);

    const rows = [
        {
            id: "39173710003732",
            order: "YED2526-0094",
            type: "Forward",
            lastUpdate: "Bag Added To Trip at Jodhpur_BasniPhase2_P (Rajasthan)",
            lastUpdateTime: "23 Aug, 08:18 PM",
            source: "System Predicted",
            status: "In-transit",
            pickup: "maha chanchal agency c/o the profession",
            delivery: "nal courier (Balotra - 344022)\nvaghela (Gujarat - 382465)",
            deadline: "Overdue",
        },
        {
            id: "39173710003791",
            order: "YED2526-0100",
            type: "Forward",
            lastUpdate: "Shipment Recieved at Origin Center at Beed_ShindeNagar_D (Maharashtra)",
            lastUpdateTime: "23 Aug, 05:56 PM",
            source: "System Predicted",
            status: "In-transit",
            pickup: "safeline homeopathy multispeciality clinic (Beed - 431122)",
            delivery: "MR (Kerala - 689507)",
            deadline: "Overdue",
        },
    ];

    return (
        <Box p={2} sx={{ background: "#fff", minHeight: "100vh" }}>
            {/* Title */}
            <Typography variant="h6" fontWeight="bold">
                Consignee Details Required
            </Typography>

            {/* Learn more */}
            <Chip
                label="Learn More - Consignee"
                size="small"
                color="default"
                sx={{ ml: 2, mt: 1, fontSize: 12, fontWeight: 500 }}
            />

            {/* Tabs */}
            <Tabs
                value={tab}
                onChange={handleTabChange}
                sx={{ mt: 2, borderBottom: "1px solid #eee" }}
            >
                <Tab
                    label={
                        <Box display="flex" alignItems="center" gap={1}>
                            <Typography fontSize={14}>Open Exceptions</Typography>
                            <Chip
                                label="2"
                                size="small"
                                color="primary"
                                sx={{ height: 18, fontSize: 12 }}
                            />
                        </Box>
                    }
                    sx={{ textTransform: "none", fontSize: 14 }}
                />
                <Tab
                    label="Closed Exceptions"
                    sx={{ textTransform: "none", fontSize: 14 }}
                />
            </Tabs>

            {/* Search */}
            <TextField
                fullWidth
                placeholder="Search by AWB number"
                size="small"
                sx={{ mt: 2, maxWidth: 350 }}
            />

            {/* Table */}
            <Paper sx={{ mt: 2, border: "1px solid #eee", boxShadow: "none" }}>
                <TableContainer sx={{ maxWidth: "100%", overflowX: "hidden" }}>
                    <Table sx={{ width: "100%", tableLayout: "auto" }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>AWB AND ORDER ID</TableCell>
                                <TableCell>TYPE</TableCell>
                                <TableCell>LAST UPDATE</TableCell>
                                <TableCell>SOURCE</TableCell>
                                <TableCell>STATUS</TableCell>
                                <TableCell>PICKUP AND DELIVERY ADDRESS</TableCell>
                                <TableCell>DEADLINE</TableCell>
                                <TableCell></TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, i) => (
                                <TableRow key={i}>
                                    {/* AWB + Order */}
                                    <TableCell sx={{ verticalAlign: "top", whiteSpace: "normal", wordBreak: "break-word" }}>
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <MailOutlineIcon sx={{ color: "gray" }} />
                                            <Box>
                                                <Typography
                                                    sx={{
                                                        color: "#1976d2",
                                                        fontSize: 14,
                                                        cursor: "pointer",
                                                        textDecoration: "underline",
                                                        whiteSpace: "normal",
                                                        wordBreak: "break-word",
                                                    }}
                                                >
                                                    {row.id}
                                                </Typography>
                                                <Typography
                                                    fontSize={13}
                                                    color="text.secondary"
                                                    sx={{ whiteSpace: "normal", wordBreak: "break-word" }}
                                                >
                                                    {row.order}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>

                                    {/* TYPE */}
                                    <TableCell sx={{ verticalAlign: "top" }}>
                                        <Chip
                                            label={row.type}
                                            size="small"
                                            color="primary"
                                            variant="outlined"
                                            sx={{ fontSize: 12 }}
                                        />
                                    </TableCell>

                                    {/* LAST UPDATE */}
                                    <TableCell sx={{ verticalAlign: "top", whiteSpace: "normal", wordBreak: "break-word" }}>
                                        <Typography fontSize={13}>{row.lastUpdate}</Typography>
                                        <Typography fontSize={12} color="text.secondary">
                                            {row.lastUpdateTime}
                                        </Typography>
                                    </TableCell>

                                    {/* SOURCE */}
                                    <TableCell sx={{ verticalAlign: "top" }}>
                                        <Typography fontSize={13}>{row.source}</Typography>
                                    </TableCell>

                                    {/* STATUS */}
                                    <TableCell sx={{ verticalAlign: "top" }}>
                                        <Chip
                                            label={row.status}
                                            size="small"
                                            color="info"
                                            variant="outlined"
                                            sx={{ fontSize: 12 }}
                                        />
                                    </TableCell>

                                    {/* PICKUP & DELIVERY */}
                                    <TableCell sx={{ verticalAlign: "top", whiteSpace: "normal", wordBreak: "break-word" }}>
                                        <Typography fontSize={13}>{row.pickup}</Typography>
                                        <Typography fontSize={13}>{row.delivery}</Typography>
                                    </TableCell>

                                    {/* DEADLINE */}
                                    <TableCell sx={{ verticalAlign: "top" }}>
                                        <Typography
                                            fontSize={13}
                                            color="error"
                                            fontWeight="bold"
                                            mb={1}
                                        >
                                            {row.deadline}
                                        </Typography>
                                    </TableCell>

                                    <TableCell>
                                        <Box display="flex" flexDirection="column" gap={1}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                sx={{
                                                    fontSize: 12,
                                                    textTransform: "none",
                                                    borderRadius: "4px",
                                                }}
                                                onClick={handleOpenDialog} // <-- open dialog
                                            >
                                                Update contact details
                                            </Button>
                                        </Box>
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            variant="text"
                                            size="small"
                                            sx={{
                                                fontSize: 12,
                                                textTransform: "none",
                                                color: "red",
                                            }}
                                        >
                                            Return shipment
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>


            {/* Pagination Footer */}
            <Divider sx={{ my: 2 }} />
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography fontSize={13}>
                    Showing 1 - 2 of 2
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                    <Typography fontSize={13}>Show 100 per page</Typography>
                    <Typography fontSize={13}>← 1 →</Typography>
                    <Typography fontSize={13}>Go to Page</Typography>
                </Box>
            </Box>

         
            {/* Dialog Component */}
            <UpdateConsigneeAddress open={openDialog} handleClose={handleCloseDialog} />
        </Box>
    );
}
