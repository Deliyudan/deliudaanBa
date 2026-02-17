// import React, { useState, useEffect } from "react";
// import {
//     Box, Typography, Button, Chip, TextField,
//     Divider, Paper, IconButton, Link, Checkbox, FormControlLabel,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";

// export default function RaiseTicket({ onClose }) {
//     const [selectedCategory, setSelectedCategory] = useState(null);
//     const [selectedSubCategory, setSelectedSubCategory] = useState(null);
//     const [awbNumbers, setAwbNumbers] = useState("");
//     const [showCCInput, setShowCCInput] = useState(false);
//     const [ccEmails, setCcEmails] = useState([]);
//     const [ccInputValue, setCcInputValue] = useState("");

//     const categories = [
//         "Protect VAS",
//         "Channel integration",
//         "Behaviour complaint against staff",
//         "Tech Support",
//         "Account",
//     ];

//     const subCategories = [
//         "Reattempt or Delay in delivery / consignee pickup",
//         "Delay in delivery to seller/merchant (DTO/RTO)",
//     ];

//     const handleReset = () => {
//         setSelectedCategory(null);
//         setSelectedSubCategory(null);
//         setAwbNumbers("");
//         setCcEmails([]);
//         setCcInputValue("");
//     };

//     const handleAddCC = (e) => {
//         if (e.key === "Enter" && ccInputValue.trim() !== "") {
//             e.preventDefault();
//             if (!ccEmails.includes(ccInputValue.trim())) {
//                 setCcEmails([...ccEmails, ccInputValue.trim()]);
//             }
//             setCcInputValue("");
//         }
//     };

//     const handleDeleteCC = (email) => {
//         setCcEmails(ccEmails.filter((cc) => cc !== email));
//     };

//     // Utility function to format date
//     const formatDateTime = (date) => {
//         return new Intl.DateTimeFormat("en-GB", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//             hour: "numeric",
//             minute: "2-digit",
//             hour12: true,
//         }).format(date);
//     };

//     const [currentTime, setCurrentTime] = useState(formatDateTime(new Date()));

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentTime(formatDateTime(new Date()));
//         }, currentTime); // update every 1 min
//         return () => clearInterval(timer);
//     }, []);

//     return (
//         <Paper
//             sx={{
//                 maxWidth: 500,
//                 borderRadius: "12px",
//                 boxShadow: 3,
//                 height: "80vh",
//                 display: "flex",
//                 flexDirection: "column",
//             }}
//         >
//             {/* Fixed Header */}
//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     p: 2,
//                     borderBottom: "1px solid #eee",
//                 }}
//             >
//                 <Typography variant="h6" fontWeight="600">
//                     Raise a ticket
//                 </Typography>
//                 <IconButton size="small" onClick={onClose}>
//                     <CloseIcon />
//                 </IconButton>
//             </Box>

//             {/* Scrollable Content */}
//             <Box
//                 sx={{
//                     flex: 1,
//                     overflowY: "auto",
//                     p: 2,
//                 }}
//             >
//                 {/* Categories */}
//                 <Box mb={2}>
//                     {categories.map((cat, i) => (
//                         <Chip
//                             key={i}
//                             label={cat}
//                             clickable
//                             onClick={() => setSelectedCategory(cat)}
//                             sx={{
//                                 mr: 1,
//                                 mb: 1,
//                                 background:
//                                     selectedCategory === cat ? "#111" : "rgba(0,0,0,0.05)",
//                                 color: selectedCategory === cat ? "#fff" : "#000",
//                                 fontWeight: 500,
//                             }}
//                         />
//                     ))}
//                     <Typography variant="caption" display="block" color="text.secondary" mt={1}>
//                         {currentTime}
//                     </Typography>
//                 </Box>

//                 {/* Subcategory */}
//                 {selectedCategory && (
//                     <Box mb={2}>
//                         <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                             Select a subcategory
//                         </Typography>
//                         {subCategories.map((sub, i) => (
//                             <Chip
//                                 key={i}
//                                 label={sub}
//                                 clickable
//                                 onClick={() => setSelectedSubCategory(sub)}
//                                 sx={{
//                                     mr: 1,
//                                     mb: 1,
//                                     background:
//                                         selectedSubCategory === sub
//                                             ? "#111"
//                                             : "rgba(0,0,0,0.05)",
//                                     color: selectedSubCategory === sub ? "#fff" : "#000",
//                                     fontWeight: 500,
//                                 }}
//                             />
//                         ))}
//                         <Typography variant="caption" display="block" color="text.secondary" mt={1}>
//                             {currentTime}
//                         </Typography>
//                     </Box>
//                 )}

//                 {/* AWB input */}
//                 {selectedSubCategory && (
//                     <Box mb={2}>
//                         <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                             Enter the relevant AWB number(s). You can also upload the AWB list
//                         </Typography>
//                         <TextField
//                             fullWidth
//                             placeholder="Enter AWBs separated by commas"
//                             value={awbNumbers}
//                             onChange={(e) => setAwbNumbers(e.target.value)}
//                             size="small"
//                             sx={{ mb: 1 }}
//                         />

//                         <Box
//                             sx={{
//                                 display: "flex",
//                                 justifyContent: "space-between",
//                                 alignItems: "center",
//                                 mb: 2,
//                                 flexWrap: "wrap",
//                                 gap: 1,
//                             }}
//                         >
//                             <Button
//                                 variant="outlined"
//                                 size="small"
//                                 component="label"
//                                 sx={{
//                                     borderRadius: "8px",
//                                     textTransform: "none",
//                                 }}
//                             >
//                                 Upload AWB List
//                                 <input type="file" hidden />
//                             </Button>
//                             <Typography variant="caption" color="text.secondary">
//                                 To upload a CSV file,{" "}
//                                 <Link href="#" underline="hover">
//                                     follow this format
//                                 </Link>
//                                 <br />
//                                 Max AWBs allowed: 500 (for CSV)
//                                 <br />
//                                 Max file size: 2MB
//                             </Typography>
//                             <Button
//                                 variant="contained"
//                                 sx={{
//                                     background: "#111",
//                                     borderRadius: "8px",
//                                     textTransform: "none",
//                                 }}
//                             >
//                                 Proceed
//                             </Button>
//                         </Box>
//                         <Typography variant="caption" display="block" color="text.secondary" mt={1}>
//                             {currentTime}
//                         </Typography>
//                     </Box>
//                 )}

