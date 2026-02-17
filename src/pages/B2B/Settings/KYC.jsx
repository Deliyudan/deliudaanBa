// import React, { useState } from "react";
// import {
//     Box, Typography, Radio, RadioGroup, FormControlLabel, Paper,
//     Button, Select, MenuItem, Stepper, Step, StepLabel,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// export default function KYCForm() {
//     const navigate = useNavigate(); // 👈 hook
//     const [businessType, setBusinessType] = useState("Individual");
//     const [companyType, setCompanyType] = useState("");
//     const [individualType, setIndividualType] = useState("");

//     const steps = ["Business Type", "Photo Identification", "Document Verification"];

//     // Step validation
//     const isNextDisabled =
//         (businessType === "Individual" && individualType === "") ||
//         (businessType === "Company" && companyType === "");

//     return (
//         <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#fafafa", p: 4 }}>
//             {/* Sidebar */}
//             <Box sx={{ width: "20%", mr: 4 }}>
//                 <Typography variant="h6" fontWeight="bold" mb={2}>
//                     KYC
//                 </Typography>
//                 <Stepper activeStep={0} orientation="vertical">
//                     {steps.map((label, index) => (
//                         <Step key={index}>
//                             <StepLabel>{label}</StepLabel>
//                         </Step>
//                     ))}
//                 </Stepper>
//             </Box>

//             {/* Main Content */}
//             <Box sx={{ flex: 1, bgcolor: "white", borderRadius: 2, p: 4 }}>
//                 <Typography variant="h6" gutterBottom fontWeight="bold">
//                     Please confirm your Business Type
//                 </Typography>

//                 <RadioGroup
//                     value={businessType}
//                     onChange={(e) => {
//                         setBusinessType(e.target.value);
//                         // Reset dropdowns when switching type
//                         setCompanyType("");
//                         setIndividualType("");
//                     }}
//                 >
//                     {/* Individual */}
//                     <Paper
//                         variant="outlined"
//                         sx={{
//                             p: 2,
//                             mb: 2,
//                             borderRadius: 2,
//                             borderColor:
//                                 businessType === "Individual" ? "primary.main" : "grey.300",
//                             bgcolor: businessType === "Individual" ? "#f0f6ff" : "white",
//                         }}
//                     >
//                         <FormControlLabel
//                             value="Individual"
//                             control={<Radio color="primary" />}
//                             label={
//                                 <Box>
//                                     <Typography fontWeight="bold">Individual</Typography>
//                                     <Typography variant="body2" color="text.secondary">
//                                         A Seller who is selling through online platforms but has not
//                                         registered his/her firm under Companies Act 2013
//                                     </Typography>
//                                 </Box>
//                             }
//                         />
//                     </Paper>

//                     {/* Sole Proprietor */}
//                     <Paper
//                         variant="outlined"
//                         sx={{
//                             p: 2,
//                             mb: 2,
//                             borderRadius: 2,
//                             borderColor:
//                                 businessType === "Sole Proprietor" ? "primary.main" : "grey.300",
//                             bgcolor: businessType === "Sole Proprietor" ? "#f0f6ff" : "white",
//                         }}
//                     >
//                         <FormControlLabel
//                             value="Sole Proprietor"
//                             control={<Radio color="primary" />}
//                             label={
//                                 <Box>
//                                     <Typography fontWeight="bold">Sole Proprietor</Typography>
//                                     <Typography variant="body2" color="text.secondary">
//                                         Registered company as ‘Sole proprietorship’ under Indian
//                                         Proprietorship Act 1908
//                                     </Typography>
//                                 </Box>
//                             }
//                         />
//                     </Paper>

//                     {/* Company */}
//                     <Paper
//                         variant="outlined"
//                         sx={{
//                             p: 2,
//                             mb: 2,
//                             borderRadius: 2,
//                             borderColor:
//                                 businessType === "Company" ? "primary.main" : "grey.300",
//                             bgcolor: businessType === "Company" ? "#f0f6ff" : "white",
//                         }}
//                     >
//                         <FormControlLabel
//                             value="Company"
//                             control={<Radio color="primary" />}
//                             label={
//                                 <Box>
//                                     <Typography fontWeight="bold">Company</Typography>
//                                     <Typography variant="body2" color="text.secondary">
//                                         Registered company as LLP, Public/Private under Companies Act
//                                         2013, Partnership Act 1932, & Trusts Act 1882
//                                     </Typography>
//                                 </Box>
//                             }
//                         />
//                     </Paper>
//                 </RadioGroup>

//                 {/* Dropdown for Individual Type */}
//                 {businessType === "Individual" && (
//                     <Box sx={{ mt: 2 }}>
//                         <Select
//                             fullWidth
//                             displayEmpty
//                             value={individualType}
//                             onChange={(e) => setIndividualType(e.target.value)}
//                         >
//                             <MenuItem value="">Select Individual Type</MenuItem>
//                             <MenuItem value="Individual">Individual</MenuItem>
//                             <MenuItem value="HUF">HUF</MenuItem>
//                         </Select>
//                     </Box>
//                 )}

//                 {/* Dropdown for Company Type */}
//                 {businessType === "Company" && (
//                     <Box sx={{ mt: 2 }}>
//                         <Select
//                             fullWidth
//                             displayEmpty
//                             value={companyType}
//                             onChange={(e) => setCompanyType(e.target.value)}
//                         >
//                             <MenuItem value="">Select Company Type</MenuItem>
//                             <MenuItem value="Partnership">Partnership</MenuItem>
//                             <MenuItem value="LLP">Limited Liability Partnership</MenuItem>
//                             <MenuItem value="PrivateLtd">Private Limited Company</MenuItem>
//                             <MenuItem value="Trust">Trust</MenuItem>
//                         </Select>
//                     </Box>
//                 )}

