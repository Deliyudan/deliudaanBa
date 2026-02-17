// src/components/TrainingVideoGallery.js
import React from "react";
import { Box, Typography, Grid } from "@mui/material";

const videoCategories = [
  {
    title: "Training Videos",
    sections: [
      {
        sectionTitle: "KYC Verification",
        videos: [
          {
            title: "Completing KYC Verification with TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/S7b-I1wGvOQ/hqdefault.jpg",
            duration: "02:15",
          },
        ],
      },
      {
        sectionTitle: "Order Creation",
        videos: [
          {
            title: "Creating An Order With TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/1_lU4q0xX_c/hqdefault.jpg",
            duration: "03:45",
          },
        ],
      },
      {
        sectionTitle: "Generate Shipping Labels",
        videos: [
          {
            title: "Generate Shipping Labels with TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/aZtF_s2fQ7c/hqdefault.jpg",
            duration: "01:50",
          },
        ],
      },
      {
        sectionTitle: "Ready To Ship",
        videos: [
          {
            title: "Ready To Ship Feature with TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/2_p6q5k3LpU/hqdefault.jpg",
            duration: "04:10",
          },
        ],
      },
      {
        sectionTitle: "Weight Discrepancy",
        videos: [
          {
            title: "Weight Discrepancy Management",
            thumb: "https://i.ytimg.com/vi/wJ7jH_V8p_g/hqdefault.jpg",
            duration: "02:30",
          },
        ],
      },
      {
        sectionTitle: "Early COD",
        videos: [
          {
            title: "Early COD Feature",
            thumb: "https://i.ytimg.com/vi/bX7j_zQ4p_8/hqdefault.jpg",
            duration: "03:15",
          },
        ],
      },
      {
        sectionTitle: "Non-Delivery Report (NDR)",
        videos: [
          {
            title: "Non-Delivery Report",
            thumb: "https://i.ytimg.com/vi/cM_3a3_j0_o/hqdefault.jpg",
            duration: "05:00",
          },
        ],
      },
      {
        sectionTitle: "Delivery Appointment",
        videos: [
          {
            title: "Delivery Appointment Feature",
            thumb: "https://i.ytimg.com/vi/gM_7c3a_k7E/hqdefault.jpg",
            duration: "02:40",
          },
        ],
      },
    ],
  },
  {
    title: "Shipping Plans",
    sections: [
      {
        sectionTitle: "Basic Plan",
        videos: [
          {
            title: "Free Tier Plan | Shipping Plans | TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/hK9u-cT-2nQ/hqdefault.jpg",
            duration: "01:30",
          },
        ],
      },
      {
        sectionTitle: "Startup Plan",
        videos: [
          {
            title: "Startup Plan | Shipping Plans | TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/jL8e-zT_5gQ/hqdefault.jpg",
            duration: "01:45",
          },
        ],
      },
      {
        sectionTitle: "SME Plan",
        videos: [
          {
            title: "SME Plan | Shipping Plans | TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/kJ4f-oP_p6k/hqdefault.jpg",
            duration: "02:00",
          },
        ],
      },
      {
        sectionTitle: "Enterprise Plan",
        videos: [
          {
            title: "Enterprise Plan | Shipping Plans | TRUXCARGO",
            thumb: "https://i.ytimg.com/vi/lM9e-zT_5gQ/hqdefault.jpg",
            duration: "02:10",
          },
        ],
      },
      {
        sectionTitle: "How to Activate Plan?",
        videos: [
          {
            title: "How to Activate a Shipping Plan?",
            thumb: "https://i.ytimg.com/vi/oN9e-zT_5gQ/hqdefault.jpg",
            duration: "02:50",
          },
        ],
      },
    ],
  },
];

const VideoCard = ({ title, thumb, duration }) => (
  <Box
    sx={{
      position: "relative",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
      cursor: "pointer",
      "&:hover .video-overlay": {
        opacity: 1,
      },
    }}
  >
    <img
      src={thumb}
      alt={title}
      style={{ width: "100%", height: "auto", display: "block" }}
    />
    <Box
      className="video-overlay"
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        opacity: 0,
        transition: "opacity 0.3s",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        component="span"
        sx={{
          color: "white",
          fontSize: "4rem",
          "&::before": {
            content: "'▶'",
          },
        }}
      />
    </Box>
    <Box
      sx={{
        backgroundColor: "#1C0D49",
        color: "white",
        p: 1.5,
        textAlign: "center",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography variant="body2" fontWeight="bold">
        {title}
      </Typography>
    </Box>
    <Box
      sx={{
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "rgba(0,0,0,0.7)",
        color: "white",
        borderRadius: "4px",
        px: 1,
        py: 0.5,
        fontSize: "0.75rem",
      }}
    >
      {duration}
    </Box>
  </Box>
);

export default function TrainingVideoGallery() {
  return (
    <Box sx={{ p: 3, maxWidth: "1200px", mx: "auto" }}>
      {videoCategories.map((category, categoryIndex) => (
        <Box key={categoryIndex} sx={{ mb: 4 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={{
              mb: 2,
              pb: 1,
              borderBottom: "2px solid #8B5CF6",
            }}
          >
            {category.title}
          </Typography>
          <Grid container spacing={3}>
            {category.sections.map((section, sectionIndex) => (
              <Grid item xs={12} sm={6} md={3} key={sectionIndex}>
                <VideoCard
                  title={section.videos[0].title}
                  thumb={section.videos[0].thumb}
                  duration={section.videos[0].duration}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}
    </Box>
  );
}