//                 <Divider sx={{ my: 2 }} />

//                 {/* CC Emails input */}
//                 {showCCInput && (
//                     <Box mb={2}>
//                         <Typography variant="body2" fontWeight="500" mb={1}>
//                             Please add a list of emails you want to share as CC
//                         </Typography>

//                         <Box
//                             sx={{
//                                 display: "flex",
//                                 flexWrap: "wrap",
//                                 alignItems: "center",
//                                 gap: 1,
//                                 px: 1,
//                                 py: 0.5,
//                                 border: "1px solid #ccc",
//                                 borderRadius: "8px",
//                                 minHeight: 40,
//                                 "&:focus-within": {
//                                     borderColor: "#1976d2",
//                                 },
//                             }}
//                         >
//                             {ccEmails.map((email, i) => (
//                                 <Chip
//                                     key={i}
//                                     label={email}
//                                     onDelete={() => handleDeleteCC(email)}
//                                     sx={{
//                                         height: 28,
//                                         "& .MuiChip-label": { fontSize: "0.85rem" },
//                                     }}
//                                 />
//                             ))}

//                             <input
//                                 type="text"
//                                 placeholder="Enter emails for CC (Separated by commas)"
//                                 value={ccInputValue}
//                                 onChange={(e) => setCcInputValue(e.target.value)}
//                                 onKeyDown={(e) => {
//                                     if ((e.key === "Enter" || e.key === ",") && ccInputValue.trim() !== "") {
//                                         e.preventDefault();
//                                         const newEmail = ccInputValue.trim().replace(/,$/, "");
//                                         if (!ccEmails.includes(newEmail)) {
//                                             setCcEmails([...ccEmails, newEmail]);
//                                         }
//                                         setCcInputValue("");
//                                     }
//                                 }}
//                                 style={{
//                                     flex: 1,
//                                     minWidth: 150,
//                                     border: "none",
//                                     outline: "none",
//                                     fontSize: "0.9rem",
//                                     padding: "6px 4px",
//                                 }}
//                             />
//                         </Box>
//                     </Box>
//                 )}

//             </Box>

//             {/* Fixed Footer */}
//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     borderTop: "1px solid #eee",
//                     p: 2,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                 }}
//             >
//                 <FormControlLabel
//                     control={<Checkbox defaultChecked />}
//                     label={<Typography variant="body2">Email notifications</Typography>}
//                 />
//                 <Box>
//                     <Button
//                         variant="text"
//                         sx={{ textTransform: "none", mr: 2, color: "#1976d2" }}
//                         onClick={() => setShowCCInput(true)}
//                     >
//                         Add more CC emails
//                     </Button>
//                     <Button
//                         variant="text"
//                         sx={{ textTransform: "none", color: "#1976d2" }}
//                         onClick={handleReset}
//                     >
//                         Reset Categories
//                     </Button>
//                 </Box>
//             </Box>
//         </Paper>
//     );
// }


// import React, { useState, useEffect } from "react";
// import {
//     Box, Typography, Button, Chip, TextField,
//     Divider, Paper, IconButton, Checkbox, FormControlLabel,
//     Alert, CircularProgress, MenuItem, Select, InputLabel, FormControl
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     createTicket,
//     selectCreating,
//     selectTicketError,
//     clearError
// } from "../../api/support/supportTicketSlice";

// export default function RaiseTicket({ onClose, onSuccess }) {
//     const dispatch = useDispatch();
//     const creating = useSelector(selectCreating);
//     const error = useSelector(selectTicketError);
    
//     const [formData, setFormData] = useState({
//         category: "",
//         subCategory: "",
//         type: "Complaint",
//         description: "",
//         awb: "",
//         ccEmails: []
//     });
    
//     const [ccInputValue, setCcInputValue] = useState("");
//     const [ccEmails, setCcEmails] = useState([]);
//     const [showCCInput, setShowCCInput] = useState(false);
//     const [emailNotifications, setEmailNotifications] = useState(true);

//     const categories = [
//         "Delivery Issue",
//         "Tech Support",
//         "Account",
//         "Payment",
//         "Other"
//     ];

//     const subCategories = {
//         "Delivery Issue": ["Delayed Delivery", "Damaged Goods", "Lost Package", "Wrong Address"],
//         "Tech Support": ["API Integration", "Website Issue", "Mobile App", "Dashboard Problem"],
//         "Account": ["Account Activation", "Password Reset", "Profile Update", "Account Closure"],
//         "Payment": ["Refund Issue", "Payment Failed", "Billing Error", "Invoice Request"],
//         "Other": ["General Inquiry", "Feedback", "Suggestion", "Complaint"]
//     };

//     const types = ["Complaint", "Inquiry", "Request", "Feedback"];

//     useEffect(() => {
//         if (error) {
//             const timer = setTimeout(() => {
//                 dispatch(clearError());
//             }, 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [error, dispatch]);

//     const handleReset = () => {
//         setFormData({
//             category: "",
//             subCategory: "",
//             type: "Complaint",
//             description: "",
//             awb: "",
//             ccEmails: []
//         });
//         setCcEmails([]);
//         setCcInputValue("");
//         setShowCCInput(false);
//     };

//     const handleAddCC = (e) => {
//         if ((e.key === "Enter" || e.key === ",") && ccInputValue.trim() !== "") {
//             e.preventDefault();
//             const email = ccInputValue.trim().replace(/,$/, "");
//             if (validateEmail(email) && !ccEmails.includes(email)) {
//                 setCcEmails([...ccEmails, email]);
//             }
//             setCcInputValue("");
//         }
//     };

