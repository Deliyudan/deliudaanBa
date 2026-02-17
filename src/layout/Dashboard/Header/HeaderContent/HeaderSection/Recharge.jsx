import React, { useState } from 'react';
import {
    Paper, Box, Link, useTheme, Dialog, DialogContent,
} from '@mui/material';

import { CreditCard } from 'lucide-react';
import { ThemeProvider } from '@mui/material/styles';

import WalletRecharge from '../../../RechargeSection/Wallet';

function RechargeWallet() {
    const [rechargeWalletOpen, setrechargeWalletOpen] = useState(false);

    const theme = useTheme();

    return (
        <ThemeProvider theme={theme}>
            <Box>

                <Paper
                    sx={{
                        padding: '5px 10px',
                        mt: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >

                    {/* Right Side Wallet and Buttons */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Link
                            onClick={() => setrechargeWalletOpen(true)}
                            startIcon={<CreditCard size={16} />}
                            sx={{
                                //  display: { xs: "none", sm: "flex" },
                                color: "#6964E1",
                                display: "flex",
                                alignItems: "center",
                                // gap: 1,
                                fontWeight: 600,
                                fontSize: "0.85rem", // ✅ smaller text
                                whiteSpace: "nowrap", // ✅ stays in one line
                                cursor: "pointer",
                            }}
                        >
                            Recharge Wallet
                        </Link>
                    </Box>


                    {/* Popup for Recharge Wallet */}
                    <Dialog
                        open={rechargeWalletOpen}
                        onClose={() => setrechargeWalletOpen(false)}
                        maxWidth="sm"
                        fullWidth
                    >
                        <DialogContent sx={{ p: 0 }}>
                            <WalletRecharge />
                        </DialogContent>
                    </Dialog>
                </Paper>

            </Box>
        </ThemeProvider>
    );
}

export default RechargeWallet;

