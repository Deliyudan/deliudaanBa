// import React, { useEffect, useState } from "react";
// import {
//     Box, Typography, Avatar, Paper,
//     IconButton, TextField, Divider
// } from "@mui/material";
// import SendIcon from "@mui/icons-material/Send";
// import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
// import ImageIcon from "@mui/icons-material/Image";
// import io from "socket.io-client";
// import { useNavigate } from "react-router-dom";

// // ✅ connect socket (backend server URL here)
// // const socket = io("http://localhost:8080");

// // ✅ format date helper
// const formatDate = (date) => {
//     const d = new Date(date);
//     return d.toLocaleString("en-GB", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//     }).replace(",", ""); // clean extra comma
// };

// export default function SupportTicket() {
//     const navigate = useNavigate();
//     const [messages, setMessages] = useState([
//         {
//             id: 1,
//             sender: "you",
//             text: "412101 PIN code Client warehouse matching query does not exist ...",
//             time: "22 Jul, 2025, 5:05 pm",
//             images: ["/error.png", "/screenshot.png"],
//         },
//         {
//             id: 2,
//             sender: "other",
//             text: "Error",
//             time: "22 Jul, 2025, 5:06 pm",
//         },
//         {
//             id: 3,
//             sender: "other",
//             text: "Already warehouse active hone ke bad bhi yah error a raha hai order karte time",
//             time: "22 Jul, 2025, 5:07 pm",
//         },
//     ]);
//     const [newMessage, setNewMessage] = useState("");
//     const [selectedImages, setSelectedImages] = useState([]);

//     // ✅ listen for new messages in real-time
//     // useEffect(() => {
//     //     socket.on("receiveMessage", (msg) => {
//     //         setMessages((prev) => [...prev, msg]);
//     //     });
//     //     return () => socket.off("receiveMessage");
//     // }, []);

//     // ✅ handle image select
//     const handleImageChange = (e) => {
//         const files = Array.from(e.target.files);
//         const previews = files.map((file) => URL.createObjectURL(file));
//         setSelectedImages((prev) => [...prev, ...previews]);
//     };

//     // ✅ send message
//     // const handleSend = () => {
//     //     if (!newMessage.trim() && selectedImages.length === 0) return;
//     //     const msg = {
//     //         id: Date.now(),
//     //         sender: "you",
//     //         text: newMessage,
//     //         images: selectedImages,
//     //         time: formatDate(new Date()),
//     //     };
//     //     setMessages((prev) => [...prev, msg]);
//     //     socket.emit("sendMessage", msg);

//     //     // clear input
//     //     setNewMessage("");
//     //     setSelectedImages([]);
//     // };

//     return (
//         <Box sx={{ bgcolor: '#FFFFFF', p: 3, maxWidth: 700, margin: "0 auto" }}>
//             {/* Header */}
//             <Box display="flex" alignItems="flex-start" mb={2}>
//                 <Avatar sx={{ mr: 2 }}>
//                     <HeadsetMicIcon />
//                 </Avatar>
//                 <Box>
//                     <Box>
//                         <Typography variant="subtitle1" fontWeight="bold">
//                             J1753184137303906
//                         </Typography>
//                         <Typography variant="subtitle1" fontWeight="bold">
//                             Ticket ID
//                         </Typography>
//                     </Box>
//                     <Box display="flex" alignItems="center" gap={1}>
//                         <Typography variant="caption" sx={{ p: 0.5, color: '#DC8025', bgcolor: "#FEFBEB", borderRadius: 2 }}>
//                             Open
//                         </Typography>
//                         <Typography variant="caption" sx={{ display: "flex", whiteSpace: 'nowrap', p: 0.5, bgcolor: "#F0F0F0", borderRadius: 2 }}>
//                             Last Update: 25 Aug, 2025 - 8:08 am
//                         </Typography>
//                         <Typography variant="caption" sx={{ display: "flex", whiteSpace: 'nowrap', p: 0.5, bgcolor: "#F0F0F0" }}>
//                             Reattempt or Delay in delivery / consignee pickup / return
//                         </Typography>
//                     </Box>
//                 </Box>
//             </Box>

//             {/* Conversations */}
//             <Paper variant="outlined" sx={{ p: 2, minHeight: 400 }}>
//                 <Typography
//                     variant="subtitle2"
//                     fontWeight="bold"
//                     mb={2}
//                     color="text.secondary"
//                 >
//                     Support Conversations
//                 </Typography>