//     const handleDeleteCC = (email) => {
//         setCcEmails(ccEmails.filter((cc) => cc !== email));
//     };

//     const validateEmail = (email) => {
//         const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         return re.test(email);
//     };

//     const handleSubmit = async () => {
//         if (!formData.category) {
//             alert("Please select a category");
//             return;
//         }
//         if (!formData.subCategory) {
//             alert("Please select a sub-category");
//             return;
//         }
//         if (!formData.description.trim()) {
//             alert("Please enter a description");
//             return;
//         }

//         // Prepare ticket data according to your API documentation
//         const ticketData = {
//             category: formData.category,
//             subCategory: formData.subCategory,
//             type: formData.type,
//             description: formData.description,
//             awb: formData.awb,
//             // Remove ccEmails and emailNotifications if not in your schema
//             // ccEmails: ccEmails,
//             // emailNotifications: emailNotifications
//         };

//         try {
//             const result = await dispatch(createTicket(ticketData));
//             if (result.meta.requestStatus === 'fulfilled') {
//                 onSuccess();
//             }
//         } catch (err) {
//             console.error("Failed to create ticket:", err);
//         }
//     };

//     const handleCategoryChange = (category) => {
//         setFormData({
//             ...formData,
//             category,
//             subCategory: ""
//         });
//     };

//     return (
//         <Paper
//             sx={{
//                 maxWidth: 500,
//                 borderRadius: "12px",
//                 boxShadow: 3,
//                 height: "80vh",
//                 display: "flex",
//                 flexDirection: "column",
//             }}
//         >
//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     p: 2,
//                     borderBottom: "1px solid #eee",
//                 }}
//             >
//                 <Typography variant="h6" fontWeight="600">
//                     Raise a ticket
//                 </Typography>
//                 <IconButton size="small" onClick={onClose} disabled={creating}>
//                     <CloseIcon />
//                 </IconButton>
//             </Box>

//             <Box
//                 sx={{
//                     flex: 1,
//                     overflowY: "auto",
//                     p: 2,
//                 }}
//             >
//                 {error && (
//                     <Alert severity="error" sx={{ mb: 2 }}>
//                         {typeof error === 'string' ? error : JSON.stringify(error)}
//                     </Alert>
//                 )}

//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Type
//                     </Typography>
//                     <FormControl fullWidth size="small">
//                         <Select
//                             value={formData.type}
//                             onChange={(e) => setFormData({ ...formData, type: e.target.value })}
//                         >
//                             {types.map((type, i) => (
//                                 <MenuItem key={i} value={type}>{type}</MenuItem>
//                             ))}
//                         </Select>
//                     </FormControl>
//                 </Box>

//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Select Category
//                     </Typography>
//                     {categories.map((cat, i) => (
//                         <Chip
//                             key={i}
//                             label={cat}
//                             clickable
//                             onClick={() => handleCategoryChange(cat)}
//                             sx={{
//                                 mr: 1,
//                                 mb: 1,
//                                 background: formData.category === cat ? "#111" : "rgba(0,0,0,0.05)",
//                                 color: formData.category === cat ? "#fff" : "#000",
//                                 fontWeight: 500,
//                             }}
//                         />
//                     ))}
//                 </Box>

//                 {formData.category && (
//                     <Box mb={2}>
//                         <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                             Select Subcategory
//                         </Typography>
//                         {(subCategories[formData.category] || []).map((sub, i) => (
//                             <Chip
//                                 key={i}
//                                 label={sub}
//                                 clickable
//                                 onClick={() => setFormData({ ...formData, subCategory: sub })}
//                                 sx={{
//                                     mr: 1,
//                                     mb: 1,
//                                     background: formData.subCategory === sub ? "#111" : "rgba(0,0,0,0.05)",
//                                     color: formData.subCategory === sub ? "#fff" : "#000",
//                                     fontWeight: 500,
//                                 }}
//                             />
//                         ))}
//                     </Box>
//                 )}

//                 {formData.subCategory && (
//                     <Box mb={2}>
//                         <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                             AWB Number (Optional)
//                         </Typography>
//                         <TextField
//                             fullWidth
//                             placeholder="Enter AWB number"
//                             value={formData.awb}
//                             onChange={(e) => setFormData({ ...formData, awb: e.target.value })}
//                             size="small"
//                             sx={{ mb: 1 }}
//                         />
//                     </Box>
//                 )}

//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Description *
//                     </Typography>
//                     <TextField
//                         fullWidth
//                         multiline
//                         rows={4}
//                         placeholder="Describe your issue in detail..."
//                         value={formData.description}
//                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                         size="small"
//                     />
//                 </Box>

//                 <Divider sx={{ my: 2 }} />

//                 {showCCInput && (
//                     <Box mb={2}>
//                         <Typography variant="body2" fontWeight="500" mb={1}>
//                             CC Emails (Optional)
//                         </Typography>
//                         <Box
//                             sx={{
//                                 display: "flex",
//                                 flexWrap: "wrap",
//                                 alignItems: "center",
//                                 gap: 1,
//                                 px: 1,
//                                 py: 0.5,
//                                 border: "1px solid #ccc",
//                                 borderRadius: "8px",
//                                 minHeight: 40,
//                                 "&:focus-within": {
//                                     borderColor: "#1976d2",
//                                 },
//                             }}
//                         >
//                             {ccEmails.map((email, i) => (
//                                 <Chip
//                                     key={i}
//                                     label={email}
//                                     onDelete={() => handleDeleteCC(email)}
//                                     sx={{
//                                         height: 28,
//                                         "& .MuiChip-label": { fontSize: "0.85rem" },
//                                     }}
//                                 />
//                             ))}

//                             <input
//                                 type="text"
//                                 placeholder="Enter email addresses (separated by commas)"
//                                 value={ccInputValue}
//                                 onChange={(e) => setCcInputValue(e.target.value)}
//                                 onKeyDown={handleAddCC}
//                                 style={{
//                                     flex: 1,
//                                     minWidth: 150,
//                                     border: "none",
//                                     outline: "none",
//                                     fontSize: "0.9rem",
//                                     padding: "6px 4px",
//                                 }}
//                             />
//                         </Box>
//                         <Typography variant="caption" color="text.secondary" mt={1}>
//                             Press Enter or comma to add email
//                         </Typography>
//                     </Box>
//                 )}
//             </Box>

