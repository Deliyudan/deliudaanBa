import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Stack,
  Chip
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const glossaryRows = [
  {
    title: 'LRN',
    mandatory: 'Yes',
    desc: 'Lorry Receipt Number',
    sample: '2629765013'
  },
  {
    title: 'E-waybill Number',
    mandatory: 'Yes\nIf shipment value > Rs 50,000',
    desc: 'E-waybill is an electronic waybill for movement of goods to be generated on ewaybillgst.gov.in',
    sample: '371708065050'
  },
  {
    title: 'Invoice Number',
    mandatory: 'Yes\nYou can skip entering invoice number and invoice value if you have provided e-waybill against all the invoices',
    desc: 'You can enter more than one invoice number against an LRN by simply entering the details in a new row',
    sample: 'Invoice_A'
  },
  {
    title: 'Invoice Value (in Rs)',
    mandatory: 'Yes\nYou can skip entering invoice number and invoice value if you have provided e-waybill against all the invoices',
    desc: 'Invoice value is mandatory against each invoice number',
    sample: '4500 (do not prefix Rupees or Rs or INR)'
  }
];

export default function BulkUpdateEwaybills() {
  return (
    <Box sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
      <Stack direction="row" alignItems="center" gap={1} mb={3}>
        <Button startIcon={<ArrowBackIcon />} sx={{ minWidth: 0 }} />
        <Typography variant="h6" fontWeight={600}>
          Bulk Update Invoices/e-waybills
        </Typography>
      </Stack>
      <Stack direction={{ xs: 'column', md: 'row' }} gap={2} mb={3}>
        <Paper
          variant="outlined"
          sx={{
            borderStyle: 'dashed',
            bgcolor: '#FBFBFC',
            borderRadius: 3,
            flex: 1,
            minHeight: 220,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4
          }}
        >
          <InsertDriveFileIcon sx={{ fontSize: 52, color: '#8592A5', mb: 2 }} />
          <Typography variant="h6" fontWeight={600} color="#43446F" mb={1}>
            <Box component="span" color="#1976d2" sx={{ cursor: 'pointer' }}>
              Drop your .CSV file with list of invoices/e-waybills
            </Box>
          </Typography>
          <Typography color="text.secondary">Please download and use the template from the top right corner</Typography>
          <Typography color="text.secondary" mt={1}>
            You can drag and drop or{' '}
            <Box component="span" sx={{ color: '#1976d2', textDecoration: 'underline', cursor: 'pointer' }}>
              Click here
            </Box>{' '}
            to upload,
            <br />
            we will update invoices/e-waybills for you
          </Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 250, bgcolor: '#FBFBFC', borderRadius: 3 }}>
          <Typography variant="subtitle1" fontWeight={700} mb={2}>
            Instructions
          </Typography>
          <Stack direction="row" gap={2} alignItems="center" mb={2}>
            <InfoOutlinedIcon sx={{ color: '#1976d2' }} />
            <Typography fontWeight={500} fontSize={15}>
              Download CSV Template
            </Typography>
          </Stack>
          <Button variant="outlined" startIcon={<DownloadIcon />} sx={{ borderRadius: 2, width: '100%' }}>
            Download Template
          </Button>
        </Paper>
      </Stack>
      {/* Glossary Table */}
      <Paper sx={{ mt: 2, p: 3, bgcolor: '#FBFBFC', borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} mb={2}>
          Glossary
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: '#F6F8FB' }}>
                <TableCell sx={{ color: '#232360', fontWeight: 700 }}>TITLE</TableCell>
                <TableCell sx={{ color: '#232360', fontWeight: 700 }}>MANDATORY</TableCell>
                <TableCell sx={{ color: '#232360', fontWeight: 700 }}>DESCRIPTION</TableCell>
                <TableCell sx={{ color: '#232360', fontWeight: 700 }}>SAMPLE</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {glossaryRows.map((row, idx) => (
                <TableRow key={row.title}>
                  <TableCell>
                    <Typography fontWeight={600}>{row.title}</Typography>
                  </TableCell>
                  <TableCell>
                    <Stack direction="column" gap={0.5}>
                      <Chip label="Yes" color="success" size="small" sx={{ width: 45, fontWeight: 600 }} />
                      {row.mandatory.includes('If') && (
                        <Typography color="text.secondary" fontSize={12}>
                          {row.mandatory.split('\n').slice(1).join(' ')}
                        </Typography>
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography fontSize={14} color="text.secondary">
                      {row.desc}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography fontWeight={500}>{row.sample}</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
