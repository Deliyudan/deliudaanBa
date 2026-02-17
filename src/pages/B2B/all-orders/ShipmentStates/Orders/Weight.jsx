import React, { useState } from "react";
import {
    Box,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Grid,
    InputAdornment,
    IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const PackageDetailsDialog = ({ open, onClose }) => {
    const [weight, setWeight] = useState(1000);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            // fullWidth
            PaperProps={{
                sx: { borderRadius: 3, p: 1.5 },
            }}
        >
            {/* Header */}
            <DialogTitle
                sx={{
                    fontWeight: 700,
                    fontSize: "22px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    pb: 1,
                }}
            >
                Package Details
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <Typography
                variant="body2"
                sx={{ color: "text.secondary", px: 3, mb: 1 }}
            >
                Add dimensions details & weight of the package
            </Typography>

            {/* Body */}
            <DialogContent dividers={false} sx={{ px: 3 }}>
                <Grid container spacing={2}>
                    {/* Length */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Length
                        </Typography>
                        <TextField
                            value={15}
                            fullWidth
                            disabled
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">cm</InputAdornment>
                                ),
                            }}
                            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        />
                    </Grid>

                    {/* Breadth */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Breadth
                        </Typography>
                        <TextField
                            value={5}
                            fullWidth
                            disabled
                            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        />
                    </Grid>

                    {/* Height */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Height
                        </Typography>
                        <TextField
                            value={15}
                            fullWidth
                            disabled
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">cm</InputAdornment>
                                ),
                            }}
                            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        />
                    </Grid>
                </Grid>

                {/* Weight */}
                <Box mt={3}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                        Enter Weight
                    </Typography>
                    <TextField
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        fullWidth
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">gm</InputAdornment>
                            ),
                        }}
                        sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                    />
                </Box>
            </DialogContent>

            {/* Footer */}
            <DialogActions sx={{ p: 2.5 }}>
                <Button
                    variant="outlined"
                    onClick={onClose}
                    sx={{ borderRadius: 2, textTransform: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "black",
                        borderRadius: 2,
                        textTransform: "none",
                        "&:hover": { backgroundColor: "#333" },
                    }}
                >
                    Save Changes
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PackageDetailsDialog;
