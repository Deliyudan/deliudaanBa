import React from 'react';
import { Box, Button, Card, CardContent, CardActions, Grid, Typography, Chip } from '@mui/material';
import {
  ShieldOutlined,
  SettingsOutlined,
  ChatBubbleOutlineOutlined,
  ShareOutlined,
  LocalShippingOutlined,
  TwoWheelerOutlined,
  CheckCircle,
  FlightTakeoffOutlined,
  ForestOutlined,
  HouseSidingOutlined
} from '@mui/icons-material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
// To use this code, you'll need to have Material UI and its icons installed.
// You can install them with npm:
// npm install @mui/material @emotion/react @emotion/styled @mui/icons-material

// A custom card component for reusability
const ServiceCard = ({ icon, title, description, buttonText, buttonVariant, chipText, chipColor, chipIcon, onClick }) => (
  <Card
    elevation={1}
    sx={{
      borderRadius: '12px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 2,
      transition: 'box-shadow 0.3s ease-in-out',
      '&:hover': {
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
      },
      backgroundColor: chipText && chipColor === 'success' ? '#F6FFF9' : 'white'
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      {icon && React.cloneElement(icon, { sx: { color: '#6A5ACD', fontSize: 24 } })}
      {chipText && (
        <Chip
          label={chipText}
          size="small"
          sx={{
            backgroundColor: chipColor === 'success' ? '#E1F3E9' : 'white',
            color: chipColor === 'success' ? '#2E7D32' : 'inherit',
            fontWeight: 'bold',
            borderRadius: '8px',
            border: `1px solid ${chipColor === 'success' ? '#2E7D32' : 'transparent'}`,
            pl: chipIcon ? 0.5 : 1
          }}
          icon={chipIcon ? React.cloneElement(chipIcon, { sx: { color: '#2E7D32', fontSize: 16 } }) : null}
        />
      )}
    </Box>
    <CardContent sx={{ flexGrow: 1, p: 0, pt: 2 }}>
      <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {description}
      </Typography>
    </CardContent>
    <CardActions sx={{ p: 0, pt: 2 }}>
      <Button
        variant={buttonVariant || 'outlined'}
        sx={{
          color: buttonVariant === 'contained' ? 'white' : '#6A5ACD',
          borderColor: '#6A5ACD',
          borderRadius: '8px',
          fontWeight: 'bold',
          width: '100%',
          backgroundColor: buttonVariant === 'contained' ? '#6A5ACD' : 'transparent',
          '&:hover': {
            backgroundColor: buttonVariant === 'contained' ? '#5E4CBB' : 'rgba(106, 90, 205, 0.04)',
            borderColor: '#5E4CBB'
          }
        }}
        onClick={onClick}
      >
        {buttonText}
      </Button>
    </CardActions>
  </Card>
);

const Service = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Value Added Services */}

      <Box mb={4}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
          Value Added Services
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<ShieldOutlined />}
              title="Delivery Protect"
              description="Secure your shipments against loss and damages."
              buttonText="Activate Now"
              buttonVariant="contained"
              onClick={() => navigate('/b2b/service/protect')}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<SettingsOutlined />}
              title="RTO Predictor"
              description="Save on potential losses by identifying high return risk orders before shipping."
              buttonText="Configure"
              buttonVariant="contained"
              onClick={() => navigate('/b2b/service/rto-predictor')}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<WhatsAppIcon sx={{ color: '#069668' }} />}
              title="Communications"
              description="Improve deliverability by informing your customers about real time shipment updates."
              buttonText="Configure"
              buttonVariant="contained"
              onClick={() => navigate('/b2b/service/communications')}
            />
          </Grid>
        </Grid>
      </Box>

      {/* Channel Integration */}
      <Box mb={10}>
        <Grid container spacing={3}>
          {/* Channel Integration */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
              Channel Integration
            </Typography>
            <ServiceCard
              icon={<ShareOutlined />}
              title="Channel Integration"
              description="Pre-integrated with Shopify and WooCommerce - your orders get auto-fetched by Delhivery."
              buttonText="Activate Order Management to Enable"
              buttonVariant="contained"
            />
          </Grid>

          {/* Shop Now */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
              Shop Now
            </Typography>
            <ServiceCard
              icon={<ShareOutlined />}
              title="Shop Now"
              description="Ecommerce small shipments up to 100 maximum."
              buttonText="Activate Order Management to Enable"
              buttonVariant="contained"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Logistics Services */}
      <Box>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
          Logistics Services
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<TwoWheelerOutlined />}
              title="Direct Intracity"
              description="15 minute on-demand pickups at affordable prices."
              buttonText="Comming Soon" //Active Now
              buttonVariant="contained"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<LocalShippingOutlined />}
              title="Domestic Parcel"
              description="Deliver faster to the remotest corners of India and get assured 2 day COD remittances."
              chipText="Active"
              chipColor="success"
              chipIcon={<CheckCircle />}
              buttonText="Active"
              buttonVariant="contained"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<LocalShippingOutlined />}
              title="Domestic B2B Cargo"
              description="Ship with an eCommerce-like experience. Fast TAT. Great Prices."
              chipText="Active"
              chipColor="success"
              chipIcon={<CheckCircle />}
              buttonText="Active"
              buttonVariant="contained"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<FlightTakeoffOutlined />}
              title="Cross Border Express"
              description="Take your business global. Ship your products to across 220+ countries."
              chipText="Active"
              chipColor="success"
              chipIcon={<CheckCircle />}
              buttonText="Comming Soon" //Active
              buttonVariant="contained"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<HouseSidingOutlined />}
              title="Cross Border LCL"
              description="Import and Export B2B cargo with our Port Container shipping services."
              buttonText="Comming Soon" //Book Now
              buttonVariant="contained"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ServiceCard
              icon={<ForestOutlined />}
              title="Full Truck Load"
              description="Book a dedicated truck in just a few clicks to move your goods."
              buttonText="Comming Soon" //Submit Enquiry
              buttonVariant="contained"
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Service;