//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     borderTop: "1px solid #eee",
//                     p: 2,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                 }}
//             >
//                 <FormControlLabel
//                     control={
//                         <Checkbox 
//                             checked={emailNotifications}
//                             onChange={(e) => setEmailNotifications(e.target.checked)}
//                         />
//                     }
//                     label={<Typography variant="body2">Email notifications</Typography>}
//                 />
//                 <Box display="flex" gap={1}>
//                     <Button
//                         variant="outlined"
//                         sx={{ textTransform: "none" }}
//                         onClick={handleReset}
//                         disabled={creating}
//                     >
//                         Reset
//                     </Button>
//                     <Button
//                         variant="text"
//                         sx={{ textTransform: "none", color: "#1976d2" }}
//                         onClick={() => setShowCCInput(true)}
//                         disabled={showCCInput || creating}
//                     >
//                         Add CC emails
//                     </Button>
//                     <Button
//                         variant="contained"
//                         sx={{
//                             background: "#111",
//                             borderRadius: "8px",
//                             textTransform: "none",
//                             minWidth: 100
//                         }}
//                         onClick={handleSubmit}
//                         disabled={creating || !formData.description.trim()}
//                     >
//                         {creating ? <CircularProgress size={24} /> : "Submit Ticket"}
//                     </Button>
//                 </Box>
//             </Box>
//         </Paper>
//     );
// }

// import React, { useState, useEffect } from "react";
// import {
//     Box, Typography, Button, Chip, TextField,
//     Divider, Paper, IconButton, Checkbox, FormControlLabel,
//     Alert, CircularProgress, MenuItem, Select, FormControl
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     createTicket,
//     selectCreating,
//     selectTicketError,
//     clearError
// } from "../../api/support/supportTicketSlice";
// import {
//     fetchCategories,
//     selectCategories,
//     selectCategoryLoading,
//     selectCategoryError
// } from "../../api/support/categorySlice";

// export default function RaiseTicket({ onClose, onSuccess }) {
//     const dispatch = useDispatch();
//     const creating = useSelector(selectCreating);
//     const ticketError = useSelector(selectTicketError);
    
//     // Category slice से data लें
//     const categories = useSelector(selectCategories);
//     const categoryLoading = useSelector(selectCategoryLoading);
//     const categoryError = useSelector(selectCategoryError);
    
//     const [formData, setFormData] = useState({
//         category_id: "",
//         category_name: "",
//         ticket_type: "domestic", // Default ticket_type
//         subCategory: "",
//         type: "Complaint",
//         description: "",
//         awb: "",
//         ccEmails: []
//     });
    
//     const [ccInputValue, setCcInputValue] = useState("");
//     const [ccEmails, setCcEmails] = useState([]);
//     const [showCCInput, setShowCCInput] = useState(false);
//     const [emailNotifications, setEmailNotifications] = useState(true);

//     // Debug logging
//     useEffect(() => {
//         console.log("Categories in component:", categories);
//         console.log("Is array?", Array.isArray(categories));
//         if (categories) {
//             console.log("Categories keys:", Object.keys(categories));
//         }
//     }, [categories]);

//     const types = ["Complaint", "Inquiry", "Request", "Feedback"];

//     useEffect(() => {
//         // Categories fetch करें
//         dispatch(fetchCategories());
//     }, [dispatch]);

//     useEffect(() => {
//         if (ticketError) {
//             const timer = setTimeout(() => {
//                 dispatch(clearError());
//             }, 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [ticketError, dispatch]);

//     const handleReset = () => {
//         setFormData({
//             category_id: "",
//             category_name: "",
//             ticket_type: "domestic",
//             subCategory: "",
//             type: "Complaint",
//             description: "",
//             awb: "",
//             ccEmails: []
//         });
//         setCcEmails([]);
//         setCcInputValue("");
//         setShowCCInput(false);
//     };

//     const handleAddCC = (e) => {
//         if ((e.key === "Enter" || e.key === ",") && ccInputValue.trim() !== "") {
//             e.preventDefault();
//             const email = ccInputValue.trim().replace(/,$/, "");
//             if (validateEmail(email) && !ccEmails.includes(email)) {
//                 setCcEmails([...ccEmails, email]);
//             }
//             setCcInputValue("");
//         }
//     };

//     const handleDeleteCC = (email) => {
//         setCcEmails(ccEmails.filter((cc) => cc !== email));
//     };

//     const validateEmail = (email) => {
//         const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         return re.test(email);
//     };

//     const handleSubmit = async () => {
//         if (!formData.category_id) {
//             alert("Please select a category");
//             return;
//         }
//         if (!formData.description.trim()) {
//             alert("Please enter a description");
//             return;
//         }

//         // Prepare ticket data
//         const ticketData = {
//             category_id: formData.category_id,
//             category_name: formData.category_name,
//             ticket_type: formData.ticket_type,
//             type: formData.type,
//             description: formData.description,
//             awb: formData.awb || undefined, // Send undefined instead of empty string
//         };

//         // Remove undefined values
//         Object.keys(ticketData).forEach(key => {
//             if (ticketData[key] === undefined || ticketData[key] === "") {
//                 delete ticketData[key];
//             }
//         });

//         try {
//             const result = await dispatch(createTicket(ticketData));
//             if (result.meta.requestStatus === 'fulfilled') {
//                 onSuccess();
//             }
//         } catch (err) {
//             console.error("Failed to create ticket:", err);
//         }
//     };

//     const handleCategoryChange = (category) => {
//         setFormData({
//             ...formData,
//             category_id: category._id, // API में _id है
//             category_name: category.category_name,
//             ticket_type: category.ticket_type, // category से ticket_type लें
//             subCategory: ""
//         });
//     };

