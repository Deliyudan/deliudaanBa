import { Typography, Container, Box, Paper, Breadcrumbs, Link } from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const DocumentKYCLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <Container maxWidth="lg" sx={{ minHeight: '100vh', py: 3 }}>
      <Box sx={{ mt: 4 }}>
        <Outlet />
      </Box>
    </Container>
  );
};

export default DocumentKYCLayout;
