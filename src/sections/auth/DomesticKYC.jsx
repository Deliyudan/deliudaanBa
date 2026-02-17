import React, { useState, useRef } from "react";
import {
    Box,
    Button,
    Typography,
    Stepper,
    Step,
    StepLabel,
    Paper,
    List,
    ListItem,
    ListItemText,
    Alert,
    TextField,
    Radio,
    RadioGroup,
    FormControlLabel,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider,
    Card,
    Chip,
    FormControl,
    InputLabel,
    Grid,
    Select,
    MenuItem,
    IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
const steps = ["Business Type", "Photo Identification", "Document Verification"];

export default function KYCProcess() {
    const [activeStep, setActiveStep] = useState(1);
    const [image, setImage] = useState(null);
    const [cameraOpen, setCameraOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const [docType, setDocType] = useState("");
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const openCamera = async () => {
        setCameraOpen(true);
        setSuccess(false);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            videoRef.current.srcObject = stream;
            videoRef.current.play();
        } catch (err) {
            console.error("Camera error:", err);
        }
    };
    const [docType1, setDocType1] = useState("Pan Card");
    const [file1, setFile1] = useState(null);
    const captureImage = () => {
        const ctx = canvasRef.current.getContext("2d");
        ctx.drawImage(videoRef.current, 0, 0, 400, 300);
        const imgData = canvasRef.current.toDataURL("image/png");
        setImage(imgData);
        setCameraOpen(false);
        setSuccess(true);

        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
    };

    const UploadBox = ({ label, file, onChange }) => (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                textAlign: "center",
                borderStyle: "dashed",
                borderColor: "grey.400",
                bgcolor: "grey.50",
            }}
        >
            <input
                accept="image/*,application/pdf"
                style={{ display: "none" }}
                id={label}
                type="file"
                onChange={(e) => handleFileChange(e, onChange)}
            />
            <label htmlFor={label}>
                <IconButton component="span" sx={{ display: "block" }}>
                    <CloudUploadIcon sx={{ fontSize: 40, color: "grey.600" }} />
                </IconButton>
                <Typography variant="body2" sx={{ color: "grey.700" }}>
                    {file ? file.name : label}
                </Typography>
            </label>
        </Paper>
    );

    const renderStepContent = () => {
        if (activeStep === 1) {
            // Photo Identification Step
            return (
                <>
                    <Typography variant="h6" sx={{ mt: 4 }}>
                        Photo Identification
                    </Typography>
                    <Box
                        sx={{
                            border: "2px dashed #ddd",
                            borderRadius: 2,
                            width: 400,
                            height: 300,
                            mt: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#fff"
                        }}
                    >
                        {cameraOpen ? (
                            <video ref={videoRef} style={{ width: "100%", height: "100%" }} />
                        ) : image ? (
                            <img
                                src={image}
                                alt="Captured"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        ) : (
                            <Typography variant="body2" color="textSecondary">
                                No image captured
                            </Typography>
                        )}
                    </Box>
                    <canvas ref={canvasRef} width={400} height={300} style={{ display: "none" }} />
                    <Button
                        variant="outlined"
                        sx={{ mt: 2 }}
                        onClick={cameraOpen ? captureImage : openCamera}
                    >
                        {cameraOpen ? "Capture Image" : image ? "Change Image" : "Open Camera"}
                    </Button>
                    {success && (
                        <Alert severity="success" sx={{ mt: 2 }}>
                            Your selfie has been successfully verified
                        </Alert>
                    )}
                </>
            );
        }

        if (activeStep === 2) {
            // Document Verification Step
            return (
                <>
                    <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
                        Please select any of the 2 options below to verify your KYC
                    </Typography>

                    {/* Option 1 */}
                    <Accordion defaultExpanded sx={{ border: "1px solid #cce1ff", borderRadius: "8px" }}>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Box display="flex" alignItems="center" gap={2}>
                                <img src="https://cdn-icons-png.flaticon.com/512/3207/3207264.png" alt="" width={30} />
                                <Typography fontWeight="bold">
                                    Express KYC using Aadhar or GSTIN OTP
                                </Typography>
                                <Typography sx={{ ml: 1, fontSize: "0.8rem", color: "gray" }}>
                                    (No Document Upload Required)
                                </Typography>
                            </Box>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Button
                                size="small"
                                variant="contained"
                                sx={{ bgcolor: "#fff1e5", color: "#ff7300", mb: 2, "&:hover": { bgcolor: "#ffe0c2" } }}
                            >
                                Get KYC verified within 30 seconds
                            </Button>
                            <Typography sx={{ mb: 1 }}>Select Document type</Typography>
                            <RadioGroup
                                row
                                value={docType}
                                onChange={(e) => setDocType(e.target.value)}
                            >
                                <FormControlLabel value="aadhar" control={<Radio />} label="Udyog Aadhar" />
                                <FormControlLabel value="gstin" control={<Radio />} label="GSTIN" />
                            </RadioGroup>
                            <Grid container spacing={2} sx={{ mt: 1 }}>
                                <Grid item xs={6}>
                                    <TextField fullWidth placeholder="XXXX-XXXX-XXXX" label="Document Number" />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField fullWidth placeholder="Enter mobile number linked" label="Mobile no." />
                                </Grid>
                            </Grid>
                            <Button variant="contained" disabled sx={{ mt: 2 }}>
                                Send OTP
                            </Button>
                        </AccordionDetails>
                    </Accordion>

                    {/* OR */}
                    <Divider sx={{ my: 3 }}>OR</Divider>

                    {/* Option 2 */}
                    {/* <Accordion sx={{ border: "1px solid #eee", borderRadius: "8px" }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box display="flex" alignItems="center" gap={2}>
                <img src="https://cdn-icons-png.flaticon.com/512/3207/3207264.png" alt="" width={30} />
                <Typography fontWeight="bold">
                  KYC by uploading ID & Address Proofs
                </Typography>
                <Typography sx={{ ml: 1, fontSize: "0.8rem", color: "gray" }}>
                  (Document Upload Required)
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Button
                size="small"
                variant="contained"
                sx={{ bgcolor: "#fff6eb", color: "#ff7300", "&:hover": { bgcolor: "#ffe0c2" } }}
              >
                KYC verification might take 2-3 business days
              </Button>
            </AccordionDetails>
          </Accordion> */}

                    <Card sx={{ p: 2, borderRadius: 2, maxWidth: 700, mx: "auto" }}>
                        {/* Header */}
                        <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Typography variant="subtitle1" fontWeight={600}>
                                KYC by uploading ID & Address Proofs
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                (Document Upload Required)
                            </Typography>
                        </Box>

                        {/* Badge */}
                        <Chip
                            label="KYC verification might take 2–3 business days"
                            sx={{
                                backgroundColor: "#ffe9d5",
                                color: "#ff6a00",
                                fontSize: 12,
                                my: 1,
                            }}
                        />

                        <Grid container spacing={3} mt={1}>
                            {/* Document 1 */}
                            <Grid item xs={12} md={6}>
                                <Typography variant="subtitle2" fontWeight={500}>
                                    Document 1
                                </Typography>

                                <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                                    <InputLabel>Document Type</InputLabel>
                                    <Select
                                        value={docType1}
                                        label="Document Type"
                                        onChange={(e) => setDocType1(e.target.value)}
                                    >
                                        <MenuItem value="Pan Card">Pan Card</MenuItem>
                                        <MenuItem value="Aadhaar">Aadhaar</MenuItem>
                                    </Select>
                                </FormControl>

                                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                                    Document Images
                                </Typography>

                                {/* Upload Box */}
                                <Box
                                    onClick={() => document.getElementById("file1").click()}
                                    sx={{
                                        mt: 1,
                                        border: "2px dashed #b388ff",
                                        borderRadius: 2,
                                        p: 3,
                                        textAlign: "center",
                                        cursor: "pointer",
                                        color: "#7e57c2",
                                    }}
                                >
                                    <CloudUploadIcon sx={{ fontSize: 40 }} />
                                    <Typography variant="body2">Upload Front Side</Typography>
                                    <input
                                        type="file"
                                        id="file1"
                                        hidden
                                        onChange={(e) => setFile1(e.target.files[0])}
                                    />
                                </Box>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{ mt: 2, textTransform: "none" }}
                                    disabled={!file1}
                                >
                                    Submit Document 1
                                </Button>
                            </Grid>

                            {/* Document 2 - Disabled State */}
                            <Grid item xs={12} md={6} sx={{ opacity: 0.5 }}>
                                <Typography variant="subtitle2" fontWeight={500}>
                                    Document 2
                                </Typography>

                                <FormControl fullWidth size="small" sx={{ mt: 1 }} disabled>
                                    <InputLabel>Select Document Type</InputLabel>
                                    <Select value="">
                                        <MenuItem value="">Select Document Type</MenuItem>
                                    </Select>
                                </FormControl>

                                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                                    Document Images
                                </Typography>

                                <Grid container spacing={1} mt={0}>
                                    <Grid item xs={6}>
                                        <Box
                                            sx={{
                                                border: "2px dashed #ddd",
                                                borderRadius: 2,
                                                p: 3,
                                                textAlign: "center",
                                            }}
                                        >
                                            <CloudUploadIcon sx={{ fontSize: 40, color: "#bbb" }} />
                                            <Typography variant="body2">Upload Front Side</Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Box
                                            sx={{
                                                border: "2px dashed #ddd",
                                                borderRadius: 2,
                                                p: 3,
                                                textAlign: "center",
                                            }}
                                        >
                                            <CloudUploadIcon sx={{ fontSize: 40, color: "#bbb" }} />
                                            <Typography variant="body2">Upload Back Side</Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{ mt: 2, textTransform: "none" }}
                                    disabled
                                >
                                    Submit Document 2
                                </Button>
                            </Grid>
                        </Grid>

                        {/* Complete KYC Button */}
                        <Button
                            fullWidth
                            variant="outlined"
                            sx={{ mt: 3, textTransform: "none" }}
                            disabled
                        >
                            Complete KYC
                        </Button>
                    </Card>
                </>
            );
        }

        return null;
    };

    const [doc1Front, setDoc1Front] = useState(null);
    const [doc1Back, setDoc1Back] = useState(null);
    const [doc2Front, setDoc2Front] = useState(null);
    const [doc2Back, setDoc2Back] = useState(null);

    const handleFileChange = (e, setter) => {
        if (e.target.files.length > 0) {
            setter(e.target.files[0]);
        }
    };

    const isDoc1Ready = doc1Front && doc1Back;
    const isDoc2Ready = doc2Front && doc2Back;
    const isKYCReady = isDoc1Ready && isDoc2Ready;


    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#fafafa" }}>
            {/* Sidebar */}
            <Paper sx={{ width: 240, p: 2, flexShrink: 0 }}>
                <Typography variant="caption" sx={{ color: "grey.500" }}>
                    COMPANY SETUP
                </Typography>
                <List>
                    {[
                        "Company Details",
                        "Domestic KYC",
                        "Pick Up Address",
                        "Labels",
                        "Billing, Invoice, & GSTIN",
                        "Password & Login Security",
                        "Label Settings"
                    ].map((text) => (
                        <ListItem key={text} disablePadding>
                            <ListItemText primary={text} sx={{ pl: 1 }} />
                        </ListItem>
                    ))}
                </List>
            </Paper>

            {/* Main Content */}
            <Box sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                    Domestic KYC
                </Typography>

                {/* Stepper */}
                <Stepper activeStep={activeStep} alternativeLabel sx={{ mt: 2 }}>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>

                {/* Step Content */}
                {renderStepContent()}

                {/* Navigation Buttons */}
                <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
                    <Button variant="contained" sx={{ bgcolor: "#8b6cff" }} onClick={() => setActiveStep(activeStep - 1)}>
                        Back
                    </Button>
                    <Button
                        variant="contained"
                        sx={{ bgcolor: "#8b6cff" }}
                        onClick={() => {
                            if (activeStep < steps.length - 1) setActiveStep(activeStep + 1);
                        }}
                        disabled={activeStep === 1 && !success}
                    >
                        Next
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