//     // Safe access to categories array
//     const categoriesArray = Array.isArray(categories) ? categories : [];

//     // Loading state
//     if (categoryLoading) {
//         return (
//             <Paper sx={{ maxWidth: 500, p: 3, textAlign: 'center' }}>
//                 <CircularProgress />
//                 <Typography sx={{ mt: 2 }}>Loading categories...</Typography>
//             </Paper>
//         );
//     }

//     // Error state
//     if (categoryError) {
//         return (
//             <Paper sx={{ maxWidth: 500, p: 3, textAlign: 'center' }}>
//                 <Alert severity="error" sx={{ mb: 2 }}>
//                     Failed to load categories: {categoryError}
//                 </Alert>
//                 <Button 
//                     variant="contained" 
//                     onClick={() => dispatch(fetchCategories())}
//                 >
//                     Retry
//                 </Button>
//             </Paper>
//         );
//     }

//     return (
//         <Paper
//             sx={{
//                 maxWidth: 500,
//                 borderRadius: "12px",
//                 boxShadow: 3,
//                 height: "80vh",
//                 display: "flex",
//                 flexDirection: "column",
//             }}
//         >
//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     p: 2,
//                     borderBottom: "1px solid #eee",
//                 }}
//             >
//                 <Typography variant="h6" fontWeight="600">
//                     Raise a ticket
//                 </Typography>
//                 <IconButton size="small" onClick={onClose} disabled={creating}>
//                     <CloseIcon />
//                 </IconButton>
//             </Box>

//             <Box
//                 sx={{
//                     flex: 1,
//                     overflowY: "auto",
//                     p: 2,
//                 }}
//             >
//                 {ticketError && (
//                     <Alert severity="error" sx={{ mb: 2 }}>
//                         {typeof ticketError === 'string' ? ticketError : JSON.stringify(ticketError)}
//                     </Alert>
//                 )}

//                 {/* Ticket Type */}
//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Ticket Type
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" mb={1}>
//                         Selected: {formData.ticket_type || "Not selected"}
//                     </Typography>
//                 </Box>

//                 {/* Ticket Category */}
//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Select Category
//                     </Typography>
//                     {categoriesArray.length === 0 ? (
//                         <Typography variant="body2" color="text.secondary">
//                             No categories available
//                         </Typography>
//                     ) : (
//                         categoriesArray.map((category) => (
//                             <Chip
//                                 key={category._id}
//                                 label={`${category.category_name} (${category.ticket_type})`}
//                                 clickable
//                                 onClick={() => handleCategoryChange(category)}
//                                 sx={{
//                                     mr: 1,
//                                     mb: 1,
//                                     background: formData.category_id === category._id ? "#111" : "rgba(0,0,0,0.05)",
//                                     color: formData.category_id === category._id ? "#fff" : "#000",
//                                     fontWeight: 500,
//                                 }}
//                             />
//                         ))
//                     )}
//                 </Box>

//                 {/* Issue Type */}
//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Issue Type
//                     </Typography>
//                     <FormControl fullWidth size="small">
//                         <Select
//                             value={formData.type}
//                             onChange={(e) => setFormData({ ...formData, type: e.target.value })}
//                         >
//                             {types.map((type, i) => (
//                                 <MenuItem key={i} value={type}>{type}</MenuItem>
//                             ))}
//                         </Select>
//                     </FormControl>
//                 </Box>

//                 {/* AWB Field */}
//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         AWB Number (Optional)
//                     </Typography>
//                     <TextField
//                         fullWidth
//                         placeholder="Enter AWB number"
//                         value={formData.awb}
//                         onChange={(e) => setFormData({ ...formData, awb: e.target.value })}
//                         size="small"
//                     />
//                 </Box>

//                 {/* Description */}
//                 <Box mb={2}>
//                     <Typography variant="subtitle2" fontWeight="600" mb={1}>
//                         Description *
//                     </Typography>
//                     <TextField
//                         fullWidth
//                         multiline
//                         rows={4}
//                         placeholder="Describe your issue in detail..."
//                         value={formData.description}
//                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                         size="small"
//                     />
//                 </Box>

//                 <Divider sx={{ my: 2 }} />

//                 {/* CC Emails */}
//                 {showCCInput && (
//                     <Box mb={2}>
//                         <Typography variant="body2" fontWeight="500" mb={1}>
//                             CC Emails (Optional)
//                         </Typography>
//                         <Box
//                             sx={{
//                                 display: "flex",
//                                 flexWrap: "wrap",
//                                 alignItems: "center",
//                                 gap: 1,
//                                 px: 1,
//                                 py: 0.5,
//                                 border: "1px solid #ccc",
//                                 borderRadius: "8px",
//                                 minHeight: 40,
//                                 "&:focus-within": {
//                                     borderColor: "#1976d2",
//                                 },
//                             }}
//                         >
//                             {ccEmails.map((email, i) => (
//                                 <Chip
//                                     key={i}
//                                     label={email}
//                                     onDelete={() => handleDeleteCC(email)}
//                                     sx={{
//                                         height: 28,
//                                         "& .MuiChip-label": { fontSize: "0.85rem" },
//                                     }}
//                                 />
//                             ))}

//                             <input
//                                 type="text"
//                                 placeholder="Enter email addresses (separated by commas)"
//                                 value={ccInputValue}
//                                 onChange={(e) => setCcInputValue(e.target.value)}
//                                 onKeyDown={handleAddCC}
//                                 style={{
//                                     flex: 1,
//                                     minWidth: 150,
//                                     border: "none",
//                                     outline: "none",
//                                     fontSize: "0.9rem",
//                                     padding: "6px 4px",
//                                 }}
//                             />
//                         </Box>
//                         <Typography variant="caption" color="text.secondary" mt={1}>
//                             Press Enter or comma to add email
//                         </Typography>
//                     </Box>
//                 )}
//             </Box>

