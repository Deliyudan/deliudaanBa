import React, { useState } from 'react';
import {
  Box, Button, Typography, TableContainer, Table,
  TableHead, TableBody, TableRow, TableCell, Link,
  Stack, alpha, Chip, Switch,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import FilterListIcon from '@mui/icons-material/FilterList';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import DeleteIcon from '@mui/icons-material/Delete';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useNavigate } from "react-router-dom";
import EditReportDialog from './EditSheduleReport';
// Helper component for table headers with icons
const TableHeaderCell = ({ title }) => (
  <TableCell
    sx={{
      color: 'text.secondary',
      fontWeight: 'bold',
      borderBottom: '1px solid',
      borderColor: 'divider',
    }}
  >
    <Stack direction="row" alignItems="center" spacing={0.5}>
      <Typography variant="body2" fontWeight="bold">
        {title}
      </Typography>
      <UnfoldMoreIcon sx={{ fontSize: 16 }} />
    </Stack>
  </TableCell>
);

const ScheduledReportsPage = () => {

  const navigate = useNavigate();
  // state for dialog
  const [openDialog, setOpenDialog] = useState(false);

  const handleOpen = () => setOpenDialog(true);
  const handleClose = () => setOpenDialog(false);

  return (
    <Box
      sx={{
        p: 4,
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#f6f7fb', // Match the light gray background
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="h5" fontWeight="bold">
            Scheduled Reports
          </Typography>
          <Link
            href="#"
            underline="none"
            sx={{
              display: 'flex',
              alignItems: 'center',
              color: 'text.secondary',
              fontSize: '0.875rem',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            <InfoOutlinedIcon sx={{ fontSize: 16, mr: 0.5 }} />
            Learn More
          </Link>
        </Stack>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: '#0065ff', // Use a blue color similar to the image
            '&:hover': {
              backgroundColor: alpha('#0065ff', 0.8),
            },
            textTransform: 'none',
          }}
          onClick={() => navigate('/reports/shedule')}
        >
          Schedule Report
        </Button>
      </Box>

      {/* Table Section */}
      <TableContainer
        sx={{
          width: '100%',
          borderRadius: 2,
          boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
          border: '1px solid',
          borderColor: 'divider',
          maxHeight: '70vh',   // 👈 vertical scroll
          overflowY: 'auto',   // 👈 only vertical scroll
          overflowX: 'hidden', // 👈 disable horizontal scroll
        }}
      >
        <Table
          stickyHeader
          sx={{
            width: '100%',          // 👈 fit to container
            tableLayout: 'fixed',   // 👈 prevent infinite width
          }}
          aria-label="scheduled reports table">
          <TableHead>
            <TableRow
              sx={{
                '& .MuiTableCell-root': {
                  padding: '12px 16px',
                },
              }}
            >
              <TableHeaderCell title="REPORT TITLE" />
              <TableHeaderCell title="REPORT TYPE" />
              <TableHeaderCell title="STATUS" />
              <TableHeaderCell title="RECIPIENTS" />
              <TableHeaderCell title="REPORT RECURRENCE" />
              <TableHeaderCell title="ORDER STATUS" />
              <TableHeaderCell title="ORDER SUB-STATUS" />
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              {/* Report Title */}
              <TableCell  onClick={handleOpen}>
                <Typography  sx={{ color: '#5B80F7', fontWeight: 600,cursor:"pointer" }}>
                  testing
                </Typography>
              </TableCell>

              {/* Report Type */}
              <TableCell>Daily</TableCell>

              {/* Status */}
              <TableCell sx={{ display: "flex" }}>
                <Switch size="small" sx={{ color: "#5B80F7" }} defaultChecked />
                <Typography>Enabled</Typography>
              </TableCell>

              {/* RECIPIENTS */}
              <TableCell>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography href="#" underline="hover" sx={{ color: '#0065ff' }}>
                    recipients@email.com
                  </Typography>
                  <Typography variant="body2" color="text.secondary">+2</Typography>
                </Stack>
              </TableCell>

              {/* Report Recurrence */}
              <TableCell>
                <Chip
                  label="Monthly"
                  sx={{ backgroundColor: '#F5F3FF', color: '#7C3AED', fontWeight: 'bold' }}
                />
              </TableCell>

              {/* ORDER STATUS */}
              <TableCell>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography>Manifested</Typography>
                  <Typography variant="body2" color="text.secondary">+12</Typography>
                </Stack>
              </TableCell>

              {/* ORDER SUB-STATUS */}
              <TableCell>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography>COD</Typography>
                  <Typography variant="body2" color="text.secondary">+4</Typography>
                </Stack>
              </TableCell>

              {/* Actions */}
              <TableCell sx={{ pl: 1, }}>
                <Stack direction="row" spacing={2}>
                  {/* Edit */}
                  <Stack direction="row" alignItems="center"
                    sx={{ cursor: 'pointer' }}
                    onClick={handleOpen}
                  >
                    <ModeEditIcon fontSize="small" sx={{ mr: 0.5 }} />
                    <Typography variant="body2" sx={{ color: '#5B80F7', cursor: 'pointer' }} fontWeight="bold">Edit</Typography>
                  </Stack>

                  {/* Delete */}
                  <Stack direction="row" alignItems="center" sx={{ color: '#F77171', cursor: 'pointer' }}>
                    <DeleteOutlineIcon fontSize="small" sx={{ mr: 0.5 }} />
                    <Typography variant="body2" fontWeight="bold">Delete</Typography>
                  </Stack>
                </Stack>
              </TableCell>
            </TableRow>
          </TableBody>

        </Table>
      </TableContainer>
      {/* Dialog Component */}
      <EditReportDialog open={openDialog} handleClose={handleClose} />
    </Box>
  );
};

export default ScheduledReportsPage;