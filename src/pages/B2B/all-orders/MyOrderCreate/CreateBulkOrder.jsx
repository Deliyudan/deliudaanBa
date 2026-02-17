// import React, { useState } from "react";
// import {
//   Box, Typography, Button, Grid, Card, CardContent, Table, TableHead,
//   TableRow, TableCell, TableBody, Chip, FormControl, Select, InputLabel,
//   MenuItem, TextField, useMediaQuery
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
// import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
// import CloudDownloadIcon from "@mui/icons-material/CloudDownload";

// export default function BulkUploadShipments() {
//   const glossaryData = [
//     {
//       title: "Waybill",
//       mandatory: "Yes",
//       description: "Tracking ID of the shipment",
//       sample: "17837910002505",
//       note: "(if reference no. is not given)",
//     },
//     {
//       title: "Reference No",
//       mandatory: "Yes",
//       description:
//         "It's a unique number given for easy shipment identification. Enter Reference No. same as from the source channel or a new custom Reference No. for trackability.",
//       sample: "SO1191",
//       note: "(if waybill no. is not given)",
//     },
//     {
//       title: "Packaging Type",
//       mandatory: "No",
//       description:
//         "Mention the packaging in which the product will be shipped : Plastic Cover/Flyer or Cardboard Box",
//       sample: "box/flyer (case sensitive)",
//     },
//     {
//       title: "Consignee Name",
//       mandatory: "Yes",
//       description: "Full name of the Consignee.",
//       sample: "James Albert",
//     },
//     {
//       title: "City",
//       mandatory: "No",
//       description: "City of the Consignee",
//       sample: "Kochi",
//     },
//   ];

