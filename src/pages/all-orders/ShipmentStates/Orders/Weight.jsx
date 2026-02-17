// import React, { useState } from "react";
// import {
//     Box,
//     Typography,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField,
//     Button,
//     Grid,
//     InputAdornment,
//     IconButton,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";

// const PackageDetailsDialog = ({ open, onClose }) => {
//     const [weight, setWeight] = useState(1000);

//     return (
//         <Dialog
//             open={open}
//             onClose={onClose}
//             maxWidth="sm"
//             // fullWidth
//             PaperProps={{
//                 sx: { borderRadius: 3, p: 1.5 },
//             }}
//         >
//             {/* Header */}
//             <DialogTitle
//                 sx={{
//                     fontWeight: 700,
//                     fontSize: "22px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     pb: 1,
//                 }}
//             >
//                 Package Details
//                 <IconButton onClick={onClose} size="small">
//                     <CloseIcon />
//                 </IconButton>
//             </DialogTitle>

//             <Typography
//                 variant="body2"
//                 sx={{ color: "text.secondary", px: 3, mb: 1 }}
//             >
//                 Add dimensions details & weight of the package
//             </Typography>

//             {/* Body */}
//             <DialogContent dividers={false} sx={{ px: 3 }}>
//                 <Grid container spacing={2}>
//                     {/* Length */}
//                     <Grid item xs={4}>
//                         <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             Length
//                         </Typography>
//                         <TextField
//                             value={15}
//                             fullWidth
//                             disabled
//                             InputProps={{
//                                 endAdornment: (
//                                     <InputAdornment position="end">cm</InputAdornment>
//                                 ),
//                             }}
//                             sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
//                         />
//                     </Grid>

//                     {/* Breadth */}
//                     <Grid item xs={4}>
//                         <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             Breadth
//                         </Typography>
//                         <TextField
//                             value={5}
//                             fullWidth
//                             disabled
//                             sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
//                         />
//                     </Grid>

//                     {/* Height */}
//                     <Grid item xs={4}>
//                         <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             Height
//                         </Typography>
//                         <TextField
//                             value={15}
//                             fullWidth
//                             disabled
//                             InputProps={{
//                                 endAdornment: (
//                                     <InputAdornment position="end">cm</InputAdornment>
//                                 ),
//                             }}
//                             sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
//                         />
//                     </Grid>
//                 </Grid>

//                 {/* Weight */}
//                 <Box mt={3}>
//                     <Typography variant="body2" sx={{ mb: 0.5 }}>
//                         Enter Weight
//                     </Typography>
//                     <TextField
//                         value={weight}
//                         onChange={(e) => setWeight(e.target.value)}
//                         fullWidth
//                         InputProps={{
//                             endAdornment: (
//                                 <InputAdornment position="end">gm</InputAdornment>
//                             ),
//                         }}
//                         sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
//                     />
//                 </Box>
//             </DialogContent>

//             {/* Footer */}
//             <DialogActions sx={{ p: 2.5 }}>
//                 <Button
//                     variant="outlined"
//                     onClick={onClose}
//                     sx={{ borderRadius: 2, textTransform: "none" }}
//                 >
//                     Cancel
//                 </Button>
//                 <Button
//                     variant="contained"
//                     sx={{
//                         backgroundColor: "black",
//                         borderRadius: 2,
//                         textTransform: "none",
//                         "&:hover": { backgroundColor: "#333" },
//                     }}
//                 >
//                     Save Changes
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// };

// export default PackageDetailsDialog;

import React, { useState, useEffect } from "react";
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
    CircularProgress,
    Alert
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import { updateWeight, resetUpdateWeight } from "../../../../api/myOrder/edit-order/updateWeightSlice";

