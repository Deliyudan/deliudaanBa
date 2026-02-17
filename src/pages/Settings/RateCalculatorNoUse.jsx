import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Divider,
  Card,
  CardContent,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function ShippingCalculator() {
  const [dimensions, setDimensions] = useState([
    { qty: 1, length: 10, height: 10, width: 10 },
    { qty: 1, length: 20, height: 20, width: 20 },
  ]);

  const handleChange = (index, field, value) => {
    const newDims = [...dimensions];
    newDims[index][field] = value;
    setDimensions(newDims);
  };

  const addMore = () => {
    setDimensions([...dimensions, { qty: 1, length: 0, height: 0, width: 0 }]);
  };

  const removeDim = (index) => {
    const newDims = dimensions.filter((_, i) => i !== index);
    setDimensions(newDims);
  };

  return (
    <Grid container spacing={2} p={2}>
      {/* Left Section */}
      <Grid item xs={12} md={6}>
        <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            Shipping Rate Calculator
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Origin Pincode" required size="small" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Destination Pincode"
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Payment Mode" required size="small" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Approx Weight (Kg)"
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="COD Amount" size="small" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Invoice Value" size="small" />
            </Grid>
          </Grid>

          {/* Dimensions */}
          <Box mt={3} p={2} borderRadius={2} sx={{ bgcolor: "#f6f0ff" }}>
            <Typography fontWeight="bold" mb={1}>
              Dimensions in cms
            </Typography>

            {dimensions.map((dim, index) => (
              <Grid container spacing={1} alignItems="center" mb={1} key={index}>
                <Grid item xs={3}>
                  <TextField
                    size="small"
                    fullWidth
                    type="number"
                    label="Qty"
                    value={dim.qty}
                    onChange={(e) => handleChange(index, "qty", e.target.value)}
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    size="small"
                    fullWidth
                    type="number"
                    label="Length"
                    value={dim.length}
                    onChange={(e) => handleChange(index, "length", e.target.value)}
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    size="small"
                    fullWidth
                    type="number"
                    label="Height"
                    value={dim.height}
                    onChange={(e) => handleChange(index, "height", e.target.value)}
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    size="small"
                    fullWidth
                    type="number"
                    label="Width"
                    value={dim.width}
                    onChange={(e) => handleChange(index, "width", e.target.value)}
                  />
                </Grid>
                {index > 0 && (
                  <Button color="error" onClick={() => removeDim(index)}>
                    X
                  </Button>
                )}
              </Grid>
            ))}

            <Button variant="contained" color="error" onClick={addMore}>
              + Add More
            </Button>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>Insurance ?</Typography>
              <FormControlLabel control={<Checkbox />} label="Yes" />
              <FormControlLabel control={<Checkbox defaultChecked />} label="No" />
            </Grid>
          </Grid>

          <Box mt={2} display="flex" gap={2}>
            <Button variant="contained" sx={{ flex: 1, bgcolor: "green" }}>
              Calculate
            </Button>
            <Button variant="outlined" sx={{ flex: 1 }}>
              Reset
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* Right Section - Courier Results */}
      <Grid item xs={12} md={6}>
        {[ 
          { name: "Amazon", price: 84.02, zone: "B", freight: 44, cod: 25, fuel: 2.2, gst: 12.82 },
          { name: "Shadowfax", price: 86.49 },
          { name: "Delhivery Small", price: 117.29 },
          { name: "Delhivery Express", price: 117.29 },
          { name: "Delhivery 2KG", price: 121.13 },
          { name: "DTDC Surface", price: 124.96 },
          { name: "Amazon 2KG", price: 129.86 },
        ].map((c, idx) => (
          <Accordion key={idx} sx={{ mb: 1, borderRadius: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
                <Typography fontWeight="bold">{c.name}</Typography>
                <Typography fontWeight="bold">₹ {c.price}</Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Button variant="contained" color="success" fullWidth>
                Charges Bifurcation
              </Button>
              {c.freight && (
                <Box mt={2}>
                  <Typography>Zone: {c.zone}</Typography>
                  <Typography>Freight Amount: ₹{c.freight}</Typography>
                  <Typography>COD Charge: ₹{c.cod}</Typography>
                  <Typography>Fuel Surcharge: ₹{c.fuel}</Typography>
                  <Typography>GST: ₹{c.gst}</Typography>
                </Box>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </Grid>
    </Grid>
  );
}




// import React, { useState } from 'react';
// import {
//     Container,
//     Grid,
//     Box,
//     Paper,
//     Typography,
//     TextField,
//     Select,
//     MenuItem,
//     Button,
//     FormControlLabel,
//     Checkbox,
//     Card,
//     CardContent,
//     IconButton,
//     Divider,
// } from '@mui/material';

// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

// // A reusable component for a single shipping option result card
// const ShippingResultCard = ({ result }) => {
//     const [showDetails, setShowDetails] = useState(false);

//     // Function to handle the bifurcation toggle
//     const handleToggleDetails = () => {
//         setShowDetails(!showDetails);
//     };

//     return (
//         <Card sx={{ mb: 2, borderRadius: '12px' }}>
//             <CardContent>
//                 {/* Top section with company info and price */}
//                 <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                         {/* Using a simple Box for a logo placeholder */}
//                         <Box
//                             sx={{
//                                 width: 40,
//                                 height: 40,
//                                 bgcolor: 'grey.300',
//                                 borderRadius: '8px',
//                                 mr: 2,
//                                 display: 'flex',
//                                 alignItems: 'center',
//                                 justifyContent: 'center'
//                             }}
//                         >
//                             <Typography variant="caption" color="text.secondary">
//                                 Logo
//                             </Typography>
//                         </Box>
//                         <Box>
//                             <Typography variant="h6">{result.company}</Typography>
//                             <Typography variant="body2" color="text.secondary">
//                                 Charged Wt: {result.chargedWeight}
//                             </Typography>
//                         </Box>
//                     </Box>
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Typography variant="h5" sx={{ mr: 1, fontWeight: 'bold' }}>
//                             ₹{result.price}
//                         </Typography>
//                         <IconButton onClick={handleToggleDetails}>
//                             {showDetails ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
//                         </IconButton>
//                     </Box>
//                 </Box>

//                 {/* Bifurcation/Details section (conditionally rendered) */}
//                 {showDetails && (
//                     <Box sx={{ mt: 2 }}>
//                         <Divider />
//                         <Box sx={{ mt: 2, px: 2 }}>
//                             {result.details.map((detail, index) => (
//                                 <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                                     <Typography variant="body2">{detail.label}:</Typography>
//                                     <Typography variant="body2" sx={{ fontWeight: 'bold' }}>₹{detail.value}</Typography>
//                                 </Box>
//                             ))}
//                         </Box>
//                     </Box>
//                 )}
//                 <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
//                     <Button variant="contained" sx={{ textTransform: 'none', borderRadius: '12px', bgcolor: 'primary.main', color: 'white' }}>
//                         Changes Bifurcation ↓
//                     </Button>
//                 </Box>
//             </CardContent>
//         </Card>
//     );
// };

// // Dummy API response data to be displayed in the right panel
// const dummyApiResults = [
//     {
//         company: 'Amazon',
//         price: '84.02',
//         chargedWeight: '1 Kg',
//         details: [
//             { label: 'Zone', value: 'B' },
//             { label: 'Freight Amount', value: '44' },
//             { label: 'COD Charge', value: '25' },
//             { label: 'Fuel Surcharge', value: '2.2' },
//             { label: 'GST', value: '12.82' },
//         ],
//     },
//     {
//         company: 'Shadowfax',
//         price: '86.49',
//         chargedWeight: '1 Kg',
//         details: [
//             { label: 'Freight Amount', value: '46' },
//             { label: 'COD Charge', value: '25' },
//             { label: 'Fuel Surcharge', value: '3' },
//             { label: 'GST', value: '12.49' },
//         ],
//     },
//     {
//         company: 'Delhivery Small',
//         price: '117.29',
//         chargedWeight: '1 Kg',
//         details: [
//             { label: 'Freight Amount', value: '60' },
//             { label: 'COD Charge', value: '30' },
//             { label: 'Fuel Surcharge', value: '5' },
//             { label: 'GST', value: '22.29' },
//         ],
//     },
//     // Add more dummy results as needed to match the image
// ];

// const ShippingCalculator = () => {
//     const [showResults, setShowResults] = useState(false);

//     // This function would simulate an API call
//     const handleCalculate = () => {
//         // In a real application, you'd make a fetch() call here
//         // For this example, we just set the state to true to show the results
//         setShowResults(true);
//     };

//     const handleReset = () => {
//         // Reset form fields and hide the results panel
//         setShowResults(false);
//     };

//     return (
//         <Container maxWidth="lg" sx={{ py: 4, bgcolor: '#f0f2f5' }}>
//             <Typography variant="h4" component="h1" gutterBottom align="center">
//                 Shipping Rate Calculator
//             </Typography>
//             <Grid container spacing={3}>
//                 {/* Left Panel: Input Form */}
//                 <Grid item xs={12} md={6}>
//                     <Paper sx={{ p: 4, borderRadius: '12px', boxShadow: 3 }}>
//                         <Grid container spacing={3}>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField label="Origin Pincode *" fullWidth />
//                             </Grid>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField label="Destination Pincode *" fullWidth />
//                             </Grid>
//                             <Grid item xs={12} sm={6}>
//                                 <Select fullWidth value="COD">
//                                     <MenuItem value="COD">COD</MenuItem>
//                                 </Select>
//                             </Grid>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField label="Approx Weight (Kg) *" fullWidth />
//                             </Grid>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField label="COD Amount *" fullWidth />
//                             </Grid>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField label="Invoice Value *" fullWidth />
//                             </Grid>
//                             <Grid item xs={12}>
//                                 <Typography variant="subtitle1" sx={{ mt: 2 }}>
//                                     Dimensions in cms
//                                 </Typography>
//                                 <Grid container spacing={2} sx={{ mt: 1 }}>
//                                     <Grid item xs={3}>
//                                         <TextField label="Qty" size="small" fullWidth />
//                                     </Grid>
//                                     <Grid item xs={3}>
//                                         <TextField label="Length" size="small" fullWidth />
//                                     </Grid>
//                                     <Grid item xs={3}>
//                                         <TextField label="Height" size="small" fullWidth />
//                                     </Grid>
//                                     <Grid item xs={3}>
//                                         <TextField label="Width" size="small" fullWidth />
//                                     </Grid>
//                                 </Grid>
//                                 <Button variant="text" sx={{ mt: 1, textTransform: 'none', fontWeight: 'bold', color: 'success.main' }}>
//                                     + Add More
//                                 </Button>
//                             </Grid>
//                             <Grid item xs={12} sx={{ mt: 2 }}>
//                                 <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                                     <Typography variant="body1" sx={{ mr: 2 }}>Insurance?</Typography>
//                                     <FormControlLabel control={<Checkbox />} label="Yes" />
//                                     <FormControlLabel control={<Checkbox defaultChecked />} label="No" />
//                                 </Box>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
//                                     <Typography variant="body1" sx={{ mr: 2 }}>Appointment Base Delivery?</Typography>
//                                     <FormControlLabel control={<Checkbox />} label="Yes" />
//                                     <FormControlLabel control={<Checkbox defaultChecked />} label="No" />
//                                 </Box>
//                             </Grid>
//                             <Grid item xs={12} sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
//                                 <Button
//                                     variant="contained"
//                                     color="success"
//                                     onClick={handleCalculate}
//                                     sx={{ mr: 2, borderRadius: '25px', px: 4, py: 1.5 }}
//                                 >
//                                     Calculate
//                                 </Button>
//                                 <Button
//                                     variant="outlined"
//                                     onClick={handleReset}
//                                     sx={{ borderRadius: '25px', px: 4, py: 1.5 }}
//                                 >
//                                     Reset
//                                 </Button>
//                             </Grid>
//                         </Grid>
//                     </Paper>
//                 </Grid>

//                 {/* Right Panel: Results (Conditionally Rendered) */}
//                 {showResults && (
//                     <Grid item xs={12} md={6}>
//                         <Paper sx={{ p: 2, borderRadius: '12px', boxShadow: 3 }}>
//                             {dummyApiResults.map((result, index) => (
//                                 <ShippingResultCard key={index} result={result} />
//                             ))}
//                         </Paper>
//                     </Grid>
//                 )}
//             </Grid>
//         </Container>
//     );
// };

// export default ShippingCalculator;

