import { Container, Box, } from '@mui/material';


import { Outlet } from 'react-router-dom';

const MyOrdersLayoutB2B = () => {

    return (
        <Container maxWidth="lg" className="min-h-screen py-6">
            {/* This is where nested routes will render */}
            <Box sx={{ mt: 4 }}>
                <Outlet />
            </Box>
        </Container>
    );
};

export default MyOrdersLayoutB2B;