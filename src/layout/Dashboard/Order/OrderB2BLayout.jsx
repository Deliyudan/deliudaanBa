import {
    Typography,
    Container,
    Box,
    Paper,
    Breadcrumbs,
    Link
} from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const OrderLayoutB2B = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const breadcrumbLinks = [
        { label: "Create New Order", path: "/b2b/new/order" },
        { label: "Create Order Details for B2B", path: "/b2b/new/create-order-details" },
        { label: "Choose Shipping Partners", path: "/b2b/new/choose-shipping-partners" }
    ];

    return (
        <Container maxWidth="lg" sx={{ minHeight: "100vh", py: 3 }}>
            <Paper
                elevation={3}
                sx={{
                    p: { xs: 2, md: 3 },
                    borderRadius: 3,
                    background: "#F3F4F6",
                    position: "sticky",
                    border: "none",
                    top: 0,
                    zIndex: 1100
                }}
            >
                <Breadcrumbs aria-label="breadcrumb">
                    {breadcrumbLinks.map((crumb, idx) => {
                        const isLast = location.pathname === crumb.path;
                        return isLast ? (
                            <Typography key={crumb.path} color="text.primary">
                                {crumb.label}
                            </Typography>
                        ) : (
                            <Link
                                key={crumb.path}
                                underline="hover"
                                sx={{ cursor: "pointer" }}
                                onClick={() => navigate(crumb.path)}
                            >
                                {crumb.label}
                            </Link>
                        );
                    })}
                </Breadcrumbs>
            </Paper>

            <Box sx={{ mt: 4 }}>
                <Outlet />
            </Box>
        </Container>
    );
};

export default OrderLayoutB2B;
