import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Typography,
  Divider,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Forward as ForwardIcon,
  UploadFile as UploadFileIcon,
} from '@mui/icons-material';

const iconStyle = {
  fontSize: 48,
  color: 'primary.main',
};

const stepContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
};

const stepIconStyle = {
  width: 80,
  height: 80,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.04)',
  borderRadius: '50%',
  mb: 2,
};

const stepConnectorStyle = {
  content: '""',
  width: '100%',
  height: '2px',
  backgroundColor: 'rgba(0, 0, 0, 0.12)',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: -1,
};

function FetchAWBNumbersB2B() {
  const [awbCount, setAwbCount] = useState('');

  const handleInputChange = (event) => {
    setAwbCount(event.target.value);
  };

  const handleFetchClick = () => {
    console.log(`Fetching ${awbCount} AWB numbers...`);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Fetch AWB Numbers
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                How many AWBs you want ?
              </Typography>
              <TextField
                fullWidth
                label="Enter the number of AWBs"
                variant="outlined"
                value={awbCount}
                onChange={handleInputChange}
                type="number"
                sx={{ mb: 1 }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                You can request maximum of 50 AWBs
              </Typography>
              <Button
                variant="contained"
                onClick={handleFetchClick}
                disabled={!awbCount }//|| awbCount.length > 50
              >
                Fetch AWBs
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={8}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Instructions to use
              </Typography>
              <Grid container spacing={2} alignItems="center">
                {[
                  {
                    icon: <DownloadIcon sx={iconStyle} />,
                    text: 'Fetch & Download AWBs as a CSV',
                  },
                  {
                    icon: <ForwardIcon sx={iconStyle} />,
                    text: 'Go to Forward/Reverse orders',
                  },
                  {
                    icon: <DownloadIcon sx={iconStyle} />,
                    text: 'Download Bulk Upload CSV Template',
                  },
                  {
                    icon: <UploadFileIcon sx={iconStyle} />,
                    text: 'Add AWB along with order/shipment details',
                  },
                  {
                    icon: <UploadFileIcon sx={iconStyle} />,
                    text: 'Upload the CSV to create order/shipment',
                  },
                ].map((step, index, arr) => (
                  <Grid item xs={12} sm={2.4} key={index} sx={{ position: 'relative' }}>
                    <Box sx={stepContainerStyle}>
                      <Box sx={stepIconStyle}>
                        {step.icon}
                      </Box>
                      <Typography variant="body2">{step.text}</Typography>
                    </Box>
                    {index < arr.length - 1 && (
                      <Divider
                        orientation="horizontal"
                        flexItem
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '100%',
                          width: '100%',
                          height: '2px',
                          backgroundColor: 'rgba(0, 0, 0, 0.12)',
                          transform: 'translateY(-50%)',
                          display: { xs: 'none', sm: 'block' },
                          ml: 1,
                        }}
                      />
                    )}
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default FetchAWBNumbersB2B;