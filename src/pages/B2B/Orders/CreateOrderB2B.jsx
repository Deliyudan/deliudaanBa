import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Typography, Container, Box, Button, TextField, Grid, InputAdornment, FormGroup, RadioGroup, Radio,
    Paper, CssBaseline, MenuItem, Select, FormControl, InputLabel, Modal, FormControlLabel,
    Divider, IconButton,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { styled } from '@mui/material/styles';

import {
    ArrowBack,
} from '@mui/icons-material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// Define a custom color palette similar to the image
const theme = {
    palette: {
        primary: {
            main: '#673ab7', // A purple color
        },
        secondary: {
            main: '#9575cd',
        },
        background: {
            default: '#f3f4f6',
            paper: '#ffffff',
        },
        text: {
            primary: '#333333',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                        backgroundColor: '#ffffff',
                    },
                },
            },
        },
    },
};

const FormSection = ({ title, children }) => (
    <Paper elevation={1} sx={{ p: 4, mb: 4, mt: 2 }}>
        <Typography variant="h6" sx={{ color: theme.palette.text.primary, mb: 3 }}>
            {title}
        </Typography>
        {children}
    </Paper>
);


// Styled components for the file dropzone areas (small version)
const Dropzone = styled(Box)(({ theme }) => ({
    border: "1px dashed",
    borderColor: theme.palette.grey[400],
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(1.5), // smaller padding
    textAlign: "center",
    cursor: "pointer",
    transition: "border-color 0.3s ease",
    "&:hover": {
        borderColor: theme.palette.primary.main,
    },
}));

// Custom component for the upload section (small version)
const UploadSection = ({ title, mandatory, maxFileSize, children }) => (
    <Box mb={2}>
        <Box display="flex" alignItems="center" mb={0.5}>
            <Typography variant="body2" fontWeight="bold">
                {title}
            </Typography>
            {mandatory && (
                <>
                    <Typography variant="caption" color="text.secondary" ml={0.5}>
                        (Mandatory)
                    </Typography>
                    <IconButton size="small" aria-label="info" sx={{ ml: 0.5, p: 0.25 }}>
                        <InfoOutlinedIcon fontSize="inherit" />
                    </IconButton>
                </>
            )}
            {maxFileSize && (
                <Typography variant="caption" color="text.secondary" ml="auto">
                    Max size {maxFileSize}
                </Typography>
            )}
        </Box>
        <Paper variant="outlined" sx={{ p: 1, borderColor: "grey.300" }}>
            {children}
        </Paper>
    </Box>
);

// Custom component for the dropzone area with icon and text (small version)
const DropzoneArea = ({ fileTypes }) => (
    <Dropzone>
        <CloudUploadOutlinedIcon color="primary" sx={{ fontSize: 24, mb: 0.5 }} />
        <Typography variant="body2" color="primary" fontWeight="bold">
            Upload ({fileTypes})
        </Typography>
        <Typography variant="caption" color="text.secondary">
            or drag & drop
        </Typography>
    </Dropzone>
);



