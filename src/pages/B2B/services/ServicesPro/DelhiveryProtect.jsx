import React from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function DelhiveryProtectB2B() {
  return (
    <Box p={3} sx={{ background: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <Typography variant="h6" mb={2} fontWeight="bold">
       Delivery Protect
      </Typography>

      {/* Main Card */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
          sx={{ fontFamily: "sans-serif" }}
        >
          Get <span style={{ color: "#e11d48" }}>DELHIVERY</span> Protect
        </Typography>
        <Typography color="text.secondary" mb={2}>
          Ship with peace of mind by securing your shipments against loss and damage
        </Typography>

        {/* Features */}
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} sm={4}>
            <Box textAlign="center">
              <Typography fontWeight="bold">📦 Cover up to ₹30k per shipment</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box textAlign="center">
              <Typography fontWeight="bold">
                💰 Rates between just 0.25% to 0.60% of shipment value
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box textAlign="center">
              <Typography fontWeight="bold">🚀 Claim processing in just 5 days</Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Note */}
        <Typography variant="body2" color="text.secondary" mb={2}>
          Note: Claims are processed within 5 working days if supporting documentation
          are shared upfront
        </Typography>

        {/* Activate Section */}
        <Paper
          sx={{
            p: 2,
            backgroundColor: "#f5f3ff",
            borderRadius: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Box>
            <Typography fontWeight="bold">
              Activate Delhivery Protect in one-click
            </Typography>
            <Link href="#" underline="hover" fontSize="small">
              Learn about Terms and Conditions
            </Link>
          </Box>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#111827", borderRadius: 2, px: 3 }}
          >
            Express Your Interest
          </Button>
        </Paper>

        {/* Accordion */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography fontWeight="bold">Know rates by shipment category</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">
              Rates differ by product categories. More info will appear here.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* How it works */}
        <Box mt={3}>
          <Typography fontWeight="bold" mb={2}>
            How it works?
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                <Typography variant="h4">🛡️</Typography>
                <Typography fontWeight="bold">Activate in one-click</Typography>
                <Typography variant="body2" color="text.secondary">
                  We handle the rest - auto protection for all shipments from covered categories
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                <Typography variant="h4">📦</Typography>
                <Typography fontWeight="bold">Submit claims in just a few seconds</Typography>
                <Typography variant="body2" color="text.secondary">
                  Create claims faster with Delhivery One - no long forms, no emails
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                <Typography variant="h4">👛</Typography>
                <Typography fontWeight="bold">Get fast reimbursements</Typography>
                <Typography variant="body2" color="text.secondary">
                  Claim approved? We credit your Delhivery wallet right away
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
}
