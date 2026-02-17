import React, { useMemo, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchManifest } from '../../api/myOrder/manifestSlice';
import { useLocation } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
  Button,
  CircularProgress,
  Alert,
  Grid
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import Barcode from 'react-barcode';
import logo from '../../assets/images/logistic_logo.png';

const ROWS_PER_PAGE = 25;
const chunk = (arr, size) =>
  arr?.length ? [...Array(Math.ceil(arr.length / size))].map((_, i) => arr.slice(i * size, i * size + size)) : [[]];

export default function ManifestPage() {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const printRef = useRef(null);

  const orderIds = state?.orderIds || [];
  const { data: manifest, loading, error } = useSelector((s) => s.manifest);

  useEffect(() => {
    if (orderIds.length) dispatch(fetchManifest({ orderIds }));
  }, [orderIds]);

  const pages = useMemo(() => chunk(manifest?.shipments_table, ROWS_PER_PAGE), [manifest]);

  // Increased timeout to ensure render completes
  const handlePrint = () => setTimeout(() => window.print(), 500);

  const cleanContents = (text) => {
    if (!text) return '-';
    // Replaces "(SKU-N/A)" and any preceding whitespace with an empty string
    return text.replace(/\s*\(SKU-N\/A\)/gi, '');
  };

  return (
    <>
      {/* --- NUCLEAR PRINT CSS FIX --- */}
      <style>{`
        @media print {
          /* 1. RESET GLOBAL LAYOUT (The White Screen Fix) */
          html, body, #root, main, .App {
            width: 100%;
            height: auto !important; /* Allow height to grow */
            min-height: 100%;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important; /* CRITICAL: Show content spilling over page */
            position: static !important; /* Un-fix fixed elements */
            display: block !important; /* Remove flex/grid layouts that hide overflow */
            background-color: white !important;
          }

          /* 2. HIDE EVERYTHING ELSE */
          body * {
            visibility: hidden;
          }

          /* 3. SHOW MANIFEST & PARENTS (To ensure context is kept) */
          #manifest-print-root,
          #manifest-print-root * {
            visibility: visible;
          }

          /* 4. POSITION THE MANIFEST */
          #manifest-print-root {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 20px !important;
            background-color: white !important;
            z-index: 99999 !important; /* Sit on top of everything */
          }

          /* 5. UI CLEANUP */
          /* Hide buttons, scrollbars, and extra UI */
          button, .MuiButton-root, .MuiCircularProgress-root {
            display: none !important;
          }
          
          /* Remove shadows from Paper to look like a document */
          .MuiPaper-root {
            box-shadow: none !important;
            border: 1px solid #ccc !important;
          }
        }
      `}</style>

      <Container maxWidth={false} sx={{ maxWidth: 1100, py: 3 }}>
        {/* Loading */}
        {loading && (
          <Box textAlign="center">
            <CircularProgress />
          </Box>
        )}

        {/* Error */}
        {!loading && error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* No Data */}
        {!loading && !manifest && !error && (
          <Box textAlign="center" py={6}>
            <Typography variant="h6">No manifest data available</Typography>
            <Typography color="text.secondary">Generate from orders then open this page again.</Typography>
          </Box>
        )}

        {/*_RENDER ONLY IF DATA EXISTS */}
        {manifest && (
          <>
            <Box textAlign="center" mb={2}>
              <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint}>
                Print Manifest
              </Button>
            </Box>

            <Box id="manifest-print-root" ref={printRef}>
              {pages.map((list, idx) => (
                <Box
                  key={idx}
                  sx={{
                    p: 4,
                    mb: 4,
                    bgcolor: '#fff',
                    border: '1px solid #ddd',
                    color: 'black',
                    // Force page break after each chunk, but not the last one
                    pageBreakAfter: idx < pages.length - 1 ? 'always' : 'auto'
                  }}
                >
                  {/* HEADER */}
                  <Box display="flex" justifyContent="space-between">
                    <Box textAlign="left" width="30%">
                      <Typography>
                        <b>Seller:</b> {manifest.seller_details?.name || '-'}
                      </Typography>
                      <Typography>
                        <b>Courier:</b> {manifest.manifest_details?.courier_name || '-'}
                      </Typography>
                    </Box>

                    <Box textAlign="center" width="30%">
                      {/* Use plain img tag to avoid Material UI Image styling issues in print */}
                      <img src={logo} style={{ width: 120, maxWidth: '100%' }} alt="Logo" />
                      <Typography fontSize={15} fontWeight="bold">
                        Manifest
                      </Typography>
                      <Typography fontSize={12}> {manifest.manifest_details?.generated_on}</Typography>
                    </Box>

                    <Box textAlign="right" width="30%">
                      <Typography>
                        <b>Manifest Id:</b> -{' '}
                      </Typography>
                      <Typography>
                        Total shipments: <b>{manifest.manifest_details?.total_shipments}</b>
                      </Typography>
                      <Typography fontSize={12}>
                        Page {idx + 1} of {pages.length}
                      </Typography>
                    </Box>
                  </Box>
                  {/* TABLE */}
                  <TableContainer component={Paper} sx={{ my: 2, boxShadow: 'none', border: '1px solid #eee' }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>
                            <b>SR.NO.</b>
                          </TableCell>
                          <TableCell>
                            <b>ORDER NO</b>
                          </TableCell>
                          <TableCell>
                            <b>AWB NO</b>
                          </TableCell>
                          <TableCell>
                            <b>CONTENTS</b>
                          </TableCell>
                          <TableCell>
                            <b>PAYMENT</b>
                          </TableCell>
                          <TableCell align="center">
                            <b>BARCODE</b>
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {list.map((row) => (
                          <TableRow key={row.sr_no}>
                            <TableCell sx={{ color: 'black' }}>{row.sr_no}</TableCell>
                            <TableCell sx={{ color: 'black' }}>{row.order_no}</TableCell>
                            <TableCell sx={{ color: 'black' }}>{row.awb_no}</TableCell>
                            <TableCell>{cleanContents(row.contents)}</TableCell>
                            <TableCell sx={{ color: 'black' }}>{row.payment_mode}</TableCell>
                            <TableCell align="center">
                              <Barcode value={row.barcode} height={35} displayValue={false} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  {/* To be filled sections */}

                  <Grid container spacing={2} sx={{ marginLeft: 1, marginRight: 2 }}>
                    <Grid item xs={6}>
                      <Typography color="black" variant="body2" fontWeight="700" sx={{ mb: 1 }}>
                        To Be Filled By {manifest.courier || 'Courier'} Logistics Executive
                      </Typography>
                      <Typography color="black">Pick up time: ________________________</Typography>
                      <Typography color="black">Total Items Picked: ___________________</Typography>
                      <Typography color="black">FE Name: _____________________________</Typography>
                      <Typography color="black">FE Signature: ________________________</Typography>
                      <Typography color="black">FE Phone: ____________________________</Typography>
                    </Grid>

                    <Grid item xs={6}>
                      <Typography color="black" variant="body2" fontWeight="700" sx={{ mb: 1 }}>
                        Seller Verification
                      </Typography>
                      <Typography color="black">Total items picked: _______________________</Typography>
                      <Typography color="black">Seller Name: _____________________________</Typography>
                      <Typography color="black">Seller Signature: _________________________</Typography>
                      <Typography color="black">No of COD: ___________________________</Typography>
                      <Typography color="black">No of Prepaid: _______________________</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ my: 2 }} />
                  {/* FOOTER */}
                  <Divider />
                  <Box textAlign="center" mt={2} fontSize={13}>
                    <p>
                      <b>Seller:</b> {manifest.seller_details?.address}
                    </p>
                    <p>
                      <b>Contact:</b> {manifest.seller_details?.contact}
                    </p>
                    <p>
                      This is a system generated document
                      <br />
                      VALUES FOR CUSTOMERS
                    </p>
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Container>
    </>
  );
}
