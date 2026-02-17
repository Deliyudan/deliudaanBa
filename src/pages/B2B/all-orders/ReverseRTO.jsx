import React from 'react';
import { Box, Typography, Button, Stack, Link, useTheme, } from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import AddIcon from '@mui/icons-material/Add';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import { useNavigate } from "react-router-dom";
// A custom SVG icon for the box, as it's not available in the default Material Icons set.
const BoxIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="64px"
    height="64px"
    style={{ fill: '#334155' }}
  >
    <path d="M21 8h-3V5c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v3H3c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM8 5h8v3H8V5zm13 15H3V10h18v10z" />
    <path
      d="M17.5 12h-11a.5.5 0 0 0-.5.5v1.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5v-1.5a.5.5 0 0 0-.5-.5z"
      style={{ fill: '#4a4699' }}
    />
    <path d="M12 10.5L12 10.5" />
    <path
      d="M19 12h-14c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1zm-1 4h-12v-2h12v2z"
      style={{ fill: '#64748b' }}
    />
  </svg>
);

export default function ReverseRTOB2B() {
  const navigate = useNavigate();

  const handleNewOrderShipment = () => {
    // navigate to bulk-order page
    navigate("/new");
  };
  const handleUploadBulkOrder = () => {
    // navigate to bulk-order page
    navigate("/shipment/bulk-order");
  };

  const theme = useTheme();

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        padding: theme.spacing(4),
      }}
    >
      <Stack
        spacing={2.5}
        alignItems="center"
        textAlign="center"
        sx={{
          maxWidth: '500px',
          margin: '0 auto',
        }}
      >
        <BoxIcon />
        <Typography variant="h5" color="text.primary" fontWeight="bold">
          Seems like you haven't created a{' '}
          <span style={{ fontWeight: 800 }}>Return Shipment</span> yet
        </Typography>
        <Typography variant="body1" color="text.secondary">
          A Return shipment is an order your customer places to return purchased
          products
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            startIcon={<CloudUploadOutlinedIcon />}
            sx={{
              textTransform: 'none',
              borderColor: '#e2e8f0',
              color: '#334155',
            }}
            onClick={handleUploadBulkOrder}
          >
            Upload bulk Shipments
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              textTransform: 'none',
              backgroundColor: '#4a4699',
              '&:hover': {
                backgroundColor: '#3f3a82',
              },
            }}
            onClick={handleNewOrderShipment}
          >
            Create Reverse Shipment
          </Button>
        </Stack>

        <Link
          href="#"
          color="inherit"
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center', mt: 4 }}
        >
          <DescriptionOutlinedIcon fontSize="small" sx={{ mr: 0.5 }} />
          <Typography variant="body2">
            Read <span style={{ fontWeight: 600 }}>documentation</span> to learn
            more about return orders
          </Typography>
        </Link>
      </Stack>

    
    </Box>
  );
}

