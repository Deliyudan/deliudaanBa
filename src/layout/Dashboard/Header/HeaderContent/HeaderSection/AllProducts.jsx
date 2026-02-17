import React, { useState } from 'react';
import { Button, Paper, Box, useTheme, Dialog, DialogContent, } from '@mui/material';

import { Grid as GridIcon } from 'lucide-react';
import { ThemeProvider } from '@mui/material/styles';

// import { Formik, Form } from "formik";

import WalletRecharge from '../../../RechargeSection/Wallet';

function AllProducts() {
    const [rechargeWalletOpen, setrechargeWalletOpen] = useState(false);


    const theme = useTheme();

    return (
        <ThemeProvider theme={theme}>
            <Box>

                <Paper
                    sx={{
                        borderRadius: 2,
                        boxShadow: 1,
                        mt:1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 4, // space between the three main sections
                    }}
                >

                    {/* Right Side Wallet and Buttons */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Button
                            variant="outlined"
                            color="inherit"
                            endIcon={<GridIcon size={16} />}
                            sx={{
                                display: { xs: "none", sm: "flex" },
                                borderRadius: 2,
                                bgcolor: "grey.200",
                                "&:hover": { bgcolor: "grey.300" },
                                width: 160,
                                justifyContent: "space-between",
                            }}
                        >
                            ALL PRODUCTS
                        </Button>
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

export default AllProducts;