//   const [shop, setShop] = useState("Yedeshwari mobile shop Neknoor");
//   const [fileName, setFileName] = useState("");

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const handleShopChange = (event) => {
//     setShop(event.target.value);
//   };

//   const handleFileChange = (event) => {
//     setFileName(event.target.files[0]?.name || "");
//   };

//   return (
//     <Box sx={{ p: isMobile ? 2 : 3, fontFamily: "Arial" }}>
//       {/* Header */}
//       <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//         Bulk Upload Shipments
//       </Typography>
//       <Typography variant={isMobile ? "subtitle1" : "h6"} fontWeight="bold" gutterBottom>
//         Bulk Upload Shipments
//       </Typography>

//       <Grid container spacing={3}>
//         {/* Upload Section */}
//         <Grid item xs={12} md={8}>
//           <Card
//             sx={{
//               border: "1px solid #b388ff",
//               borderRadius: "12px",
//               maxWidth: "100%",
//               m: "auto",
//               boxShadow: "none",
//             }}
//           >
//             <CardContent>
//               {/* Top Buttons */}
//               <Grid container spacing={2} justifyContent="flex-start" sx={{ mb: 2 }}>
//                 <Grid item xs={12} sm="auto">
//                   <Button
//                     variant="contained"
//                     fullWidth={isMobile}
//                     startIcon={<CloudDownloadIcon />}
//                     sx={{
//                       background: "linear-gradient(to right, #6a11cb, #2575fc)",
//                       textTransform: "none",
//                       px: isMobile ? 2 : 3,
//                       borderRadius: "8px",
//                       fontSize: isMobile ? "0.8rem" : "1rem",
//                     }}
//                   >
//                     Download Sample
//                   </Button>
//                 </Grid>
//               </Grid>

//               {/* Upload Section */}
//               <Box sx={{ p: 2, borderRadius: "10px" }}>
//                 {/* Shop Dropdown */}
//                 <FormControl fullWidth sx={{ mb: 2 }}>
//                   <InputLabel>Select Pickup Location</InputLabel>
//                   <Select
//                     value={shop}
//                     onChange={handleShopChange}
//                     label="Upload Bulk Orders"
//                   >
//                     <MenuItem value="Yedeshwari mobile shop Neknoor">
//                       Yedeshwari mobile shop Neknoor
//                     </MenuItem>
//                     <MenuItem value="Another Shop">Another Shop</MenuItem>
//                   </Select>
//                 </FormControl>

//                 {/* File Upload */}
//                 <FormControl fullWidth sx={{ mb: 2 }}>
//                   <Typography
//                     variant="body2"
//                     sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
//                   >
//                     Upload Bulk Order File
//                   </Typography>

//                   <Grid container spacing={0}>
//                     <Grid item xs={12} sm="auto">
//                       <Button
//                         variant="outlined"
//                         component="label"
//                         fullWidth={isMobile}
//                         sx={{
//                           borderRadius: isMobile ? "6px" : "4px 0 0 4px",
//                           textTransform: "none",
//                           minWidth: isMobile ? "100%" : 110,
//                         }}
//                       >
//                         Choose file
//                         <input type="file" hidden onChange={handleFileChange} />
//                       </Button>
//                     </Grid>
//                     <Grid item xs>
//                       {fileName && (
//                         <TextField
//                           value={fileName}
//                           InputProps={{ readOnly: true }}
//                           fullWidth
//                           sx={{
//                             mt: isMobile ? 1 : 0,
//                             "& .MuiInputBase-input": {
//                               bgcolor: "white",
//                               borderRadius: isMobile ? "6px" : "0 4px 4px 0",
//                             },
//                           }}
//                         />
//                       )}
//                     </Grid>
//                   </Grid>
//                 </FormControl>

//                 {/* Upload Button */}
//                 <Box textAlign="center">
//                   <Button
//                     variant="contained"
//                     fullWidth={isMobile}
//                     sx={{
//                       background: "linear-gradient(to right, #43a047, #66bb6a)",
//                       color: "white",
//                       px: isMobile ? 3 : 6,
//                       py: isMobile ? 1 : 1.5,
//                       borderRadius: "6px",
//                       fontWeight: "bold",
//                       fontSize: isMobile ? "0.9rem" : "1rem",
//                       "&:hover": {
//                         background: "linear-gradient(to right, #388e3c, #43a047)",
//                       },
//                     }}
//                   >
//                     Upload
//                   </Button>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         {/* Instructions Section */}
//         <Grid item xs={12} md={4}>
//           <Card sx={{ p: 2 }}>
//             <Typography
//               variant="subtitle1"
//               fontWeight="bold"
//               sx={{ display: "flex", alignItems: "center", mb: 1 }}
//             >
//               <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Instructions
//             </Typography>
//             <Typography variant="body2" sx={{ mb: 2 }}>
//               1. Download XLSX Template <br />
//               Download template & Fill rows with shipment data
//             </Typography>
//             <Button variant="outlined" fullWidth>
//               Download Template
//             </Button>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Glossary Table */}
//       <Card sx={{ mt: 4 }}>
//         <CardContent>
//           <Typography
//             variant="subtitle1"
//             fontWeight="bold"
//             sx={{ display: "flex", alignItems: "center", mb: 2 }}
//           >
//             <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Glossary
//           </Typography>

//           {/* Responsive Table */}
//           <Box sx={{ overflowX: "auto" }}>
//             <Table size={isMobile ? "small" : "medium"}>
//               <TableHead>
//                 <TableRow>
//                   <TableCell sx={{ fontWeight: "bold" }}>TITLE</TableCell>
//                   <TableCell sx={{ fontWeight: "bold" }}>MANDATORY</TableCell>
//                   <TableCell sx={{ fontWeight: "bold" }}>DESCRIPTION</TableCell>
//                   <TableCell sx={{ fontWeight: "bold" }}>SAMPLE</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {glossaryData.map((row, index) => (
//                   <TableRow key={index}>
//                     <TableCell>
//                       <Typography variant="body2" fontWeight="bold">
//                         {row.title}
//                       </Typography>
//                     </TableCell>
//                     <TableCell>
//                       {row.mandatory === "Yes" ? (
//                         <Chip label="Yes" color="success" size="small" sx={{ mr: 1 }} />
//                       ) : (
//                         <Chip label="No" color="default" size="small" sx={{ mr: 1 }} />
//                       )}
//                       {row.note && (
//                         <Typography variant="caption" color="text.secondary">
//                           {row.note}
//                         </Typography>
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       <Typography variant="body2">{row.description}</Typography>
//                     </TableCell>
//                     <TableCell>
//                       <Typography variant="body2" fontWeight="bold">
//                         {row.sample}
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </Box>

//           <Box sx={{ textAlign: "center", mt: 2 }}>
//             <Typography
//               variant="body2"
//               sx={{ color: "blue", cursor: "pointer" }}
//             >
//               Load More
//             </Typography>
//           </Box>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// }



import React, { useState } from "react";
import {
  Box, Typography, Button, Grid, Card, CardContent, Table, TableHead,
  TableRow, TableCell, TableBody, Chip, FormControl, Select, InputLabel,
  MenuItem, TextField
} from "@mui/material";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";

export default function BulkUploadShipmentsB2B() {
  const glossaryData = [
    { title: "Waybill", mandatory: "Yes", description: "Tracking ID of the shipment", sample: "17837910002505", note: "(if reference no. is not given)" },
    { title: "Reference No", mandatory: "Yes", description: "Unique number for easy identification", sample: "SO1191", note: "(if waybill no. is not given)" },
    { title: "Packaging Type", mandatory: "No", description: "Plastic Cover/Flyer or Cardboard Box", sample: "box/flyer (case sensitive)" },
    { title: "Consignee Name", mandatory: "Yes", description: "Full name of the Consignee", sample: "James Albert" },
    { title: "City", mandatory: "No", description: "City of the Consignee", sample: "Kochi" },
  ];

  const [shop, setShop] = useState("Yedeshwari mobile shop Neknoor");
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  // const handleFileChange = (e) => {
  //   setSelectedFile(e.target.files[0]); // store the selected file
  // };

  const handleShopChange = (event) => {
    setShop(event.target.value);
  };

  const handleFileChange = (event) => {
    setFileName(event.target.files[0]?.name || "");
  };

  const handleUpload = () => {

  }


  const handleDownloadTemplate = () => {
    // Define headers
    const headers = [
      "Deliver Area Pincode",
      "Weight (Kg)",
      "Qty",
      "Length",
      "Width",
      "Height",
      "Prepaid",
      "COD",
      "Order ID Number",
      "Pickup Point",
      "Delivery type",
      "Seller name",
      "Seller Address",
      "Seller GSTIN",
      "Seller mobile number",
      "Business Name",
      "Invoice number",
      "Ewaybill number",
      "Product Details",
      "Product price",
      "HSN Code",
      "SGST",
      "CGST",
      "Consignee GSTIN",
      "Customer name",
      "Phone number",
      "Alternet Phone number",
      "Email Address",
      "Address",
      "City",
      "State"
    ];

    // Create worksheet with headers
    const worksheet = XLSX.utils.aoa_to_sheet([headers]);

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Template");

    // Generate XLSX file
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    // Save file
    const fileData = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(fileData, "ShipmentTemplate.xlsx");
  };
  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, fontFamily: "Arial" }}>
      {/* Header */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Bulk Upload Shipments
      </Typography>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Bulk Upload Shipments
      </Typography>

      <Grid container spacing={3}>
        {/* Upload Section */}
        <Grid item xs={12} md={8} lg={8}>
          <Card sx={{ border: "1px solid #b388ff", borderRadius: "12px", boxShadow: "none" }}>
            <CardContent>

              {/* Shop Dropdown */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Select Pickup Location</InputLabel>
                <Select value={shop} onChange={handleShopChange}>
                  <MenuItem value="Yedeshwari mobile shop Neknoor">Yedeshwari mobile shop Neknoor</MenuItem>
                  <MenuItem value="Another Shop">Another Shop</MenuItem>
                </Select>
              </FormControl>

              {/* File Upload */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
                >
                  Upload Bulk Order File
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    gap: 1,
                    flexDirection: { xs: "column", sm: "row" }, // stack on mobile, row on sm+
                  }}
                >
                  {/* Choose File Button */}
                  <Button
                    variant="outlined"
                    component="label"
                    sx={{
                      textTransform: "none",
                      borderRadius: { xs: "6px", sm: "4px 0 0 4px" }, // rounded corners
                      flex: 1,
                    }}
                  >
                    Choose file
                    <input type="file" hidden onChange={handleFileChange} />
                  </Button>

                  {/* Upload Button */}
                  <Button
                    variant="contained"
                    sx={{
                      // background: "linear-gradient(to right, #43a047, #66bb6a)",
                      color: "white",
                      borderRadius: { xs: "6px", sm: "0 4px 4px 0" },
                      fontWeight: "bold",
                      flex: 1,
                      "&:hover": {
                        background: "linear-gradient(to right, #388e3c, #43a047)",
                      },
                    }}
                    onClick={handleUpload}
                  >
                    Upload
                  </Button>
                </Box>
              </FormControl>

            </CardContent>
          </Card>
        </Grid>

        {/* Instructions Section */}
        <Grid item xs={12} md={4} lg={4}>
          <Card sx={{ p: 2 }}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              sx={{ display: "flex", alignItems: "center", mb: 1 }}
            >
              <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Instructions
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              1. Download XLSX Template <br />
              Fill rows with shipment data
            </Typography>
            <Button variant="outlined" fullWidth onClick={handleDownloadTemplate}>
              Download Template
            </Button>
          </Card>
        </Grid>
      </Grid>

      {/* Glossary Table */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            sx={{ display: "flex", alignItems: "center", mb: 2 }}
          >
            <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Glossary
          </Typography>
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold" }}>TITLE</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>MANDATORY</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>DESCRIPTION</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>SAMPLE</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {glossaryData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {row.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {row.mandatory === "Yes" ? (
                        <Chip label="Yes" color="success" size="small" sx={{ mr: 1 }} />
                      ) : (
                        <Chip label="No" color="default" size="small" sx={{ mr: 1 }} />
                      )}
                      {row.note && (
                        <Typography variant="caption" color="text.secondary">
                          {row.note}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{row.description}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {row.sample}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

