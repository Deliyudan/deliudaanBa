import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProfile } from "../../../../../api/profile/profileSlice";

import {
  Typography, Container, Box, Paper,
  Grid, Avatar, Tabs, Tab
} from "@mui/material";

import {
  Info as InfoIcon,
  AccountBox as AccountBoxIcon,
  Description as DescriptionIcon,
  School as SchoolIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const ProfileLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { profileData, status, error } = useSelector((state) => state.profile);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProfile());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <Typography>Loading profile...</Typography>;
  }

  if (status === "failed") {
    return <Typography color="error">Error: {error}</Typography>;
  }

  const profile = {
    code: profileData?.user_name || "N/A",
    name: `${profileData?.first_name || ""} ${profileData?.last_name || ""}`,
    email: profileData?.email || "N/A",
    phone: profileData?.mobile_number || "N/A",
    avatarUrl: "https://placehold.co/72x72/E8F5E9/A5D6A7?text=YT",
  };

  const tabMap = [
    "primary-billing-info",
    "kyc",
    "agreement",
    "training",
    // "settings",
    "shipping-plans",
  ];
  const currentTab = tabMap.indexOf(location.pathname.split("/").pop());

  const handleTabChange = (e, v) => {
    navigate(`/profile/${tabMap[v]}`);
  };

  return (
    <Container maxWidth="lg" className="min-h-screen py-6">
      {/* Profile Header */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          background:
            "linear-gradient(180deg, rgba(156,67,221,0.08) 0%, rgba(240,194,26,0.06) 100%)",
          overflow: "hidden",
        }}
      >
        <Grid container alignItems="center" spacing={2}>
          <Grid item>
            <Avatar sx={{ width: 72, height: 72 }} src={profile.avatarUrl} />
          </Grid>
          <Grid item xs>
            <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
              {profile.code}
            </Typography>
            <Typography variant="subtitle1">{profile.name}</Typography>
            <Typography variant="body2">{profile.email}</Typography>
            <Typography variant="body2">{profile.phone}</Typography>
          </Grid>
        </Grid>

        <Tabs
          value={currentTab === -1 ? 0 : currentTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mt: 2, "& .MuiTab-root": { minHeight: 48 } }}
        >
          <Tab icon={<InfoIcon />} iconPosition="start" label="Primary & Billing info" />
          <Tab icon={<AccountBoxIcon />} iconPosition="start" label="Kyc" />
          <Tab icon={<DescriptionIcon />} iconPosition="start" label="Agreement" />
          <Tab icon={<SchoolIcon />} iconPosition="start" label="Training" />
          {/* <Tab icon={<SettingsIcon />} iconPosition="start" label="Settings" /> */}
          <Tab icon={<LocalShippingIcon />} iconPosition="start" label="Shipping Plans" />
        </Tabs>
      </Paper>

      {/* Nested Routes */}
      <Box sx={{ mt: 4 }}>
        <Outlet />
      </Box>
    </Container>
  );
};

export default ProfileLayout;