const PackageDetailsDialog = ({ open, onClose, orderId, initialData }) => {
    const dispatch = useDispatch();
    const { loading, success, error } = useSelector((state) => state.updateWeight || {});
    
    const [formData, setFormData] = useState({
        weight: initialData?.weight || 1000, // in grams
        length: initialData?.length || 15,    // in cm
        width: initialData?.width || 5,       // in cm
        height: initialData?.height || 15     // in cm
    });

    useEffect(() => {
        if (success) {
            setTimeout(() => {
                dispatch(resetUpdateWeight());
                onClose();
            }, 1500);
        }
    }, [success, dispatch, onClose]);

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        // Validate
        if (!formData.weight || formData.weight <= 0) {
            alert("Please enter a valid weight");
            return;
        }
        
        // Convert grams to kg for API
        const weightInKg = formData.weight / 1000; // Convert grams to kg
        
        // Dispatch API call with correct format
        dispatch(updateWeight({
            orderId,
            weight: weightInKg,      // Send as kg (0.500)
            length: formData.length, // Send as cm
            width: formData.width,   // Send as cm
            height: formData.height  // Send as cm
        }));
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            maxWidth="sm"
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
                Update Package Details
                <IconButton 
                    onClick={onClose} 
                    size="small"
                    disabled={loading}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <Typography
                variant="body2"
                sx={{ color: "text.secondary", px: 3, mb: 1 }}
            >
                Update weight and dimensions of the package
                <br />
                <small>Note: Weight in grams, Dimensions in cm</small>
            </Typography>

            {/* Error Alert */}
            {error && (
                <Alert severity="error" sx={{ mx: 3, mb: 2 }}>
                    {error}
                </Alert>
            )}

            {/* Success Alert */}
            {success && (
                <Alert severity="success" sx={{ mx: 3, mb: 2 }}>
                    ✅ Package details updated successfully!
                </Alert>
            )}

            {/* Body */}
            <DialogContent dividers={false} sx={{ px: 3 }}>
                <Grid container spacing={2}>
                    {/* Length */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Length
                        </Typography>
                        <TextField
                            value={formData.length}
                            onChange={(e) => handleChange('length', e.target.value)}
                            fullWidth
                            type="number"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">cm</InputAdornment>
                                ),
                            }}
                            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        />
                    </Grid>

                    {/* Width */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Width
                        </Typography>
                        <TextField
                            value={formData.width}
                            onChange={(e) => handleChange('width', e.target.value)}
                            fullWidth
                            type="number"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">cm</InputAdornment>
                                ),
                            }}
                            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        />
                    </Grid>

                    {/* Height */}
                    <Grid item xs={4}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Height
                        </Typography>
                        <TextField
                            value={formData.height}
                            onChange={(e) => handleChange('height', e.target.value)}
                            fullWidth
                            type="number"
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
                        Enter Weight (grams)
                    </Typography>
                    <TextField
                        value={formData.weight}
                        onChange={(e) => handleChange('weight', e.target.value)}
                        fullWidth
                        type="number"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">gm</InputAdornment>
                            ),
                        }}
                        sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
                        helperText="Will be converted to kg (÷ 1000) for API"
                    />
                </Box>
                
                {/* Preview of API Payload */}
                <Box mt={2} p={1.5} bgcolor="#f5f5f5" borderRadius={1}>
                    <Typography variant="caption" fontWeight={600}>
                        API Payload Preview:
                    </Typography>
                    <Typography variant="caption" display="block">
                        newWeight: {(formData.weight / 1000).toFixed(3)} kg
                    </Typography>
                    <Typography variant="caption" display="block">
                        newLength: {formData.length} cm
                    </Typography>
                    <Typography variant="caption" display="block">
                        newWidth: {formData.width} cm
                    </Typography>
                    <Typography variant="caption" display="block">
                        newHeight: {formData.height} cm
                    </Typography>
                </Box>
            </DialogContent>

            {/* Footer */}
            <DialogActions sx={{ p: 2.5 }}>
                <Button
                    variant="outlined"
                    onClick={onClose}
                    disabled={loading}
                    sx={{ borderRadius: 2, textTransform: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={loading}
                    sx={{
                        backgroundColor: "black",
                        borderRadius: 2,
                        textTransform: "none",
                        "&:hover": { backgroundColor: "#333" },
                        minWidth: 120
                    }}
                >
                    {loading ? (
                        <CircularProgress size={24} color="inherit" />
                    ) : (
                        "Update Package"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PackageDetailsDialog;