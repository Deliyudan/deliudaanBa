
import React, { useState } from "react";
import { Box, Typography, TextField, Button, MenuItem, IconButton, } from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TrainingVideoGallery from "./TrainingVideoGallery";
export default function TrainingPage() {

  const [showVideos, setShowVideos] = useState(false);

  if (showVideos) {
    return (
      <Box
        sx={{
          border: "1px solid #8B5CF6",
          borderRadius: "8px",
          p: 3,
          maxWidth: "1100px",
          mx: "auto",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <IconButton onClick={() => setShowVideos(false)} sx={{ mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" fontWeight="bold">
            All Training Videos
          </Typography>
        </Box>
        <TrainingVideoGallery />
      </Box>
    );
  }


  return (
    <Box
      sx={{
        border: "1px solid #8B5CF6",
        borderRadius: "8px",
        p: 3,
        maxWidth: "1100px",
        mx: "auto",
      }}
    >
      {/* Title */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Training
      </Typography>

      {/* First Row - Two Panels */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
        }}
      >
        {/* Book Training Slot */}
        <Box
          sx={{
            flex: 1,
            minWidth: "300px",
            backgroundColor: "#F5EEFD",
            borderRadius: "24px",
            p: 3,
          }}
        >
          <Box
            sx={{
              borderBottom: "1px dotted #999",
              mb: 2,
            }}
          ></Box>

          <Typography sx={{ mb: 0.5, fontWeight: "500" }}>
            Training Date <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            placeholder="dd.mm.yyyy"
            fullWidth
            size="small"
            sx={{
              backgroundColor: "white",
              borderRadius: "6px",
              "& fieldset": { border: "none" },
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
              mb: 2,
            }}
          />

          <Typography sx={{ mb: 0.5, fontWeight: "500" }}>
            Training Time <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            defaultValue="11:00 AM To 12:00 AM"
            sx={{
              backgroundColor: "white",
              borderRadius: "6px",
              "& fieldset": { border: "none" },
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
              mb: 2,
            }}
          >
            <MenuItem value="11:00 AM To 12:00 AM">
              11:00 AM To 12:00 AM
            </MenuItem>
            <MenuItem value="12:00 PM To 1:00 PM">
              12:00 PM To 1:00 PM
            </MenuItem>
          </TextField>

          <Typography sx={{ mb: 0.5, fontWeight: "500" }}>Message</Typography>
          <TextField
            placeholder="Enter Your Message"
            multiline
            rows={2}
            fullWidth
            size="small"
            sx={{
              backgroundColor: "white",
              borderRadius: "6px",
              "& fieldset": { border: "none" },
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
              mb: 2,
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              background: "linear-gradient(90deg, #6A11CB 0%, #2575FC 100%)",
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: "500",
              py: 1,
              "&:hover": {
                background: "linear-gradient(90deg, #5A0FB8 0%, #1D63D1 100%)",
              },
            }}
          >
            Book Slot
          </Button>
        </Box>

        {/* Training Videos */}
        <Box
          sx={{
            flex: 1,
            minWidth: "300px",
            backgroundColor: "#F5EEFD",
            borderRadius: "24px",
            p: 3,
          }}
        >
          <Typography fontWeight="500" sx={{ mb: 1 }}>
            Training Videos
          </Typography>
          <Box
            sx={{
              borderBottom: "1px dotted #999",
              mb: 2,
            }}
          ></Box>
          <Box
            sx={{
              borderRadius: "8px",
              overflow: "hidden",
              mb: 2,
            }}
          >
            <iframe
              width="100%"
              height="200"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Training Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </Box>
          <Typography sx={{ mb: 2, fontSize: "14px", color: "#555" }}>
            Book a training session to get more features of Truxcargo's Client
            Panel i.e. how to book shipment, create pickup points and pickup
            requests, and many more features which help you to access the
            dashboard easily and also get training based upon your requirements.
          </Typography>
          <Button
            variant="contained"
            onClick={() => setShowVideos(true)}
            sx={{
              backgroundColor: "#6A11CB",
              textTransform: "none",
              fontWeight: "500",
              "&:hover": {
                backgroundColor: "#5A0FB8",
              },
            }}
          >
            More Training Videos
          </Button>
        </Box>
      </Box>

      {/* Divider */}
      <Box
        sx={{
          borderBottom: "1px dotted #999",
          my: 3,
        }}
      ></Box>

      {/* My Training */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        My Training
      </Typography>
      <Box
        sx={{
          border: "1px solid #8B5CF6",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <img
          src="https://via.placeholder.com/800x300.png?text=Training+Illustration"
          alt="My Training"
          style={{ width: "100%", display: "block" }}
        />
      </Box>
    </Box>
  );
}
