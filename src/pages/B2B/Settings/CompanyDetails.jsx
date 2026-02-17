import React from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Avatar,
    Link,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';

const CompanyAddressCardB2B = () => {
  return (
    <Card sx={{ maxWidth: 600, border: '1px solid #e0e0e0', borderRadius: 2 }}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid #e0e0e0',
            pb: 2,
            mb: 2
          }}
        >
          <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
            Company Address
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              bgcolor: '#e0e0e0',
              borderRadius: 1,
              mr: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexShrink: 0
            }}
          >
            {/* Placeholder for the logo/image. This is where an uploaded image would go. */}
            <Typography variant="body2" color="text.secondary" align="center">
              Logo
            </Typography>
          </Box>
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              YEDESHWARI LOGIC PRIVATE LIMITED
            </Typography>
            <Typography variant="body2" color="text.secondary">
              DELIYUDAAN Franchise,
            </Typography>
            <Typography variant="body2" fontStyle="italic" color="text.secondary" sx={{ mt: 1 }}>
              *We'll use this logo on your packaging slip
            </Typography>
          </Box>
        </Box>

        <Link component="button" variant="body2" underline="none" sx={{ color: '#1976d2' }}>
          Add Image
        </Link>
      </CardContent>
    </Card>
  );
};

export default CompanyAddressCardB2B;
