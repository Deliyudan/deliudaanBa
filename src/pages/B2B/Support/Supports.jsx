import React, { useState } from "react";
import {
    Box, Typography, Tabs, Tab, Button, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Paper,
    TextField, Dialog, DialogContent,
} from "@mui/material";
import RaiseTicket from "./RaiseTicket";
import { useNavigate } from "react-router-dom";
export default function SupportPageB2B() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(0);
    const [openDialog, setOpenDialog] = useState(false);

    const handleChange = (event, newValue) => {
        setTab(newValue);
    };

    const rows = [
        {
            id: "J1753184137303906",
            raisedBy: "yedeshwari72@gmail.com",
            category: "Tech Support\nAPI / Plugin integration",
            created: "22 Jul, 2025\n5:05 pm",
            updated: "16 Aug, 2025\n7:05 pm",
        },
        {
            id: "J1749457402598092",
            raisedBy: "yedeshwari72@gmail.com",
            category: "Cancel delivery / pickup",
            created: "9 Jun, 2025\n1:53 pm",
            updated: "9 Jun, 2025\n1:53 pm",
        },
        {
            id: "J1748864426152369",
            raisedBy: "yedeshwari72@gmail.com",
            category: "Tech Support\nAPI / Plugin integration",
            created: "2 Jun, 2025\n5:10 pm",
            updated: "2 Jun, 2025\n5:10 pm",
        },
    ];

    return (
        <Box p={3} sx={{ background: "#fff", minHeight: "100vh" }}>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight="bold">
                    Support
                </Typography>
                <Button
                    variant="contained"
                    sx={{
                        background: "#000",
                        borderRadius: "8px",
                        textTransform: "none",
                        "&:hover": { background: "#333" },
                    }}
                    onClick={() => setOpenDialog(true)} // open dialog
                >
                    + Raise a ticket
                </Button>
            </Box>

            {/* Tabs */}
            <Box mt={2}>
                <Tabs
                    value={tab}
                    onChange={handleChange}
                    textColor="primary"
                    indicatorColor="primary"
                    sx={{
                        "& .MuiTab-root": { textTransform: "none", fontWeight: 500 },
                    }}
                >
                    <Tab label="Open" />
                    <Tab label="Resolved" />
                    <Tab label="Closed" />
                </Tabs>
            </Box>

            <Typography
                variant="body2"
                color="textSecondary"
                mt={2}
                sx={{ fontSize: "14px" }}
            >
                Below tickets are currently being reviewed by our client support agent.
            </Typography>

            {/* Search Filter */}
            <Box mt={2} display="flex" gap={2} alignItems="center">
                <TextField
                    select
                    size="small"
                    value="Ticket ID"
                    sx={{ width: "150px" }}
                    SelectProps={{ native: true }}
                >
                    <option>Ticket ID</option>
                    <option>AWS</option>
                </TextField>
                <TextField
                    placeholder="Search ticket ID"
                    size="small"
                    sx={{ flex: 1 }}
                />
            </Box>

            {/* Table */}
            <Paper
                sx={{
                    mt: 3,
                    border: "1px solid #eee",
                    boxShadow: "none",
                }}
            >
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>TICKET ID & AWB</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>RAISED BY</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>
                                    CATEGORY - SUB CATEGORY
                                </TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>TICKET CREATED</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>LAST UPDATE</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, i) => (
                                <TableRow key={i}>
                                    <TableCell>
                                        <Typography
                                            component="a"
                                            href="#"
                                            sx={{
                                                color: "#1976d2",
                                                textDecoration: "none",
                                                fontWeight: 500,
                                                cursor: "pointer",
                                            }}
                                            onClick={() => navigate(`/support/${row.id}`)}

                                        >
                                            {row.id}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{row.raisedBy}</TableCell>
                                    <TableCell sx={{ whiteSpace: "pre-line" }}>
                                        {row.category}
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: "pre-line" }}>
                                        {row.created}
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: "pre-line" }}>
                                        {row.updated}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Footer Pagination */}
            <Box
                mt={2}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                color="text.secondary"
                fontSize="14px"
            >
                <Typography>Showing 1 - 3 of 3</Typography>
                <Typography>Show 30+ per page</Typography>
            </Box>

         
            {/* Raise Ticket Dialog */}
            <Dialog
                open={openDialog}
                onClose={() => setOpenDialog(false)}
                fullWidth
                maxWidth="sm" // make it compact
                scroll="paper" // enables internal scrolling
                PaperProps={{
                    sx: {
                        borderRadius: "12px",
                        maxWidth: 500,
                        maxHeight: "80vh", // restrict height
                    },
                }}
            >
                <DialogContent sx={{ p: 0 }}>
                    <RaiseTicket onClose={() => setOpenDialog(false)} />
                </DialogContent>
            </Dialog>

        </Box>
    );
}