const CreateOrderFormB2BFinal = () => {
    const navigate = useNavigate();
    // State to simulate available pickup points and the selected one
    const [pickupPoints, setPickupPoints] = useState([
        { id: '1', name: 'DellyudaaN (First floor in front of SBI Bank Neknoor Beed)' },
        { id: '2', name: 'Another Pickup Point (Street Name, City)' },
    ]);
    const [selectedPickupPoint, setSelectedPickupPoint] = useState(pickupPoints.length > 0 ? pickupPoints[0].id : '');
    const [deliveryType, setDeliveryType] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleBackClick = () => {
        // You would implement navigation logic here
        navigate('/b2b/new/order'); // fixed route
    };

    const handleAddOrder = () => {
        // You would implement form submission logic here
        console.log('Order added!');
    };

    const handleDeliveryTypeChange = (event) => {
        setDeliveryType(event.target.value);
    };

    const handlePickupPointChange = (event) => {
        setSelectedPickupPoint(event.target.value);
    };

    const handleOpenCreateModal = () => {
        setIsCreateModalOpen(true);
    };

    const handleCloseCreateModal = () => {
        setIsCreateModalOpen(false);
    };


    const [lrCreation, setLrCreation] = useState('Automatic');
    const [lrNumber, setLrNumber] = useState('');
    const [error, setError] = useState(true);

    const handleLrChange = (event) => {
        setLrCreation(event.target.value);
        // You might also want to clear any existing LR number when switching to Automatic
        if (event.target.value === 'Automatic') {
            setLrNumber('');
            setError(false); // No error since the field is hidden
        } else {
            // Reset error state if needed when switching back to Manual
            setError(lrNumber.trim() === '');
        }
    };

    const handleInputChange = (event) => {
        const value = event.target.value;
        setLrNumber(value);
        setError(value.trim() === '');
    };

    const [selectedDocType, setSelectedDocType] = useState('');

    const handleDocTypeChange = (event) => {
        setSelectedDocType(event.target.value);
    };

    return (
      <Box
        sx={{
          backgroundColor: theme.palette.background.default,
          minHeight: '100vh',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        <CssBaseline />
        {/* <Header onSearchChange={handleSearchChange} /> */}
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Back Button */}
          <Button
            variant="contained"
            startIcon={<ArrowBack />}
            sx={{ mb: 4, bgcolor: theme.palette.primary.main }}
            onClick={handleBackClick}
          >
            Back To Create Shipment
          </Button>

          <Box
            sx={{
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              padding: 3,
              boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocalShippingIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                LR Details
              </Typography>
            </Box>

            <FormGroup>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                LR creation
              </Typography>
              <RadioGroup row value={lrCreation} onChange={handleLrChange} sx={{ mb: 2 }}>
                <FormControlLabel value="Manual" control={<Radio size="small" />} label="Manual" />
                <FormControlLabel value="Automatic" control={<Radio size="small" />} label="Automatic" />
              </RadioGroup>
            </FormGroup>

            {/* Conditional Rendering */}
            {lrCreation === 'Manual' && (
              <Box>
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  placeholder="Enter LR number"
                  value={lrNumber}
                  onChange={handleInputChange}
                  error={error}
                  helperText={error ? 'Please add a valid LR number' : ''}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">{error && <WarningAmberIcon color="error" />}</InputAdornment>
                  }}
                />
              </Box>
            )}
          </Box>

          {/* Form Sections */}
          <FormSection title="Order Details">
            <Grid container spacing={3}>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Order ID Number*
                </Typography>
                <TextField variant="outlined" size="small" placeholder="Order ID" sx={{ width: '200px' }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Pickup Point*
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {/* Conditional rendering for pickup point input */}
                  {pickupPoints.length > 0 ? (
                    <FormControl sx={{ flexGrow: 1 }} size="small">
                      <InputLabel>Select Pickup Point</InputLabel>
                      <Select value={selectedPickupPoint} onChange={handlePickupPointChange} label="Select Pickup Point">
                        {pickupPoints.map((point) => (
                          <MenuItem key={point.id} value={point.id}>
                            {point.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  ) : (
                    <TextField fullWidth variant="outlined" size="small" placeholder="No pickup points available" disabled />
                  )}
                  {/* Both View and Create buttons are now always visible */}
                  <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                    View
                  </Button>
                  <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }} onClick={handleOpenCreateModal}>
                    Create
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Delivery Type*
                </Typography>
                <FormControl size="small" sx={{ width: '200px' }}>
                  <InputLabel>Select Delivery Type</InputLabel>
                  <Select value={deliveryType} onChange={handleDeliveryTypeChange} label="Select Delivery Type">
                    <MenuItem value="Home to Home">Home to Home</MenuItem>
                    <MenuItem value="Office to Office">Office to Office</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </FormSection>

          <FormSection title="Seller Details">
            <Grid container spacing={3}>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Seller Name*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller Name" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Seller Address*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller Address" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Seller GSTIN
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller GST No" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Seller Mobile Number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Mobile Number" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Business Name*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Business Name" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  invoice number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Business Name" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  {' '}
                  Ewaybil number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Business Name" />
              </Grid>
            </Grid>
          </FormSection>

          <FormSection title="Other Details">
            <Grid container spacing={3}>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Product Detail*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Product Name" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Product Price*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Product Price" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  HSN Code
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter HSN CODE" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Ewaybill Number
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Ewaybill No" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  Invoice Number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Invoice No" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  SGST*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter SGST" />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="body2" color="text.secondary">
                  CGST*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter CGST" />
              </Grid>
            </Grid>
          </FormSection>

          <Box
            sx={{
              mx: 'auto',
              p: 2, // reduced padding
              backgroundColor: 'background.paper',
              maxHeight: 400,
              overflowY: 'auto' // scroll if content exceeds 400px
            }}
          >
            <UploadSection title="Invoice Upload" mandatory>
              <DropzoneArea
                fileTypes="PNG, JPG, JPEG, PDF, BMP"
                dropzoneText="Drag & drop file"
                showPreviewsInDropzone={false}
                maxFileSize={5 * 1024 * 1024}
                dropzoneClass="custom-dropzone"
              />
            </UploadSection>

            <UploadSection title="Secondary Document" optional>
              <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                <Select
                  value={selectedDocType}
                  onChange={handleDocTypeChange}
                  displayEmpty
                  inputProps={{ 'aria-label': 'Select Document Type' }}
                  sx={{ fontSize: 12, height: 36 }}
                >
                  <MenuItem value="">
                    <em style={{ color: 'grey', fontSize: 12 }}>Select Document Type</em>
                  </MenuItem>
                  <MenuItem value="Ewaybill Form">Ewaybill Form</MenuItem>
                  <MenuItem value="Goods Declaration">Goods Declaration</MenuItem>
                  <MenuItem value="Po Kyc">PO Copy</MenuItem>
                  <MenuItem value="Kyc">KYC</MenuItem>
                  <MenuItem value="Regulatory Form">Regulatory Form</MenuItem>
                  <MenuItem value="Photo ID">Photo ID</MenuItem>
                  <MenuItem value="ASN">ASN</MenuItem>
                  <MenuItem value="Einvoice QR">Einvoice QR</MenuItem>
                </Select>
              </FormControl>
              <DropzoneArea
                fileTypes="PNG, JPG, JPEG, PDF, BMP"
                dropzoneText="Upload file"
                showPreviewsInDropzone={false}
                dropzoneClass="custom-dropzone"
              />
            </UploadSection>
          </Box>

          <FormSection title="Destination Details">
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Consignee GSTIN
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Consignee GSTIN" />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Customer Name*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Customer Name" />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Phone Number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Phone Number" />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Alternet Phone Number*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Phone Number" />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Typography variant="body2" color="text.secondary">
                  Email Address
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Email" />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Typography variant="body2" color="text.secondary">
                  Address*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Enter Address" />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Typography variant="body2" color="text.secondary">
                  City*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Khandwa" />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Typography variant="body2" color="text.secondary">
                  State*
                </Typography>
                <TextField fullWidth variant="outlined" size="small" placeholder="Madhya Pradesh" />
              </Grid>
            </Grid>
          </FormSection>

          {/* Add Order Button */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button
              variant="contained"
              sx={{
                bgcolor: '#66bb6a', // A green color for the button
                color: 'white',
                px: 6,
                py: 1.5,
                '&:hover': {
                  bgcolor: '#5cb85d'
                }
              }}
              onClick={handleAddOrder}
            >
              Add Order
            </Button>
          </Box>
        </Container>

        {/* Create Pickup Point Modal */}
        <Modal
          open={isCreateModalOpen}
          onClose={handleCloseCreateModal}
          aria-labelledby="create-pickup-point-modal-title"
          aria-describedby="create-pickup-point-modal-description"
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              border: '2px solid #000',
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 2
            }}
          >
            <Typography id="create-pickup-point-modal-title" variant="h6" component="h2">
              Create Pickup Point
            </Typography>
            <Typography id="create-pickup-point-modal-description" sx={{ mt: 2 }}>
              This is a placeholder for the "Create Pickup Point" form.
            </Typography>
            <Button variant="contained" onClick={handleCloseCreateModal} sx={{ mt: 2 }}>
              Close
            </Button>
          </Box>
        </Modal>
      </Box>
    );
};

export default CreateOrderFormB2BFinal;