//             {/* Footer */}
//             <Box
//                 sx={{
//                     flexShrink: 0,
//                     backgroundColor: "#fff",
//                     borderTop: "1px solid #eee",
//                     p: 2,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                 }}
//             >
//                 <FormControlLabel
//                     control={
//                         <Checkbox 
//                             checked={emailNotifications}
//                             onChange={(e) => setEmailNotifications(e.target.checked)}
//                         />
//                     }
//                     label={<Typography variant="body2">Email notifications</Typography>}
//                 />
//                 <Box display="flex" gap={1}>
//                     <Button
//                         variant="outlined"
//                         sx={{ textTransform: "none" }}
//                         onClick={handleReset}
//                         disabled={creating}
//                     >
//                         Reset
//                     </Button>
//                     <Button
//                         variant="text"
//                         sx={{ textTransform: "none", color: "#1976d2" }}
//                         onClick={() => setShowCCInput(true)}
//                         disabled={showCCInput || creating}
//                     >
//                         Add CC emails
//                     </Button>
//                     <Button
//                         variant="contained"
//                         sx={{
//                             background: "#111",
//                             borderRadius: "8px",
//                             textTransform: "none",
//                             minWidth: 100
//                         }}
//                         onClick={handleSubmit}
//                         disabled={creating || !formData.description.trim() || !formData.category_id}
//                     >
//                         {creating ? <CircularProgress size={24} /> : "Submit Ticket"}
//                     </Button>
//                 </Box>
//             </Box>
//         </Paper>
//     );
// }


import React, { useState, useEffect } from "react";
import {
    Box, Typography, Button, Chip, TextField,
    Divider, Paper, IconButton, Checkbox, FormControlLabel,
    Alert, CircularProgress, MenuItem, Select, FormControl
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
    createTicket,
    selectCreating,
    selectTicketError,
    clearError
} from "../../api/support/supportTicketSlice";
import {
    fetchCategories,
    fetchSubCategories,
    selectCategories,
    selectCategoryLoading,
    selectCategoryError,
    selectSubCategoriesForCategory,
    selectSubCategoriesLoading
} from "../../api/support/categorySlice";