//                 {/* Next Button */}
//                 <Box sx={{ mt: 3 }}>
//                     <Button variant="contained"
//                         disabled={isNextDisabled} onClick={() => navigate("/setting/photo-identification")} >
//                         Next
//                     </Button>
//                 </Box>
//             </Box>
//         </Box>
//     );
// }

import React, { useState, useEffect } from "react";
import {
  Box, Typography, Radio, RadioGroup, FormControlLabel, Paper,
  Button, Select, MenuItem, Stepper, Step, StepLabel, CircularProgress, Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchKyc } from "../../../api/kyc/showKycSlice"; // ✅ existing slice
// import InlineKycView from same file or copy from Verification.jsx
import InlineKycView from "./KycStatus"; // adjust the path if needed

export default function KYCFormB2B() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Get the KYC data from Redux
  const { kycData: showKycData, status: showKycStatus, error: showKycError } = useSelector((state) => state.showkyc);

  const [businessType, setBusinessType] = useState('Individual');
  const [companyType, setCompanyType] = useState('');
  const [individualType, setIndividualType] = useState('');

  const steps = ['Business Type', 'Photo Identification', 'Document Verification'];

  // Step validation
  const isNextDisabled = (businessType === 'Individual' && individualType === '') || (businessType === 'Company' && companyType === '');

  // ✅ Fetch KYC status on mount
  useEffect(() => {
    dispatch(fetchKyc());
  }, [dispatch]);

  // ✅ Handle the three states
  if (showKycStatus === 'loading') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (showKycStatus === 'succeeded' && showKycData) {
    // ✅ If user already completed KYC, show KYC summary
    return <InlineKycView />;
  }

  if (showKycStatus === 'failed') {
    // 📝 Otherwise, render normal KYC form
    return (
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#fafafa', p: 4 }}>
        {/* Sidebar */}
        <Box sx={{ width: '20%', mr: 4 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            KYC
          </Typography>
          <Stepper activeStep={0} orientation="vertical">
            {steps.map((label, index) => (
              <Step key={index}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        {/* Main Content */}
        <Box sx={{ flex: 1, bgcolor: 'white', borderRadius: 2, p: 4 }}>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Please confirm your Business Type
          </Typography>

          <RadioGroup
            value={businessType}
            onChange={(e) => {
              setBusinessType(e.target.value);
              setCompanyType('');
              setIndividualType('');
            }}
          >
            {/* Individual */}
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
                borderColor: businessType === 'Individual' ? 'primary.main' : 'grey.300',
                bgcolor: businessType === 'Individual' ? '#f0f6ff' : 'white'
              }}
            >
              <FormControlLabel
                value="Individual"
                control={<Radio color="primary" />}
                label={
                  <Box>
                    <Typography fontWeight="bold">Individual</Typography>
                    <Typography variant="body2" color="text.secondary">
                      A Seller who is selling through online platforms but has not registered his/her firm under Companies Act 2013
                    </Typography>
                  </Box>
                }
              />
            </Paper>

            {/* Sole Proprietor */}
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
                borderColor: businessType === 'Sole Proprietor' ? 'primary.main' : 'grey.300',
                bgcolor: businessType === 'Sole Proprietor' ? '#f0f6ff' : 'white'
              }}
            >
              <FormControlLabel
                value="Sole Proprietor"
                control={<Radio color="primary" />}
                label={
                  <Box>
                    <Typography fontWeight="bold">Sole Proprietor</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Registered company as ‘Sole proprietorship’ under Indian Proprietorship Act 1908
                    </Typography>
                  </Box>
                }
              />
            </Paper>

            {/* Company */}
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
                borderColor: businessType === 'Company' ? 'primary.main' : 'grey.300',
                bgcolor: businessType === 'Company' ? '#f0f6ff' : 'white'
              }}
            >
              <FormControlLabel
                value="Company"
                control={<Radio color="primary" />}
                label={
                  <Box>
                    <Typography fontWeight="bold">Company</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Registered company as LLP, Public/Private under Companies Act 2013, Partnership Act 1932, & Trusts Act 1882
                    </Typography>
                  </Box>
                }
              />
            </Paper>
          </RadioGroup>

          {/* Dropdown for Individual Type */}
          {businessType === 'Individual' && (
            <Box sx={{ mt: 2 }}>
              <Select fullWidth displayEmpty value={individualType} onChange={(e) => setIndividualType(e.target.value)}>
                <MenuItem value="">Select Individual Type</MenuItem>
                <MenuItem value="Individual">Individual</MenuItem>
                <MenuItem value="HUF">HUF</MenuItem>
              </Select>
            </Box>
          )}

          {/* Dropdown for Company Type */}
          {businessType === 'Company' && (
            <Box sx={{ mt: 2 }}>
              <Select fullWidth displayEmpty value={companyType} onChange={(e) => setCompanyType(e.target.value)}>
                <MenuItem value="">Select Company Type</MenuItem>
                <MenuItem value="Partnership">Partnership</MenuItem>
                <MenuItem value="LLP">Limited Liability Partnership</MenuItem>
                <MenuItem value="PrivateLtd">Private Limited Company</MenuItem>
                <MenuItem value="Trust">Trust</MenuItem>
              </Select>
            </Box>
          )}

          {/* Next Button */}
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" disabled={isNextDisabled} onClick={() => navigate('/setting/photo-identification')}>
              Next
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }
}
