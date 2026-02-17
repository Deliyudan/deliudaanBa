import React, { useEffect, useState } from "react";
import {
    Box, Typography, Avatar, Paper,
    IconButton, TextField, Divider
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import ImageIcon from "@mui/icons-material/Image";
import io from "socket.io-client";
import { useNavigate } from "react-router-dom";

// ✅ connect socket (backend server URL here)
// const socket = io("http://localhost:8080");

// ✅ format date helper
const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).replace(",", ""); // clean extra comma
};

export default function SupportTicketB2B() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: "you",
            text: "412101 PIN code Client warehouse matching query does not exist ...",
            time: "22 Jul, 2025, 5:05 pm",
            images: ["/error.png", "/screenshot.png"],
        },
        {
            id: 2,
            sender: "other",
            text: "Error",
            time: "22 Jul, 2025, 5:06 pm",
        },
        {
            id: 3,
            sender: "other",
            text: "Already warehouse active hone ke bad bhi yah error a raha hai order karte time",
            time: "22 Jul, 2025, 5:07 pm",
        },
    ]);
    const [newMessage, setNewMessage] = useState("");
    const [selectedImages, setSelectedImages] = useState([]);

    // ✅ listen for new messages in real-time
    // useEffect(() => {
    //     socket.on("receiveMessage", (msg) => {
    //         setMessages((prev) => [...prev, msg]);
    //     });
    //     return () => socket.off("receiveMessage");
    // }, []);

    // ✅ handle image select
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const previews = files.map((file) => URL.createObjectURL(file));
        setSelectedImages((prev) => [...prev, ...previews]);
    };

    // ✅ send message
    // const handleSend = () => {
    //     if (!newMessage.trim() && selectedImages.length === 0) return;
    //     const msg = {
    //         id: Date.now(),
    //         sender: "you",
    //         text: newMessage,
    //         images: selectedImages,
    //         time: formatDate(new Date()),
    //     };
    //     setMessages((prev) => [...prev, msg]);
    //     socket.emit("sendMessage", msg);

    //     // clear input
    //     setNewMessage("");
    //     setSelectedImages([]);
    // };

    return (
        <Box sx={{ bgcolor: '#FFFFFF', p: 3, maxWidth: 700, margin: "0 auto" }}>
            {/* Header */}
            <Box display="flex" alignItems="flex-start" mb={2}>
                <Avatar sx={{ mr: 2 }}>
                    <HeadsetMicIcon />
                </Avatar>
                <Box>
                    <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                            J1753184137303906
                        </Typography>
                        <Typography variant="subtitle1" fontWeight="bold">
                            Ticket ID
                        </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="caption" sx={{ p: 0.5, color: '#DC8025', bgcolor: "#FEFBEB", borderRadius: 2 }}>
                            Open
                        </Typography>
                        <Typography variant="caption" sx={{ display: "flex", whiteSpace: 'nowrap', p: 0.5, bgcolor: "#F0F0F0", borderRadius: 2 }}>
                            Last Update: 25 Aug, 2025 - 8:08 am
                        </Typography>
                        <Typography variant="caption" sx={{ display: "flex", whiteSpace: 'nowrap', p: 0.5, bgcolor: "#F0F0F0" }}>
                            Reattempt or Delay in delivery / consignee pickup / return
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Conversations */}
            <Paper variant="outlined" sx={{ p: 2, minHeight: 400 }}>
                <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    mb={2}
                    color="text.secondary"
                >
                    Support Conversations
                </Typography>

                {messages.map((msg) => (
                    <Box
                        key={msg.id}
                        mb={2}
                        display="flex"
                        justifyContent={msg.sender === "you" ? "flex-end" : "flex-start"}
                    >
                        {/* Avatar left for other */}
                        {msg.sender === "other" && (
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
                                bgcolor: msg.sender === "you" ? "#e6f0ff" : "#fff",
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
                                            src={img}
                                            alt="screenshot"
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
                                textAlign={msg.sender === "you" ? "right" : "left"}
                            >
                                {msg.time}
                            </Typography>
                        </Paper>

                        {/* Avatar right for you */}
                        {msg.sender === "you" && (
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
                ))}
            </Paper>

            {/* Input */}
            <Divider sx={{ my: 2 }} />
            <Box display="flex" alignItems="center" gap={1}>
                {/* Hidden file input */}
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: "none" }}
                    id="upload-image"
                    onChange={handleImageChange}
                />
                <label htmlFor="upload-image">
                    <IconButton component="span" color="primary">
                        <ImageIcon />
                    </IconButton>
                </label>

                <TextField
                    fullWidth
                    placeholder="Enter your message"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <IconButton color="primary" onClick={handleSend}>
                    <SendIcon />
                </IconButton>
            </Box>
        </Box>
    );
}