export default function RaiseTicket({ onClose, onSuccess }) {
    const dispatch = useDispatch();
    const creating = useSelector(selectCreating);
    const ticketError = useSelector(selectTicketError);
    
    const [formData, setFormData] = useState({
        category_id: "",
        category_name: "",
        ticket_type: "domestic",
        subCategory: "",
        type: "Complaint",
        description: "",
        awb: "",
        ccEmails: []
    });
    
    const [ccInputValue, setCcInputValue] = useState("");
    const [ccEmails, setCcEmails] = useState([]);
    const [showCCInput, setShowCCInput] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [fieldTimestamps, setFieldTimestamps] = useState({
        category: null,
        subCategory: null,
        awb: null
    });
    const [awbList, setAwbList] = useState([]);
    const [currentAwbInput, setCurrentAwbInput] = useState("");
    const [showSubCategory, setShowSubCategory] = useState(false);
    const [showAwbSection, setShowAwbSection] = useState(false);

    const categories = useSelector(selectCategories);
    const categoryLoading = useSelector(selectCategoryLoading);
    const categoryError = useSelector(selectCategoryError);
    
    const subCategories = useSelector((state) => {
        return selectSubCategoriesForCategory(formData.category_id)(state);
    });
    const subCategoryLoading = useSelector(selectSubCategoriesLoading);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        if (ticketError) {
            const timer = setTimeout(() => {
                dispatch(clearError());
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [ticketError, dispatch]);

    useEffect(() => {
        if (formData.category_id) {
            dispatch(fetchSubCategories(formData.category_id));
        }
    }, [formData.category_id, dispatch]);

    const handleReset = () => {
        setFormData({
            category_id: "",
            category_name: "",
            ticket_type: "domestic",
            subCategory: "",
            type: "Complaint",
            description: "",
            awb: "",
            ccEmails: []
        });
        setCcEmails([]);
        setCcInputValue("");
        setShowCCInput(false);
        setFieldTimestamps({
            category: null,
            subCategory: null,
            awb: null
        });
        setAwbList([]);
        setCurrentAwbInput("");
        setShowSubCategory(false);
        setShowAwbSection(false);
    };

    const handleAddCC = (e) => {
        if ((e.key === "Enter" || e.key === ",") && ccInputValue.trim() !== "") {
            e.preventDefault();
            const email = ccInputValue.trim().replace(/,$/, "");
            if (validateEmail(email) && !ccEmails.includes(email)) {
                setCcEmails([...ccEmails, email]);
            }
            setCcInputValue("");
        }
    };

    const handleDeleteCC = (email) => {
        setCcEmails(ccEmails.filter((cc) => cc !== email));
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleSubmit = async () => {
        if (!formData.category_id) {
            alert("Please select a category");
            return;
        }
        if (!formData.description.trim()) {
            alert("Please enter a description");
            return;
        }

        const ticketData = {
            category_id: formData.category_id,
            category_name: formData.category_name,
            ticket_type: formData.ticket_type,
            type: formData.type,
            description: formData.description,
            awb: awbList.length > 0 ? awbList.join(", ") : undefined,
        };

        if (formData.subCategory) {
            ticketData.sub_category = formData.subCategory;
        }

        Object.keys(ticketData).forEach(key => {
            if (ticketData[key] === undefined || ticketData[key] === "") {
                delete ticketData[key];
            }
        });

        try {
            const result = await dispatch(createTicket(ticketData));
            if (result.meta.requestStatus === 'fulfilled') {
                onSuccess();
            }
        } catch (err) {
            console.error("Failed to create ticket:", err);
        }
    };

    const handleCategoryChange = (category) => {
        setFormData({
            ...formData,
            category_id: category._id,
            category_name: category.category_name,
            ticket_type: category.ticket_type,
            subCategory: "" // Reset sub-category when category changes
        });
        setFieldTimestamps({
            ...fieldTimestamps,
            category: new Date().toISOString()
        });
        setShowSubCategory(true); // Show sub-category section
        setShowAwbSection(false); // Hide AWB section until subcategory is selected
    };

    const handleSubCategoryChange = (subCategoryName) => {
        setFormData({
            ...formData,
            subCategory: subCategoryName
        });
        setFieldTimestamps({
            ...fieldTimestamps,
            subCategory: new Date().toISOString()
        });
        setShowAwbSection(true); // Show AWB section after subcategory is selected
    };

    const handleAwbInputChange = (e) => {
        setCurrentAwbInput(e.target.value);
    };

    const handleAwbKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const awbValue = currentAwbInput.trim();
            
            if (awbValue) {
                // Multiple AWBs separated by commas
                const awbs = awbValue.split(',').map(awb => awb.trim()).filter(awb => awb !== '');
                
                awbs.forEach(awb => {
                    if (!awbList.includes(awb)) {
                        setAwbList(prev => [...prev, awb]);
                    }
                });
                
                setCurrentAwbInput("");
                setFieldTimestamps({
                    ...fieldTimestamps,
                    awb: new Date().toISOString()
                });
            }
        }
    };

    const handleRemoveAwb = (awbToRemove) => {
        setAwbList(awbList.filter(awb => awb !== awbToRemove));
    };

    const formatDateTime = (timestamp) => {
        if (!timestamp) return "";
        const date = new Date(timestamp);
        return date.toLocaleString('en-US', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    const categoriesArray = Array.isArray(categories) ? categories : [];
    const subCategoriesArray = Array.isArray(subCategories) ? subCategories : [];

    if (categoryLoading) {
        return (
            <Paper sx={{ maxWidth: 500, p: 3, textAlign: 'center' }}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Loading categories...</Typography>
            </Paper>
        );
    }

    if (categoryError) {
        return (
            <Paper sx={{ maxWidth: 500, p: 3, textAlign: 'center' }}>
                <Alert severity="error" sx={{ mb: 2 }}>
                    Failed to load categories: {categoryError}
                </Alert>
                <Button 
                    variant="contained" 
                    onClick={() => dispatch(fetchCategories())}
                >
                    Retry
                </Button>
            </Paper>
        );
    }

    return (
        <Paper
            sx={{
                maxWidth: 500,
                borderRadius: "12px",
                boxShadow: 3,
                height: "80vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Box
                sx={{
                    flexShrink: 0,
                    backgroundColor: "#fff",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2,
                    borderBottom: "1px solid #eee",
                }}
            >
                <Typography variant="h6" fontWeight="600">
                    Raise a ticket
                </Typography>
                <IconButton size="small" onClick={onClose} disabled={creating}>
                    <CloseIcon />
                </IconButton>
            </Box>

            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    p: 2,
                }}
            >
                {ticketError && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {typeof ticketError === 'string' ? ticketError : JSON.stringify(ticketError)}
                    </Alert>
                )}

                <Box mb={2}>
                    <Typography variant="body1" fontWeight="600">
                        Help us understand your issue
                    </Typography>
                </Box>

                {/* Step 1: Ticket Category - Always Visible */}
                <Box mb={2}>
                    <Typography variant="subtitle2" fontWeight="600" mb={1}>
                        Select Category
                    </Typography>
                    {categoriesArray.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                            No categories available
                        </Typography>
                    ) : (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {categoriesArray.map((category) => (
                                <Chip
                                    key={category._id}
                                    label={`${category.category_name} (${category.ticket_type})`}
                                    clickable
                                    onClick={() => handleCategoryChange(category)}
                                    sx={{
                                        background: formData.category_id === category._id ? "#111" : "rgba(0,0,0,0.05)",
                                        color: formData.category_id === category._id ? "#fff" : "#000",
                                        fontWeight: 500,
                                        '&:hover': {
                                            backgroundColor: formData.category_id === category._id ? "#333" : "rgba(0,0,0,0.1)",
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    )}
                </Box>

                {/* Selected Category Info with Date-Time */}
                {formData.category_name && (
                    <Box mb={2} p={1.5} bgcolor="#f5f5f5" borderRadius={1}>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" fontWeight="500">
                                Selected: <strong>{formData.category_name}</strong>
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {formatDateTime(fieldTimestamps.category)}
                            </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                            Type: {formData.ticket_type}
                        </Typography>
                    </Box>
                )}

                {/* Step 2: Sub-category Selection - Only show after category is selected */}
                {showSubCategory && (
                    <Box mb={2}>
                        <Typography variant="subtitle2" fontWeight="600" mb={1}>
                            Select a subcategory
                        </Typography>
                        
                        {subCategoryLoading ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <CircularProgress size={20} />
                                <Typography variant="body2">Loading sub-categories...</Typography>
                            </Box>
                        ) : subCategoriesArray.length === 0 ? (
                            <Typography variant="body2" color="text.secondary">
                                No subcategories available for this category
                            </Typography>
                        ) : (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {subCategoriesArray.map((subCat) => (
                                    <Chip
                                        key={subCat._id}
                                        label={subCat.sub_category_name}
                                        clickable
                                        onClick={() => handleSubCategoryChange(subCat.sub_category_name)}
                                        sx={{
                                            background: formData.subCategory === subCat.sub_category_name ? "#111" : "rgba(0,0,0,0.05)",
                                            color: formData.subCategory === subCat.sub_category_name ? "#fff" : "#000",
                                            fontWeight: 500,
                                            '&:hover': {
                                                backgroundColor: formData.subCategory === subCat.sub_category_name ? "#333" : "rgba(0,0,0,0.1)",
                                            }
                                        }}
                                    />
                                ))}
                            </Box>
                        )}
                    </Box>
                )}

                {/* Selected Sub-category Info with Date-Time */}
                {formData.subCategory && (
                    <Box mb={2} p={1.5} bgcolor="#f5f5f5" borderRadius={1}>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" fontWeight="500">
                                Selected Subcategory: <strong>{formData.subCategory}</strong>
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {formatDateTime(fieldTimestamps.subCategory)}
                            </Typography>
                        </Box>
                    </Box>
                )}

               
                {/* Step 3: AWB Field - Only show after subcategory is selected */}
                {showAwbSection && (
                    <Box mb={2}>
                        <Typography variant="subtitle2" fontWeight="600" mb={1}>
                            Enter the relevant AWB number(s). You can also upload the AWB list
                        </Typography>
                        
                        {/* AWB Input Container */}
                        <Box
                            sx={{
                                border: "1px solid #ddd",
                                borderRadius: "8px",
                                overflow: "hidden",
                                mb: 2
                            }}
                        >
                            {/* Date-Time Display Row */}
                            {(awbList.length > 0 || currentAwbInput) && (
                                <Box
                                    sx={{
                                        backgroundColor: "#f5f5f5",
                                        padding: "8px 12px",
                                        borderBottom: "1px solid #ddd",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <Typography variant="caption" color="text.secondary">
                                        {formatDateTime(fieldTimestamps.awb)}
                                    </Typography>
                                </Box>
                            )}
                            
                            {/* AWB Input Field */}
                            <Box sx={{ p: 1.5 }}>
                                {/* Display AWB chips */}
                                {awbList.length > 0 && (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                                        {awbList.map((awb, index) => (
                                            <Chip
                                                key={index}
                                                label={awb}
                                                onDelete={() => handleRemoveAwb(awb)}
                                                sx={{
                                                    backgroundColor: "#f0f0f0",
                                                    '& .MuiChip-deleteIcon': {
                                                        color: "#666",
                                                        fontSize: "18px",
                                                        '&:hover': {
                                                            color: "#333"
                                                        }
                                                    }
                                                }}
                                            />
                                        ))}
                                    </Box>
                                )}
                                
                                {/* AWB Input */}
                                <TextField
                                    fullWidth
                                    placeholder="Enter AWBs separated by commas"
                                    value={currentAwbInput}
                                    onChange={handleAwbInputChange}
                                    onKeyDown={handleAwbKeyDown}
                                    size="small"
                                    variant="standard"
                                    InputProps={{
                                        disableUnderline: true,
                                    }}
                                    sx={{
                                        '& .MuiInputBase-input': {
                                            fontSize: '14px',
                                            padding: '2px 0'
                                        }
                                    }}
                                />
                            </Box>
                        </Box>
                        
                        {/* Upload AWB List Section */}
                        <Box mt={2}>
                            <Button
                                variant="outlined"
                                size="small"
                                sx={{
                                    textTransform: 'none',
                                    fontSize: '13px',
                                    mb: 1.5,
                                    borderColor: '#ddd',
                                    color: '#333',
                                    '&:hover': {
                                        borderColor: '#1976d2',
                                        backgroundColor: 'rgba(25, 118, 210, 0.04)'
                                    }
                                }}
                                onClick={() => {/* Handle file upload */}}
                            >
                                Upload AWB List
                            </Button>
                            
                            <Box sx={{ color: 'text.secondary', fontSize: '12px', lineHeight: 1.6 }}>
                                <Typography variant="caption" display="block">
                                    To upload a CSV file, follow this format
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Max AWBs allowed: 500 (for CSV)
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Max file size: 2MB
                                </Typography>
                            </Box>
                            
                            {/* Current Date Display */}
                            <Box mt={1.5} pt={1.5} borderTop="1px solid #eee">
                                <Typography variant="caption" color="text.secondary">
                                    {new Date().toLocaleString('en-US', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: true
                                    })}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                )}

                <Divider sx={{ my: 2 }} />

                {/* CC Emails */}
                {showCCInput && (
                    <Box mb={2}>
                        <Typography variant="body2" fontWeight="500" mb={1}>
                            CC Emails (Optional)
                        </Typography>
                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                gap: 1,
                                px: 1,
                                py: 0.5,
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                minHeight: 40,
                                "&:focus-within": {
                                    borderColor: "#1976d2",
                                },
                            }}
                        >
                            {ccEmails.map((email, i) => (
                                <Chip
                                    key={i}
                                    label={email}
                                    onDelete={() => handleDeleteCC(email)}
                                    sx={{
                                        height: 28,
                                        "& .MuiChip-label": { fontSize: "0.85rem" },
                                    }}
                                />
                            ))}

                            <input
                                type="text"
                                placeholder="Enter email addresses (separated by commas)"
                                value={ccInputValue}
                                onChange={(e) => setCcInputValue(e.target.value)}
                                onKeyDown={handleAddCC}
                                style={{
                                    flex: 1,
                                    minWidth: 150,
                                    border: "none",
                                    outline: "none",
                                    fontSize: "0.9rem",
                                    padding: "6px 4px",
                                }}
                            />
                        </Box>
                        <Typography variant="caption" color="text.secondary" mt={1}>
                            Press Enter or comma to add email
                        </Typography>
                    </Box>
                )}
            </Box>

            {/* Footer */}
            <Box
                sx={{
                    flexShrink: 0,
                    backgroundColor: "#fff",
                    borderTop: "1px solid #eee",
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <FormControlLabel
                    control={
                        <Checkbox 
                            checked={emailNotifications}
                            onChange={(e) => setEmailNotifications(e.target.checked)}
                        />
                    }
                    label={<Typography variant="body2">Email notifications</Typography>}
                />
                <Box display="flex" gap={1}>
                    <Button
                        variant="outlined"
                        sx={{ textTransform: "none" }}
                        onClick={handleReset}
                        disabled={creating}
                    >
                        Reset
                    </Button>
                    <Button
                        variant="text"
                        sx={{ textTransform: "none", color: "#1976d2" }}
                        onClick={() => setShowCCInput(true)}
                        disabled={showCCInput || creating}
                    >
                        Add CC emails
                    </Button>
                    <Button
                        variant="contained"
                        sx={{
                            background: "#111",
                            borderRadius: "8px",
                            textTransform: "none",
                            minWidth: 100
                        }}
                        onClick={handleSubmit}
                        disabled={creating || !formData.description.trim() || !formData.category_id}
                    >
                        {creating ? <CircularProgress size={24} /> : "Submit Ticket"}
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
}