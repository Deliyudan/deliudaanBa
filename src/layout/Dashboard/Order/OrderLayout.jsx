import { Typography, Container, Box, Paper } from '@mui/material';
import MultiStepOrder from '../../../pages/CreateOrder/Order/MultiStepOrder';

const stepLabels = ['Basic Details', 'Seller & Delivery Details', 'Select Shipping Partners'];

const OrderLayout = () => {
  return (
    <Container maxWidth="lg" sx={{ minHeight: '100vh', py: 3 }}>
      <Box sx={{ mt: 4 }}>
        <MultiStepOrder />
      </Box>
    </Container>
  );
};

export default OrderLayout;
