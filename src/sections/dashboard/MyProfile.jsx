import React, { useState } from "react";
import axios from "axios";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
    Avatar,
    Container,
    Grid,
    Paper,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import DescriptionIcon from "@mui/icons-material/Description";
import SchoolIcon from "@mui/icons-material/School";
import SettingsIcon from "@mui/icons-material/Settings";
// import { useNavigate } from "react-router-dom";

export default function ServicesAgreementPage({
    profile = {
        code: "TRUXCARGO10361",
        name: "YOGESH TATYARAM MENGADE",
        email: "deliyudaan@gmail.com",
        phone: "9960972715",
        avatarUrl: "",
    },
}) {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(2);

    const handleTabChange = (e, newValue) => {
        setTabValue(newValue);

        // Navigate based on clicked tab index
        if (newValue === 0) navigate("/primary-billing-info");
        if (newValue === 1) navigate("/bank-info");
        if (newValue === 2) navigate("/agreement/page");
        if (newValue === 3) navigate("/training");
        if (newValue === 4) navigate("/settings");
    };

    return (
        <Container maxWidth="lg" className="min-h-screen py-6">
            <Paper
                elevation={3}
                sx={{
                    p: { xs: 2, md: 3 },
                    borderRadius: 3,
                    background: "linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 40%, #A5D6A7 100%)",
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
                    value={tabValue}
                    onChange={handleTabChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{ mt: 2, "& .MuiTab-root": { minHeight: 48 } }}
                >
                    <Tab icon={<InfoIcon />} iconPosition="start" label="Primary & Billing info" />
                    <Tab icon={<AccountBalanceIcon />} iconPosition="start" label="Bank Info" />
                    <Tab icon={<DescriptionIcon />} iconPosition="start" label="Agreement" />
                    <Tab icon={<SchoolIcon />} iconPosition="start" label="Training" />
                    <Tab icon={<SettingsIcon />} iconPosition="start" label="Settings" />
                </Tabs>
            </Paper>
                {/* Child content */}
                <Outlet />
        </Container>
    );
}