//                 {messages.map((msg) => (
//                     <Box
//                         key={msg.id}
//                         mb={2}
//                         display="flex"
//                         justifyContent={msg.sender === "you" ? "flex-end" : "flex-start"}
//                     >
//                         {/* Avatar left for other */}
//                         {msg.sender === "other" && (
//                             <Avatar
//                                 sx={{
//                                     width: 30,
//                                     height: 30,
//                                     bgcolor: "#ddd",
//                                     mr: 1,
//                                     alignSelf: "flex-end",
//                                 }}
//                             >
//                                 S
//                             </Avatar>
//                         )}

//                         <Paper
//                             sx={{
//                                 p: 1.5,
//                                 bgcolor: msg.sender === "you" ? "#e6f0ff" : "#fff",
//                                 borderRadius: 2,
//                                 maxWidth: "70%",
//                             }}
//                         >
//                             <Typography variant="body2">{msg.text}</Typography>

//                             {msg.images && msg.images.length > 0 && (
//                                 <Box display="flex" gap={1} mt={1} flexWrap="wrap">
//                                     {msg.images.map((img, i) => (
//                                         <img
//                                             key={i}
//                                             src={img}
//                                             alt="screenshot"
//                                             style={{ width: "120px", borderRadius: 8 }}
//                                         />
//                                     ))}
//                                 </Box>
//                             )}

//                             <Typography
//                                 variant="caption"
//                                 color="text.secondary"
//                                 display="block"
//                                 mt={0.5}
//                                 textAlign={msg.sender === "you" ? "right" : "left"}
//                             >
//                                 {msg.time}
//                             </Typography>
//                         </Paper>

//                         {/* Avatar right for you */}
//                         {msg.sender === "you" && (
//                             <Avatar
//                                 sx={{
//                                     width: 30,
//                                     height: 30,
//                                     bgcolor: "#1976d2",
//                                     ml: 1,
//                                     alignSelf: "flex-end",
//                                 }}
//                             >
//                                 Y
//                             </Avatar>
//                         )}
//                     </Box>
//                 ))}
//             </Paper>

//             {/* Input */}
//             <Divider sx={{ my: 2 }} />
//             <Box display="flex" alignItems="center" gap={1}>
//                 {/* Hidden file input */}
//                 <input
//                     type="file"
//                     accept="image/*"
//                     multiple
//                     style={{ display: "none" }}
//                     id="upload-image"
//                     onChange={handleImageChange}
//                 />
//                 <label htmlFor="upload-image">
//                     <IconButton component="span" color="primary">
//                         <ImageIcon />
//                     </IconButton>
//                 </label>

//                 <TextField
//                     fullWidth
//                     placeholder="Enter your message"
//                     value={newMessage}
//                     onChange={(e) => setNewMessage(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                 />
//                 <IconButton color="primary" onClick={handleSend}>
//                     <SendIcon />
//                 </IconButton>
//             </Box>
//         </Box>
//     );
// }

import React, { useState, useEffect } from "react";
import {
    Box, Typography, Avatar, Paper,
    IconButton, TextField, Divider,
    Button, Chip, CircularProgress,
    Alert, MenuItem, Select, FormControl,
    InputLabel
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import ImageIcon from "@mui/icons-material/Image";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import {
    fetchTicketById,
    updateTicket,
    updateTicketStatus,
    addMessageToTicket,
    selectCurrentTicket,
    selectLoading,
    selectUpdating,
    selectTicketError,
    clearError
} from "../../api/support/supportTicketSlice";
//import { uploadMultipleImages, selectUploading } from "../../api/newOrder/imageUploadSlice";

const formatDate = (date) => {
    if (!date) return '';
    try {
        const d = new Date(date);
        return d.toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }).replace(",", "");
    } catch {
        return '';
    }
};

