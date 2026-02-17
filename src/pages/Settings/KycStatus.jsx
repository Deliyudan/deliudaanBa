import React from "react";
import {
  Box, CircularProgress, Alert, Card, CardContent, Grid,
  Avatar, Stack, Typography, Chip, Divider, Button
} from "@mui/material";
import { useSelector } from "react-redux";

const InlineKycView = () => {
  const { kycData: showKycData, status: showKycStatus, error: showKycError } =
    useSelector((state) => state.showkyc);

  if (showKycStatus === "loading") {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (showKycStatus === "failed") {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {showKycError || "Failed to fetch KYC"}
      </Alert>
    );
  }

  if (!showKycData) return null;

  const doc = showKycData.documents?.[0];
  const isVerified = String(showKycData.status || "").toLowerCase() === "verified";
  const statusText = isVerified
    ? "Verified"
    : String(showKycData.status || "Pending").replace(/\b\w/g, (c) => c.toUpperCase());
  const verifiedOn = showKycData.updatedAt
    ? new Date(showKycData.updatedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "—";
  const businessPretty = (showKycData.subBusinessType || showKycData.businessType || "—")
    .toString()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const method =
    Array.isArray(showKycData.verificationMethod) && showKycData.verificationMethod.length
      ? showKycData.verificationMethod[0]
          .toString()
          .replace(/\b\w/g, (c) => c.toUpperCase()) + " KYC"
      : "—";
  const docType = doc?.type ? doc.type.replace(/\b\w/g, (c) => c.toUpperCase()) : "—";
  const docNumber = doc?.number || "—";

  return (
    <Card
      sx={{
        maxWidth: 650,
        mx: "auto",
        borderRadius: 2,
        boxShadow: { xs: 1, sm: 3 },
        mt: 2,
      }}
    >
      <Alert sx={{ mt: 2 }}>
        KYC Status:{" "}
        {showKycData.status
          ? showKycData.status.charAt(0).toUpperCase() +
            showKycData.status.slice(1)
          : "Unknown"}
      </Alert>

      <CardContent>
        <Grid container spacing={3}>
          <Grid item xs={12} sm="auto">
            <Avatar
              src={showKycData.selfImage?.url}
              alt="KYC Photo"
              sx={{ width: 96, height: 96, borderRadius: 2 }}
            />
          </Grid>

          <Grid item xs={12} sm>
            <Stack spacing={1}>
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                flexWrap="wrap"
              >
                <Typography variant="subtitle1">KYC Status</Typography>
                <Chip
                  size="small"
                  // color={isVerified ? "green" : "red"}
                  label={statusText}
                  sx={{ fontWeight: 600, backgroundColor: isVerified ? 'success.main' : 'warning.main', color: 'white' }}
                />
                <Box sx={{ flexGrow: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Verified on: {verifiedOn}
                </Typography>
              </Stack>

              <Divider />

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="overline" color="text.secondary">
                    Verification method used
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {method}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="overline" color="text.secondary">
                    Current business type
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {businessPretty}
                  </Typography>
                </Grid>
              </Grid>

              <Divider />

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary">
                    Document 1 type:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {docType}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary">
                    Document 1 Number:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {docNumber}
                  </Typography>
                </Grid>
              </Grid>

              {/* <Box
                sx={{
                  mt: 2,
                  p: 2,
                  bgcolor: (t) =>
                    t.palette.mode === "light" ? "grey.50" : "grey.900",
                  borderRadius: 1.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Upgraded your business type? Do KYC as a Sole Proprietor or
                  Company by clicking upgrade your KYC.
                </Typography>
              </Box> */}

              {/* <Stack direction="row" justifyContent="flex-start">
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    mt: 1,
                    textTransform: "none",
                    borderRadius: 1.5,
                    px: 3,
                    py: 1.2,
                  }}
                  onClick={() => {
                    console.log("Upgrade clicked");
                  }}
                >
                  Upgrade Your KYC
                </Button>
              </Stack> */}
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default InlineKycView;
