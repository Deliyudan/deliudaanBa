// src/pages/Wallet/UserWalletPage.jsx
import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, Typography, IconButton, Stack, Tooltip } from "@mui/material";
import { useLocation, useSearchParams, useNavigate } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import UserTransaction from "./UserTransaction";
import UserRecharges from "./UserRecharges";

const UserWalletPageB2B = () => {
  const [tab, setTab] = useState(0);
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const t = params.get("tab");
    if (t === "transactions") setTab(1);
    if (t === "recharges") setTab(0);
  }, [params]);

  const handleTabChange = (_e, newValue) => setTab(newValue);

  const selectedUser = new URLSearchParams(location.search).get("user");


  return (
    <Box p={3}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
        {selectedUser && (
          <Typography variant="body2" color="text.secondary">
            Selected user: {selectedUser}
          </Typography>
        )}
      </Stack>

      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Profit Transactions" />
        <Tab label="Wallet Transfer" />
      </Tabs>

      {tab === 0 && <UserTransaction selectedUser={selectedUser} />}
      {tab === 1 && <UserRecharges selectedUser={selectedUser} />}
    </Box>
  );
};

export default UserWalletPageB2B;