export default function SupportTicket() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const ticket = useSelector(selectCurrentTicket);
    const loading = useSelector(selectLoading);
    const updating = useSelector(selectUpdating);
    const uploading = useSelector(selectUploading);
    const error = useSelector(selectTicketError);
    
    const [newMessage, setNewMessage] = useState("");
    const [selectedImages, setSelectedImages] = useState([]);
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchTicketById(id));
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (ticket) {
            setDescription(ticket.description || "");
            setStatus(ticket.status || "Open");
        }
    }, [ticket]);

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => {
                dispatch(clearError());
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [error, dispatch]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            dispatch(uploadMultipleImages({ files }));
        }
    };

    const handleSendMessage = () => {
        if (!newMessage.trim() && selectedImages.length === 0) return;
        
        const newMsg = {
            id: Date.now(),
            sender: "user",
            text: newMessage,
            images: selectedImages,
            time: formatDate(new Date()),
            isSupport: false
        };
        
        dispatch(addMessageToTicket(newMsg));
        
        const updatedMessages = [
            ...(ticket.messages || []),
            {
                text: newMessage,
                images: selectedImages,
                sender: "user",
                createdAt: new Date().toISOString()
            }
        ];
        
        dispatch(updateTicket({
            id: ticket.id || ticket._id,
            updateData: { 
                description: newMessage,
                messages: updatedMessages 
            }
        }));
        
        setNewMessage("");
        setSelectedImages([]);
    };

    const handleUpdateTicket = () => {
        if (!ticket) return;
        
        dispatch(updateTicket({
            id: ticket.id || ticket._id,
            updateData: { 
                description,
                status
            }
        })).then(() => {
            setIsEditing(false);
        });
    };

    const handleStatusChange = (newStatus) => {
        if (!ticket) return;
        
        dispatch(updateTicketStatus({
            id: ticket.id || ticket._id,
            status: newStatus
        }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Open': return '#DC8025';
            case 'Resolved': return '#4caf50';
            case 'Closed': return '#f44336';
            default: return '#DC8025';
        }
    };

    const getStatusBgColor = (status) => {
        switch (status) {
            case 'Open': return '#FEFBEB';
            case 'Resolved': return '#e8f5e9';
            case 'Closed': return '#ffebee';
            default: return '#FEFBEB';
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (!ticket) {
        return (
            <Box p={3}>
                <Alert severity="error">
                    Ticket not found
                </Alert>
                <Button onClick={() => navigate('/support')} sx={{ mt: 2 }}>
                    Back to Support
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ bgcolor: '#FFFFFF', p: 3, maxWidth: 700, margin: "0 auto" }}>
            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearError())}>
                    {error}
                </Alert>
            )}

            <Box display="flex" alignItems="flex-start" mb={2}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                    <HeadsetMicIcon />
                </Avatar>
                <Box flex={1}>
                    <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                            {ticket.ticketNumber || ticket.id || 'N/A'}
                        </Typography>
                        <Typography variant="subtitle1" fontWeight="bold">
                            Ticket ID
                        </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mt={1}>
                        <Chip
                            label={ticket.status || 'Open'}
                            size="small"
                            sx={{
                                color: getStatusColor(ticket.status),
                                bgcolor: getStatusBgColor(ticket.status),
                                fontWeight: 500
                            }}
                        />
                        <Typography variant="caption" sx={{ 
                            p: 0.5, 
                            bgcolor: "#F0F0F0", 
                            borderRadius: 2,
                            whiteSpace: 'nowrap'
                        }}>
                            Last Update: {formatDate(ticket.updatedAt || ticket.updated)}
                        </Typography>
                        <Typography variant="caption" sx={{ 
                            p: 0.5, 
                            bgcolor: "#F0F0F0",
                            borderRadius: 2
                        }}>
                            {ticket.category} {ticket.subCategory && `/ ${ticket.subCategory}`}
                        </Typography>
                    </Box>
                    
                    {ticket.awb && (
                        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                            AWB: {ticket.awb}
                        </Typography>
                    )}
                    
                    {localStorage.getItem('role') === 'admin' && (
                        <Box mt={2} display="flex" gap={2}>
                            <FormControl size="small" sx={{ minWidth: 120 }}>
                                <InputLabel>Change Status</InputLabel>
                                <Select
                                    value={status}
                                    label="Change Status"
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    <MenuItem value="Open">Open</MenuItem>
                                    <MenuItem value="In Progress">In Progress</MenuItem>
                                    <MenuItem value="Resolved">Resolved</MenuItem>
                                    <MenuItem value="Closed">Closed</MenuItem>
                                </Select>
                            </FormControl>
                            <Button
                                size="small"
                                variant="contained"
                                onClick={() => handleStatusChange(status)}
                                disabled={updating}
                            >
                                {updating ? <CircularProgress size={20} /> : 'Update Status'}
                            </Button>
                        </Box>
                    )}
                </Box>
            </Box>

            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="subtitle2" fontWeight="bold">
                        Ticket Description
                    </Typography>
                    <Button
                        size="small"
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        {isEditing ? 'Cancel' : 'Edit'}
                    </Button>
                </Box>
                
                {isEditing ? (
                    <Box>
                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            sx={{ mb: 2 }}
                        />
                        <Button
                            variant="contained"
                            onClick={handleUpdateTicket}
                            disabled={updating}
                        >
                            {updating ? <CircularProgress size={20} /> : 'Save Changes'}
                        </Button>
                    </Box>
                ) : (
                    <Typography variant="body2">
                        {ticket.description || 'No description provided'}
                    </Typography>
                )}
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, minHeight: 400, mb: 2 }}>
                <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    mb={2}
                    color="text.secondary"
                >
                    Support Conversations
                </Typography>

                {ticket.messages && ticket.messages.length > 0 ? (
                    ticket.messages.map((msg, index) => (
                        <Box
                            key={index}
                            mb={2}
                            display="flex"
                            justifyContent={msg.sender === "user" ? "flex-end" : "flex-start"}
                        >
                            {msg.sender !== "user" && (
                                <Avatar
                                    sx={{
                                        width: 30,
                                        height: 30,
                                        bgcolor: "#ddd",
                                        mr: 1,
                                        alignSelf: "flex-end",
                                    }}
                                >
                                    S
                                </Avatar>
                            )}

                            <Paper
                                sx={{
                                    p: 1.5,
                                    bgcolor: msg.sender === "user" ? "#e6f0ff" : "#fff",
                                    borderRadius: 2,
                                    maxWidth: "70%",
                                }}
                            >
                                <Typography variant="body2">{msg.text}</Typography>

                                {msg.images && msg.images.length > 0 && (
                                    <Box display="flex" gap={1} mt={1} flexWrap="wrap">
                                        {msg.images.map((img, i) => (
                                            <img
                                                key={i}
                                                src={typeof img === 'string' ? img : img.url}
                                                alt="attachment"
                                                style={{ width: "120px", borderRadius: 8 }}
                                            />
                                        ))}
                                    </Box>
                                )}

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    display="block"
                                    mt={0.5}
                                    textAlign={msg.sender === "user" ? "right" : "left"}
                                >
                                    {formatDate(msg.createdAt || msg.time)}
                                </Typography>
                            </Paper>

                            {msg.sender === "user" && (
                                <Avatar
                                    sx={{
                                        width: 30,
                                        height: 30,
                                        bgcolor: "#1976d2",
                                        ml: 1,
                                        alignSelf: "flex-end",
                                    }}
                                >
                                    Y
                                </Avatar>
                            )}
                        </Box>
                    ))
                ) : (
                    <Typography color="text.secondary" align="center" py={4}>
                        No messages yet. Start the conversation.
                    </Typography>
                )}
            </Paper>

            <Divider sx={{ my: 2 }} />
            <Box display="flex" alignItems="center" gap={1}>
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: "none" }}
                    id="upload-image"
                    onChange={handleImageChange}
                />
                <label htmlFor="upload-image">
                    <IconButton component="span" color="primary" disabled={uploading}>
                        {uploading ? <CircularProgress size={24} /> : <ImageIcon />}
                    </IconButton>
                </label>

                <TextField
                    fullWidth
                    placeholder="Enter your message"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    disabled={uploading}
                />
                <IconButton 
                    color="primary" 
                    onClick={handleSendMessage}
                    disabled={(!newMessage.trim() && selectedImages.length === 0) || uploading}
                >
                    {uploading ? <CircularProgress size={24} /> : <SendIcon />}
                </IconButton>
            </Box>
            
            {selectedImages.length > 0 && (
                <Box display="flex" gap={1} mt={2} flexWrap="wrap">
                    {selectedImages.map((img, i) => (
                        <Box key={i} position="relative">
                            <img
                                src={img}
                                alt={`preview-${i}`}
                                style={{ width: "80px", height: "80px", objectFit: 'cover', borderRadius: 8 }}
                            />
                        </Box>
                    ))}
                </Box>
            )}
        </Box>
    );
}