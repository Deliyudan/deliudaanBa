// ==============================|| Finances Layout Component ||============================== //

import { Container, Box, } from '@mui/material';


import { Outlet } from 'react-router-dom';

const FinancesLayoutB2B = () => {

    return (
        <Container maxWidth="lg" className="min-h-screen py-6">
            {/* This is where nested routes will render */}
            <Box sx={{ mt: 4 }}>
                <Outlet />
            </Box>
        </Container>
    );
};

export default FinancesLayoutB2B;
