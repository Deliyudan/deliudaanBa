import React, { useEffect, useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  FormControl,
  Select,
  MenuItem,
  TextField,
  FormHelperText,
  Snackbar,
  Alert
} from '@mui/material';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import { useDispatch, useSelector } from 'react-redux';

import { bulkCreateOrders, resetBulkUploadState } from '../../../api/bulk-order/orderBulkCreateSlice'; // adjust path if needed
import { fetchPickupLocations } from '../../../store/settings/pickupLocation/pickupLocationSlice';

// simple local Label component
const Label = ({ text, required }) => (
  <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
    {text}{' '}
    {required && (
      <Box component="span" sx={{ color: 'error.main' }}>
        *
      </Box>
    )}
  </Typography>
);

export default function BulkUploadShipments() {
  const glossaryData = [
    {
      title: 'Waybill',
      mandatory: 'Yes',
      description: 'Tracking ID of the shipment',
      sample: '17837910002505',
      note: '(if reference no. is not given)'
    },
    {
      title: 'Reference No',
      mandatory: 'Yes',
      description: 'Unique number for easy identification',
      sample: 'SO1191',
      note: '(if waybill no. is not given)'
    },
    {
      title: 'Packaging Type',
      mandatory: 'No',
      description: 'Plastic Cover/Flyer or Cardboard Box',
      sample: 'box/flyer (case sensitive)'
    },
    {
      title: 'Consignee Name',
      mandatory: 'Yes',
      description: 'Full name of the Consignee',
      sample: 'James Albert'
    },
    {
      title: 'City',
      mandatory: 'No',
      description: 'City of the Consignee',
      sample: 'Kochi'
    }
  ];

  const dispatch = useDispatch();

  // bulk upload slice - with safe destructuring
  const bulkOrderState = useSelector((state) => state.bulkOrders) || {};
  const { status, message, error, success } = bulkOrderState;

  // pickup slice - FIXED: Safe destructuring with defaults
  const pickupData = useSelector((state) => state.pickupLocation) || {};
  const locations = pickupData.locations || [];
  const pickupLoading = pickupData.loading || false;
  const pickupError = pickupData.error || null;

  const [selectedPickupId, setSelectedPickupId] = useState('');
  const [fileName, setFileName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [pincodeQuery, setPincodeQuery] = useState('');

  // snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  // fetch pickup locations on mount
  useEffect(() => {
    dispatch(fetchPickupLocations());
  }, [dispatch]);

  // filtered warehouses by pincode
  const warehousesForPincode = useMemo(
    () => (pincodeQuery.length === 6 ? locations.filter((p) => String(p.pincode || '') === String(pincodeQuery)) : []),
    [locations, pincodeQuery]
  );

  const handlePickupChange = (event) => {
    setSelectedPickupId(event.target.value);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file || null);
    setFileName(file?.name || '');
    if (status === 'failed' || status === 'succeeded') {
      dispatch(resetBulkUploadState());
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setSnackbarSeverity('error');
      setSnackbarMsg('Please choose a file to upload.');
      setSnackbarOpen(true);
      return;
    }

    if (!selectedPickupId) {
      setSnackbarSeverity('error');
      setSnackbarMsg('Please select a warehouse.');
      setSnackbarOpen(true);
      return;
    }

    if (status === 'loading') return;

    dispatch(
      bulkCreateOrders({
        file: selectedFile,
        // ✅ this is the only semantic change: pass pickupLocation
        pickupLocation: selectedPickupId
      })
    );
  };

  const handleDownloadTemplate = () => {
    const headers = [
      'Order ID',
      'Delivery Type',
      'Prepaid Amount',
      'COD Amount',
      'Weight (Kg)',
      'Qty',
      'Length',
      'Width',
      'Height',
      'Destination Pincode',
      'Customer',
      'Phone num',
      'Alternet P',
      'Email Add',
      'Address',
      'City',
      'State',
      'Consignee',
      'Seller nam',
      'Seller Add',
      'Seller GST',
      'Seller mob',
      'Business',
      'Invoice nu',
      'Ewaybill n',
      'Product De',
      'Product pr',
      'HSN Code',
      'SGST',
      'CGST'
    ];

    const rows = [
      headers,

      [
        'ORD-API-001',
        'surface',
        '0',
        '1450',
        '0.5',
        '1',
        '10',
        '10',
        '10',
        '400001',
        'Rahul Verma',
        '9876543210',
        'Demo Address',
        'rahul@test.com',
        'Flat 101 Marine Lines',
        'Mumbai',
        'Maharashtra',
        '',
        'Top Seller',
        'Mumbai Hub',
        '27AAAAA0000A1Z5',
        '9988776655',
        'Retail Corp',
        'INV-999',
        'EW-111',
        'Cotton Shirt',
        '1450',
        '6205',
        '9.00%',
        '9.00%'
      ],

      [
        'ORD-API-002',
        'express',
        '2000',
        '0',
        '1.5',
        '1',
        '20',
        '15',
        '10',
        '110001',
        'Sneha Gupta',
        '9123456789',
        '9876543211',
        'sneha@test.com',
        'Block B Connaught Place',
        'New Delhi',
        'Delhi',
        'GSTIN-DEL',
        'Tech World',
        'Delhi Hub',
        '07BBBBB1111B1Z5',
        '8887776665',
        'Tech Biz',
        'INV-888',
        '',
        'Wireless Mouse',
        '2000',
        '8471',
        '18.00%',
        '0.00%'
      ],

      [
        'ORD-API-003',
        'surface',
        '0',
        '799',
        '0.3',
        '1',
        '8',
        '8',
        '5',
        '560001',
        'Arjun Das',
        '8888888888',
        '',
        'arjun@test.com',
        'Indiranagar 100ft Road',
        'Bangalore',
        'Karnataka',
        '',
        'Fashion Hub',
        'Bangalore',
        '29CCCCC2222C1Z5',
        '7776665554',
        'Style Co',
        'INV-777',
        '',
        'Phone Case',
        '799',
        '3926',
        '9.00%',
        '9.00%'
      ]
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((cell) => {
            const val = cell == null ? '' : String(cell);
            return val.includes(',') || val.includes('"') || val.includes('\n') ? `"${val.replace(/"/g, '""')}"` : val;
          })
          .join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'TemplateData.csv');
  };

  const renderPickupLabel = (loc) => {
    const name = loc.business_name || 'Warehouse';
    const pincode = loc.pincode || loc.return_details?.pincode || loc.metaData?.delhivery?.data?.pincode || '';
    return pincode ? `${name} (${pincode})` : name;
  };

  // show toast on success / error & reset form on success
  useEffect(() => {
    if (status === 'succeeded') {
      setSnackbarSeverity('success');
      setSnackbarMsg(message || 'Bulk upload successful.');
      setSnackbarOpen(true);

      // reset local form state
      setSelectedFile(null);
      setFileName('');
      setPincodeQuery('');
      setSelectedPickupId('');
    } else if (status === 'failed') {
      setSnackbarSeverity('error');
      setSnackbarMsg(error || 'Bulk upload failed.');
      setSnackbarOpen(true);
    }
  }, [status, message, error]);

  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
    dispatch(resetBulkUploadState());
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, fontFamily: 'Arial' }}>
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
          <Card
            sx={{
              border: '1px solid #b388ff',
              borderRadius: '12px',
              boxShadow: 'none'
            }}
          >
            <CardContent>
              {/* PINCODE + Warehouse */}
              <Grid container spacing={2} sx={{ mb: 2 }}>
                {/* Pincode input */}
                <Grid item xs={12} sm={3}>
                  <Label text="Pin Code" required />
                  <TextField
                    required
                    variant="outlined"
                    size="small"
                    placeholder="Search by Pincode"
                    value={pincodeQuery}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setPincodeQuery(digits);
                    }}
                    fullWidth
                    inputProps={{ inputMode: 'numeric', maxLength: 6 }}
                  />
                </Grid>

                {/* Warehouse dropdown based on pincode */}
                <Grid item xs={12} sm={5}>
                  <FormControl size="small" fullWidth disabled={pincodeQuery.length !== 6 || pickupLoading}>
                    <Label text="Select Warehouse" required />

                    <Select value={selectedPickupId} onChange={handlePickupChange} displayEmpty>
                      <MenuItem value="" disabled>
                        {pincodeQuery.length !== 6
                          ? 'Enter 6 digit pincode first'
                          : pickupLoading
                            ? 'Loading warehouses...'
                            : ' ...'}
                      </MenuItem>

                      {pincodeQuery.length === 6 &&
                        !pickupLoading &&
                        warehousesForPincode.map((p) => (
                          <MenuItem key={p._id} value={p._id}>
                            {renderPickupLabel(p)}
                          </MenuItem>
                        ))}

                      {pincodeQuery.length === 6 && !pickupLoading && warehousesForPincode.length === 0 && (
                        <MenuItem disabled>No Warehouse Found for this Pincode</MenuItem>
                      )}
                    </Select>
                    {pickupError && <FormHelperText sx={{ color: 'error.main' }}>{String(pickupError)}</FormHelperText>}
                  </FormControl>
                </Grid>
              </Grid>

              {/* File Upload */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: 'text.secondary' }}>
                  Upload Bulk Order File
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    gap: 1,
                    flexDirection: { xs: 'column', sm: 'row' }
                  }}
                >
                  {/* Choose File Button */}
                  <Button
                    variant="outlined"
                    component="label"
                    sx={{
                      textTransform: 'none',
                      borderRadius: { xs: '6px', sm: '4px 0 0 4px' },
                      flex: 1,
                      '&:hover': {
                        background: '#ebe9e9ff'
                      }
                    }}
                  >
                    {fileName || 'Choose file'}
                    <input type="file" hidden onChange={handleFileChange} />
                  </Button>

                  {/* Upload Button */}
                  <Button
                    variant="contained"
                    sx={{
                      color: 'white',
                      borderRadius: { xs: '6px', sm: '0 4px 4px 0' },
                      fontWeight: 'bold',
                      flex: 1
                    }}
                    onClick={handleUpload}
                    disabled={!selectedFile || status === 'loading' || !selectedPickupId}
                  >
                    {status === 'loading' ? 'Uploading...' : 'Upload'}
                  </Button>
                </Box>

                {/* Optional inline messages */}
                {message && status === 'succeeded' && (
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      color: success === false ? 'warning.main' : 'success.main'
                    }}
                  >
                    {message}
                  </Typography>
                )}

                {error && status === 'failed' && (
                  <Typography variant="body2" sx={{ mt: 0.5, color: 'error.main' }}>
                    {error}
                  </Typography>
                )}
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        {/* Instructions Section */}
        <Grid item xs={12} md={4} lg={4}>
          <Card sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Instructions
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              1. Download Template <br />
              2. Fill rows with shipment data <br />
              3. Upload the filled file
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
          <Typography variant="subtitle1" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <DescriptionOutlinedIcon sx={{ mr: 1 }} /> Glossary
          </Typography>
          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>TITLE</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>MANDATORY</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>DESCRIPTION</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>SAMPLE</TableCell>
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
                      {row.mandatory === 'Yes' ? (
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

      {/* Snackbar Toast */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} variant="filled" sx={{ width: '100%' }}>
          {snackbarMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}