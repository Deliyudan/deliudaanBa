import React, { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import Transaction from "./Transaction";
import Recharges from "./Recharges";

const WalletPageB2B = () => {
    const [tab, setTab] = useState(0);

    const handleTabChange = (event, newValue) => {
        setTab(newValue);
    };

    return (
        <Box p={3}>

            {/* Conditional Rendering */}
            {tab === 0 && <Transaction tab={tab} setTab={setTab} />}
            {tab === 1 && <Recharges tab={tab} setTab={setTab} />}
        </Box>
    );
};

export default WalletPageB2B;
