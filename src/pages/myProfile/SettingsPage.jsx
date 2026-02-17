import React from "react";
import {
  Box,
  Typography,
  TextField,
  Switch,
  Button,
  MenuItem,
} from "@mui/material";

export default function SettingsPage() {
  return (
    <Box
      sx={{
        border: "1px solid #8B5CF6",
        borderRadius: "8px",
        p: 3,
        maxWidth: "1200px",
        mx: "auto",
      }}
    >
      {/* Title */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
        Label Settings
      </Typography>

      {/* Divider */}
      <Box
        sx={{
          borderBottom: "1px dotted #999",
          mb: 3,
        }}
      ></Box>

      {/* Main Container */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
          backgroundColor: "#F5EEFD",
          borderRadius: "24px",
          p: 3,
        }}
      >
        {/* Left Panel */}
        <Box sx={{ flex: 1, minWidth: "300px" }}>
          {/* B2B Label Size */}
          <Typography fontWeight="bold" sx={{ mb: 1 }}>
            B2B Label Size
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            defaultValue="Shipping Label (A4 Size)"
            sx={{
              mb: 3,
              backgroundColor: "white",
              borderRadius: "6px",
              "& fieldset": { border: "none" },
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <MenuItem value="Shipping Label (A4 Size)">
              Shipping Label (A4 Size)
            </MenuItem>
            <MenuItem value="Shipping Label (A5 Size)">
              Shipping Label (A5 Size)
            </MenuItem>
          </TextField>

          {/* B2C Packaging Slip */}
          <Typography fontWeight="bold" sx={{ mb: 1 }}>
            B2C Packaging Slip
          </Typography>
          <Box
            sx={{
              backgroundColor: "white",
              borderRadius: "20px",
              p: 3,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {[
              "Consignee Name",
              "Consignee Address",
              "Seller Info",
              "Return Address",
              "Truxcargo Logo",
              "Product Value",
            ].map((label, index) => (
              <Box
                key={label}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography>{label}:</Typography>
                <Switch
                  defaultChecked={index !== 4} // 5th one off
                  color="primary"
                />
              </Box>
            ))}

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6A11CB",
                borderRadius: "4px",
                mt: 1,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#5A0FB8",
                },
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>

        {/* Right Panel */}
        <Box sx={{ flex: 1, minWidth: "300px" }}>
          <Typography fontWeight="bold" sx={{ mb: 1 }}>
            Remittance Pin
          </Typography>
          <Box
            sx={{
              backgroundColor: "white",
              borderRadius: "20px",
              p: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box>
              <Typography sx={{ mb: 0.5 }}>
                New Pin: <span style={{ color: "red" }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                sx={{
                  backgroundColor: "white",
                  borderRadius: "6px",
                  "& fieldset": { border: "none" },
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                }}
              />
            </Box>
            <Box>
              <Typography sx={{ mb: 0.5 }}>
                Confirm Pin: <span style={{ color: "red" }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                sx={{
                  backgroundColor: "white",
                  borderRadius: "6px",
                  "& fieldset": { border: "none" },
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                }}
              />
            </Box>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6A11CB",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#5A0FB8",
                },
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
