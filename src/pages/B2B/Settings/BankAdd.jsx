import React, { useState } from "react";
import { Box, Typography, Button, Dialog, DialogContent, Grid, TextField, } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
export default function BankInfoPage() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Main Card */}
            <Box
                sx={{
                    border: "1px solid #8B5CF6",
                    borderRadius: "10px",
                    p: 3,
                    // maxWidth: "900px",
                    mx: "auto",
                }}
            >
                {/* Title */}
                <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ mb: 2, textAlign: "left" }}
                >
                    KYC Info
                </Typography>

                {/* Image Section */}
                {/* <Box sx={{ textAlign: "center" }}>
                    <Box
                        component="img"
                        src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
                        alt="Bank"
                        sx={{
                            width: { xs: "250px", sm: "400px" },
                            borderRadius: "20px",
                            mb: 3,
                        }}
                    />
                </Box> */}
                {/* Image Section */}
                <Box sx={{ textAlign: "center" }}>
                    <Box
                        component="img"
                        src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
                        alt="Bank"
                        sx={{
                            width: { xs: 0, sm: "400px" }, // hide on xs (mobile)
                            height: { xs: 0, sm: "auto" }, // maintain aspect ratio
                            borderRadius: "20px",
                            mb: { xs: 0, sm: 3 }, // remove margin on mobile
                            display: { xs: "none", sm: "block" }, // completely hide on xs
                        }}
                    />
                </Box>


                {/* Button */}
                <Box sx={{ textAlign: "center" }}>
                    <Button
                        variant="contained"
                        onClick={() => setOpen(true)}
                        sx={{
                            // background: "linear-gradient(90deg, #6A11CB 0%, #2575FC 100%)",
                            borderRadius: "25px",
                            px: 4,
                            py: 1,
                            fontWeight: "bold",
                            textTransform: "none",
                            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                            "&:hover": {
                                // background: "linear-gradient(90deg, #5A0FB8 0%, #1E63D9 100%)",
                            },
                        }}
                    >
                        Add Bank Account
                    </Button>
                </Box>
            </Box>

            {/* Popup */}
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogContent
                    sx={{
                        border: "1px solid #8B5CF6",
                        borderRadius: "8px",
                        p: 3,
                        position: "relative", // needed for positioning the close button
                    }}
                >
                    {/* Close Icon */}
                    <IconButton
                        onClick={() => setOpen(false)}
                        sx={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            color: "grey.500",
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <Typography variant="h6" fontWeight="bold" mb={3}>
                        Add Bank Info
                    </Typography>

                    <Grid container spacing={3} alignItems="center">
                        {/* Account Number */}
                        <Grid item xs={4}>
                            <Typography fontWeight="bold">
                                Account No. <span style={{ color: "red" }}>*</span> :
                            </Typography>
                        </Grid>
                        <Grid item xs={8}>
                            <TextField fullWidth size="small" variant="outlined" />
                        </Grid>

                        {/* IFSC */}
                        <Grid item xs={4}>
                            <Typography fontWeight="bold">
                                IFSC <span style={{ color: "red" }}>*</span> :
                            </Typography>
                        </Grid>
                        <Grid item xs={5}>
                            <TextField fullWidth size="small" variant="outlined" />
                        </Grid>
                        <Grid item xs={3}>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: "#7B1FA2",
                                    "&:hover": { backgroundColor: "#6A1B9A" },
                                    textTransform: "none",
                                }}
                            >
                                Verify
                            </Button>
                        </Grid>
                    </Grid>
                </DialogContent>
            </Dialog>
        </>
    );
}
