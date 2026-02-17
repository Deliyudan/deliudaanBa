// components/KYC/Verification.jsx
import React, { useState, useRef, useEffect } from "react";
import {
    Box,
    Button,
    Typography,
    Stepper,
    Step,
    StepLabel,
    Paper,
    Alert,
    TextField,
    Radio,
    RadioGroup,
    FormControlLabel,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider,
    Grid,
    Select,
    MenuItem,
    Card,
    CardContent,
    Chip,
    Avatar,
    CircularProgress,
    Stack,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { submitKycJson, resetKYC } from "../../api/kyc/kycSlice"; // ensure fetchKyc exists as shown earlier
import { fetchKyc } from "../../api/kyc/showKycSlice";
import { selectDoc1, selectDoc2 } from "../../api/kyc/documentSlice";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InlineKycView from './KycStatus'
import { Navigate } from "react-router-dom";

const steps = ["Business Type", "Photo Identification", "Document Verification"];

export default function KYCProcess() {
    const dispatch = useDispatch();

    // From your KYC slice:
    // loading/error/successed for submit; kycData/kycStatus/kycError for GET /kyc
    const { kycData: showKycData, status: showKycStatus, error: showKycError } =
        useSelector((s) => s.showkyc);

    const { loading, error, successed } = useSelector((s) => s.kyc);

    const doc1State = useSelector(selectDoc1);
    const doc2State = useSelector(selectDoc2);

    const [activeStep, setActiveStep] = useState(0);

    // Business
    const [businessType, setBusinessType] = useState("individual"); // individual | company
    const [subBusinessType, setSubBusinessType] = useState("private_limited"); // for company
    const [companyName, setCompanyName] = useState("");

    // Selfie
    const [image, setImage] = useState(null); // dataURL or File
    const [selfieUrl, setSelfieUrl] = useState(null); // URL after upload
    const [cameraOpen, setCameraOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    // OTP details
    const [otpAadhaar, setOtpAadhaar] = useState("");
    const [otpGstin, setOtpGstin] = useState("");
    const [otpMobile, setOtpMobile] = useState("");
    const [otpCode, setOtpCode] = useState("");
    const [otpVerified, setOtpVerified] = useState(false);

    // Document 1
    const [docType1, setDocType1] = useState("Aadhar Card");
    const [doc1Number, setDoc1Number] = useState("");
    const [file1Front, setFile1Front] = useState(null);
    const [file1Back, setFile1Back] = useState(null);

    // Document 2
    const [docType2, setDocType2] = useState("Pan Card");
    const [doc2Number, setDoc2Number] = useState("");
    const [file2Front, setFile2Front] = useState(null);
    const [file2Back, setFile2Back] = useState(null);

    // Preview URLs
    const [file1FrontUrl, setFile1FrontUrl] = useState(null);
    const [file1BackUrl, setFile1BackUrl] = useState(null);
    const [file2FrontUrl, setFile2FrontUrl] = useState(null);
    const [file2BackUrl, setFile2BackUrl] = useState(null);

    useEffect(() => {
        return () => {
            if (image && typeof image === "string" && image.startsWith("blob:")) {
                URL.revokeObjectURL(image);
            }
        };
    }, [image]);

    // Fetch the KYC summary after successful submission
    // useEffect(() => {
    //     if (successed) {
    //         dispatch(fetchKyc());
    //     }
    // }, [successed, dispatch]);


    useEffect(() => {
        // Fetch KYC data when the component loads
        dispatch(fetchKyc());
    }, [dispatch]);

    // Upload to in-house uploader to get URLs
    const uploadToOwnApi = async (files) => {
        const token = localStorage.getItem("token");
        const form = new FormData();
        const list = Array.isArray(files) ? files : [files];
        list.forEach((f) => f && form.append("files", f));
        const res = await fetch(`${import.meta.env.VITE_APP_BASE_API}/upload`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: form
        });
        const json = await res.json();
        if (!res.ok || !json?.success) {
            throw new Error(json?.message || "Upload failed");
        }
        return json.data?.files || [];
    };

    const ensureFileUrl = async (fileOrUrl) => {
        if (!fileOrUrl) return null;
        if (typeof fileOrUrl === "string") return fileOrUrl;
        const uploaded = await uploadToOwnApi(fileOrUrl);
        return uploaded[0]?.url || null;
    };

    const getName = (fileOrUrl, fallback) => {
        if (fileOrUrl && typeof fileOrUrl !== "string" && fileOrUrl.name) {
            return fileOrUrl.name;
        }
        return fallback;
    };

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

    const handleReset = () => {
        dispatch(resetKYC());
        setActiveStep(0);
        setBusinessType("individual");
        setSubBusinessType("private_limited");
        setCompanyName("");
        setImage(null);
        setSelfieUrl(null);
        setCameraOpen(false);
        setSuccess(false);
        setOtpAadhaar("");
        setOtpGstin("");
        setOtpMobile("");
        setOtpCode("");
        setOtpVerified(false);
        setDocType1("Aadhar Card");
        setDoc1Number("");
        setFile1Front(null);
        setFile1Back(null);
        setDocType2("Pan Card");
        setDoc2Number("");
        setFile2Front(null);
        setFile2Back(null);
    };

    // Final KYC submit as per new API
    const handleSubmitKYCFinal = async () => {
        try {
            const userId = localStorage.getItem("userId") || "68e00c463c5a55759edec7b6";

            // prepare selfie URL
            let selfieFileUrl = selfieUrl;
            if (!selfieFileUrl && image) {
                // convert dataURL to File for upload
                let blob = null;
                if (typeof image === "string" && image.startsWith("data:")) {
                    const res = await fetch(image);
                    blob = await res.blob();
                }
                const file = blob ? new File([blob], "selfie.png", { type: "image/png" }) : image;
                const uploaded = await uploadToOwnApi(file);
                selfieFileUrl = uploaded[0]?.url || null;
                setSelfieUrl(selfieFileUrl);
            }

            // doc 1 urls
            const doc1FrontUrl = await ensureFileUrl(file1Front);
            const doc1BackUrl = await ensureFileUrl(file1Back);

            // doc 2 urls
            const doc2FrontUrl = await ensureFileUrl(file2Front);
            const doc2BackUrl = await ensureFileUrl(file2Back);

            const documents = [];
            if (doc1FrontUrl && doc1BackUrl && doc1Number) {
                documents.push({
                    type: mapDocTypeToApi(docType1),
                    number: doc1Number,
                    images: {
                        front: { fileName: getName(file1Front, "document1-front.jpg"), url: doc1FrontUrl },
                        back: { fileName: getName(file1Back, "document1-back.jpg"), url: doc1BackUrl },
                    },
                });
            }
            if (doc2FrontUrl && doc2BackUrl && doc2Number) {
                documents.push({
                    type: mapDocTypeToApi(docType2),
                    number: doc2Number,
                    images: {
                        front: { fileName: getName(file2Front, "document2-front.jpg"), url: doc2FrontUrl },
                        back: { fileName: getName(file2Back, "document2-back.jpg"), url: doc2BackUrl },
                    },
                });
            }

            const payload = {
                userId,
                businessType, // "individual" | "company"
                subBusinessType: businessType === "company" ? subBusinessType : null,
                selfImage: selfieFileUrl ? { fileName: "selfie.png", url: selfieFileUrl } : null,
                otpDetails:
                    otpAadhaar || otpGstin || otpMobile || otpCode
                        ? {
                            aadhaar: otpAadhaar || null,
                            gstin: otpGstin || null,
                            mobileNo: otpMobile || null,
                            otp: otpCode || null,
                            verified: !!otpVerified,
                        }
                        : null,
                documents,
            };

            // Clean nulls to avoid backend confusion
            const cleaned = JSON.parse(
                JSON.stringify(payload, (_, v) => (v === null ? undefined : v))
            );

            await dispatch(submitKycJson(cleaned)).unwrap();
            // fetchKyc runs via useEffect when successed turns true
            Navigate('/setting/pickup-location');
        } catch (e) {
            const msg =
                e?.message ||
                e?.data?.message ||
                e?.response?.data?.message ||
                e?.payload?.message;

            if (msg === 'KYC already submitted') {
                // Load existing record and let UI show it
                await dispatch(fetchKyc());
                // Optionally move to last step so user sees the summary section
                setActiveStep(steps.length - 1);
                // Optionally show an info alert instead of a blocking alert
                // e.g., enqueueSnackbar('KYC already submitted. Showing current status.', { variant: 'info' });
                return;
            }

            console.error('Final KYC submit error:', e);
            alert(msg || 'Failed to submit KYC');
        }
    };

    const mapDocTypeToApi = (label) => {
        const v = String(label || "").toLowerCase();
        if (v.includes("aadhaar") || v.includes("aadhar")) return "aadhaar";
        if (v.includes("pan")) return "pan";
        if (v.includes("passport")) return "passport";
        if (v.includes("driving")) return "driving_license";
        if (v.includes("voter")) return "voter_id";
        return v || "aadhaar";
    };

    const setPreview = (file, setter, oldUrl) => {
        if (!file) return;
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        const url = URL.createObjectURL(file);
        setter(url);
    };
    const onSelectFront1 = (e) => {
        const f = e.target.files?.[0];
        setFile1Front(f || null);
        if (f) setPreview(f, setFile1FrontUrl, file1FrontUrl);
    };
    const onSelectBack1 = (e) => {
        const f = e.target.files?.[0];
        setFile1Back(f || null);
        if (f) setPreview(f, setFile1BackUrl, file1BackUrl);
    };
    const onSelectFront2 = (e) => {
        const f = e.target.files?.[0];
        setFile2Front(f || null);
        if (f) setPreview(f, setFile2FrontUrl, file2FrontUrl);
    };
    const onSelectBack2 = (e) => {
        const f = e.target.files?.[0];
        setFile2Back(f || null);
        if (f) setPreview(f, setFile2BackUrl, file2BackUrl);
    };
    useEffect(
        () =>
            () =>
                [file1FrontUrl, file1BackUrl, file2FrontUrl, file2BackUrl]
                    .filter(Boolean)
                    .forEach((u) => URL.revokeObjectURL(u)),
        [file1FrontUrl, file1BackUrl, file2FrontUrl, file2BackUrl]
    );

    const renderStepContent = () => {
        if (activeStep === 0) {
            return (
                <Box>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Business Type
                    </Typography>
                    <RadioGroup
                        row
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                    >
                        <FormControlLabel value="individual" control={<Radio />} label="Individual" />
                        <FormControlLabel value="company" control={<Radio />} label="Company" />
                    </RadioGroup>

                    {businessType === "company" && (
                        <Grid container spacing={2} sx={{ mt: 1 }}>
                            <Grid item xs={12} md={6}>
                                <Select
                                    fullWidth
                                    value={subBusinessType}
                                    onChange={(e) => setSubBusinessType(e.target.value)}
                                >
                                    <MenuItem value="private_limited">Private Limited</MenuItem>
                                    <MenuItem value="public_limited">Public Limited</MenuItem>
                                    <MenuItem value="llp">LLP</MenuItem>
                                    <MenuItem value="partnership">Partnership</MenuItem>
                                    <MenuItem value="proprietorship">Proprietorship</MenuItem>
                                    <MenuItem value="one_person_company">One Person Company</MenuItem>
                                    <MenuItem value="trust">Trust</MenuItem>
                                    <MenuItem value="society">Society</MenuItem>
                                    <MenuItem value="ngo">NGO</MenuItem>
                                </Select>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Company Name"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                />
                            </Grid>
                        </Grid>
                    )}
                </Box>
            );
        }

        if (activeStep === 1) {
            return (
                <Box>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Photo Identification
                    </Typography>

                    {!cameraOpen ? (
                        <Button variant="outlined" onClick={openCamera}>
                            {image ? "Change Image" : "Open Camera"}
                        </Button>
                    ) : (
                        <Box sx={{ mt: 2 }}>
                            <video ref={videoRef} width="400" height="300" style={{ borderRadius: 8 }} />
                            <Box sx={{ mt: 1 }}>
                                <canvas ref={canvasRef} width="400" height="300" style={{ display: "none" }} />
                                <Button sx={{ mt: 1 }} variant="contained" onClick={captureImage}>
                                    Capture Image
                                </Button>
                            </Box>
                        </Box>
                    )}

                    {!image && !cameraOpen && (
                        <Alert sx={{ mt: 2 }} severity="info">
                            No image captured
                        </Alert>
                    )}
                    {success && (
                        <Alert sx={{ mt: 2 }} severity="success">
                            Your selfie has been successfully verified
                        </Alert>
                    )}
                </Box>
            );
        }

        // Step 2: Document + OTP
        return (
            <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Document Verification
                </Typography>

                <Accordion defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        Express KYC via OTP (Optional)
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    label="Aadhaar"
                                    fullWidth
                                    value={otpAadhaar}
                                    onChange={(e) => setOtpAadhaar(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    label="GSTIN"
                                    fullWidth
                                    value={otpGstin}
                                    onChange={(e) => setOtpGstin(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    label="Mobile"
                                    fullWidth
                                    value={otpMobile}
                                    onChange={(e) => setOtpMobile(e.target.value)}
                                />
                            </Grid>
                            {/* <Grid item xs={12} md={4}>
                                <TextField
                                    label="OTP"
                                    fullWidth
                                    value={otpCode}
                                    onChange={(e) => setOtpCode(e.target.value)}
                                />
                            </Grid> */}
                            {/* <Grid item xs={12} md={2}>
                                <Button fullWidth variant="outlined" onClick={() => setOtpVerified(true)}>
                                    Verify
                                </Button>
                            </Grid> */}
                        </Grid>
                    </AccordionDetails>
                </Accordion>

                <Divider sx={{ my: 2 }} />

                {/* Document 1 */}
                <Accordion defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>Document 1</AccordionSummary>
                    <AccordionDetails>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={4}>
                                <Select fullWidth value={docType1} onChange={(e) => setDocType1(e.target.value)}>
                                    <MenuItem value="Pan Card">Pan Card</MenuItem>
                                    <MenuItem value="Aadhar Card">Aadhar Card</MenuItem>
                                    <MenuItem value="Passport">Passport</MenuItem>
                                    <MenuItem value="Driving License">Driving License</MenuItem>
                                    <MenuItem value="Voter ID">Voter ID</MenuItem>
                                </Select>
                            </Grid>
                            <Grid item xs={12} md={8}>
                                <TextField
                                    label="Document Number"
                                    fullWidth
                                    value={doc1Number}
                                    onChange={(e) => setDoc1Number(e.target.value)}
                                />
                            </Grid>

                            {/* Front preview tile */}
                            <Grid item xs={12} md={6}>
                                <input
                                    id="file1Front"
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={onSelectFront1}
                                />
                                <Box
                                    onClick={() => document.getElementById("file1Front").click()}
                                    sx={{
                                        border: "1px dashed #cbd5e1",
                                        borderRadius: 2,
                                        height: 220,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        backgroundColor: file1FrontUrl ? "#0b0b0b" : "transparent",
                                    }}
                                >
                                    {file1FrontUrl ? (
                                        <img
                                            src={file1FrontUrl}
                                            alt="Front preview"
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    ) : (
                                        <Box sx={{ color: "#94a3b8" }}>Upload Front Side</Box>
                                    )}
                                </Box>
                                <Button
                                    onClick={() => document.getElementById("file1Front").click()}
                                    fullWidth
                                    variant="text"
                                    sx={{ mt: 1 }}
                                    startIcon={<CloudUploadIcon />}
                                >
                                    {file1FrontUrl ? "Change Front Image" : "Upload Front Side"}
                                </Button>
                            </Grid>

                            {/* Back preview tile */}
                            <Grid item xs={12} md={6}>
                                <input
                                    id="file1Back"
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={onSelectBack1}
                                />
                                <Box
                                    onClick={() => document.getElementById("file1Back").click()}
                                    sx={{
                                        border: "1px dashed #cbd5e1",
                                        borderRadius: 2,
                                        height: 220,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        backgroundColor: file1BackUrl ? "#0b0b0b" : "transparent",
                                    }}
                                >
                                    {file1BackUrl ? (
                                        <img
                                            src={file1BackUrl}
                                            alt="Back preview"
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    ) : (
                                        <Box sx={{ color: "#94a3b8" }}>Upload Back Side</Box>
                                    )}
                                </Box>
                                <Button
                                    onClick={() => document.getElementById("file1Back").click()}
                                    fullWidth
                                    variant="text"
                                    sx={{ mt: 1 }}
                                    startIcon={<CloudUploadIcon />}
                                >
                                    {file1BackUrl ? "Change Back Image" : "Upload Back Side"}
                                </Button>
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>

                {/* Document 2 */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>Document 2</AccordionSummary>
                    <AccordionDetails>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={4}>
                                <Select fullWidth value={docType2} onChange={(e) => setDocType2(e.target.value)}>
                                    <MenuItem value="Pan Card">Pan Card</MenuItem>
                                    <MenuItem value="Aadhar Card">Aadhar Card</MenuItem>
                                    <MenuItem value="Passport">Passport</MenuItem>
                                    <MenuItem value="Driving License">Driving License</MenuItem>
                                    <MenuItem value="Voter ID">Voter ID</MenuItem>
                                </Select>
                            </Grid>
                            <Grid item xs={12} md={8}>
                                <TextField
                                    label="Document Number"
                                    fullWidth
                                    value={doc2Number}
                                    onChange={(e) => setDoc2Number(e.target.value)}
                                />
                            </Grid>

                            {/* Front preview tile */}
                            <Grid item xs={12} md={6}>
                                <input
                                    id="file2Front"
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={onSelectFront2}
                                />
                                <Box
                                    onClick={() => document.getElementById("file2Front").click()}
                                    sx={{
                                        border: "1px dashed #cbd5e1",
                                        borderRadius: 2,
                                        height: 220,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        backgroundColor: file2FrontUrl ? "#0b0b0b" : "transparent",
                                    }}
                                >
                                    {file2FrontUrl ? (
                                        <img
                                            src={file2FrontUrl}
                                            alt="Front preview"
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    ) : (
                                        <Box sx={{ color: "#94a3b8" }}>Upload Front Side</Box>
                                    )}
                                </Box>
                                <Button
                                    onClick={() => document.getElementById("file2Front").click()}
                                    fullWidth
                                    variant="text"
                                    sx={{ mt: 1 }}
                                    startIcon={<CloudUploadIcon />}
                                >
                                    {file2FrontUrl ? "Change Front Image" : "Upload Front Side"}
                                </Button>
                            </Grid>

                            {/* Back preview tile */}
                            <Grid item xs={12} md={6}>
                                <input
                                    id="file2Back"
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={onSelectBack2}
                                />
                                <Box
                                    onClick={() => document.getElementById("file2Back").click()}
                                    sx={{
                                        border: "1px dashed #cbd5e1",
                                        borderRadius: 2,
                                        height: 220,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        backgroundColor: file2BackUrl ? "#0b0b0b" : "transparent",
                                    }}
                                >
                                    {file2BackUrl ? (
                                        <img
                                            src={file2BackUrl}
                                            alt="Back preview"
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    ) : (
                                        <Box sx={{ color: "#94a3b8" }}>Upload Back Side</Box>
                                    )}
                                </Box>
                                <Button
                                    onClick={() => document.getElementById("file2Back").click()}
                                    fullWidth
                                    variant="text"
                                    sx={{ mt: 1 }}
                                    startIcon={<CloudUploadIcon />}
                                >
                                    {file2BackUrl ? "Change Back Image" : "Upload Back Side"}
                                </Button>
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Box>
        );
    };




    return (
        <>
            {showKycStatus === "loading" ? (
                // ⏳ While loading KYC status, show loader
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            ) : showKycStatus === "succeeded" && showKycData ? (
                // ✅ If fetched successfully and user already has KYC
                <InlineKycView />
            ) : (
                // 📝 Otherwise show the form
                <Paper sx={{ p: 3 }}>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                        Domestic KYC
                    </Typography>

                    <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>

                    {renderStepContent()}

                    <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                        <Button
                            variant="outlined"
                            onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                            disabled={activeStep === 0}
                        >
                            Back
                        </Button>

                        {activeStep < steps.length - 1 ? (
                            <Button
                                variant="contained"
                                onClick={() => {
                                    if (activeStep === 1 && !success) return;
                                    setActiveStep((s) => s + 1);
                                }}
                                disabled={activeStep === 1 && !success}
                            >
                                Next
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={handleSubmitKYCFinal}
                                disabled={loading}
                            >
                                {loading ? "Submitting..." : "Complete KYC"}
                            </Button>
                        )}

                        <Button variant="text" onClick={handleReset}>
                            Reset
                        </Button>
                    </Box>

                    {error && (
                        <Alert sx={{ mt: 2 }} severity="error">
                            {String(error)}
                        </Alert>
                    )}
                    {successed && (
                        <Alert sx={{ mt: 2 }} severity="success">
                            KYC submitted successfully
                        </Alert>
                    )}
                </Paper>
            )}
        </>
    );
}