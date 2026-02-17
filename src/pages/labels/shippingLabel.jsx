import React, { useRef } from 'react';
import {
    Box,
    Typography,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Paper,
    Button,
} from '@mui/material';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import { useReactToPrint } from 'react-to-print';

const styles = {
    container: {
        width: 740,
        margin: '0 auto 15px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        '@media print': {
            pageBreakAfter: 'always',
        },
    },
    table: {
        width: '48%',
        boxSizing: 'border-box',
        marginBottom: 10,
        '@media print': {
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
        },
    },
    border: {
        border: '1px solid #000000',
    },
    border3Sides: {
        borderRight: '1px solid #000000',
        borderBottom: '1px solid #000000',
        borderLeft: '1px solid #000000',
    },
    borderRight: {
        borderRight: '1px solid #000000',
    },
    cell: {
        fontSize: 11,
        verticalAlign: 'top',
        border: 'none',
        padding: 5,
    },
    h4: {
        fontSize: 16,
        fontWeight: 'bold',
        margin: 0,
    },
    bold: {
        fontWeight: 'bold',
        fontSize: 15,
    },
    awbNumber: {
        letterSpacing: 5,
        display: 'flex',
        justifyContent: 'center',
        fontWeight: 'bold',
    },
    logo: {
        maxWidth: '120px',
    },
    printButton: {
        backgroundColor: 'rgba(0, 122, 255, 0.1)',
        color: '#007aff',
        borderRadius: '5px 5px 0 0',
    },
};

const ShippingLabel = () => {
    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        pageStyle: `@media print { .no-print { display: none; } }`,
    });

    return (
        <Box>
            <Grid container justifyContent="center" sx={{ mb: 2 }} className="no-print">
                <Button onClick={handlePrint} variant="text" sx={styles.printButton} startIcon={<LocalPrintshopIcon />}>
                    Print
                </Button>
            </Grid>
            <Box ref={componentRef}>
                <Grid container spacing={1} sx={styles.container}>
                    <Grid item xs={12} sm={6}>
                        <Paper sx={styles.table}>
                            {/* Header Table */}
                            <TableContainer component={Paper} sx={styles.border}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={styles.cell}>
                                                <img src="main-logo.png" alt="Yedeshwari" style={styles.logo} />
                                            </TableCell>
                                            <TableCell sx={styles.cell} align="right">
                                                <img src="../../partner_logo/Delhivery.jpg" alt="Delhivery" style={styles.logo} />
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* AWB and PIN Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, width: '80%' }}>
                                                <Typography align="center">AWB Number</Typography>
                                                <Typography align="center">
                                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAAAeCAQAAACfvNoDAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAJRJREFUaN7t0TkOgCAABdGP978zFFIQAkLsJpnXuLAZp6TmVZLUfk2/zzA2vpvn5vD8Z6+bsdtzy2bdap/VmmzOqIuxr284/avd3PEbprlPhGZAOAPCGRDOgHAGhDMgnAHhDAhnQDgDwhkQzoBwBoQzIJwB4QwIZ0A4A8IZEM6AcAaEMyCcAeEMCGdAOAPCGRDOgHAN0cwfO/PN6ssAAAAASUVORK5CYII=" alt="Barcode" />
                                                </Typography>
                                                <Typography sx={styles.awbNumber}>39173710004270</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, width: '30%', verticalAlign: 'middle' }} align="center">
                                                <Typography sx={styles.bold}>390007</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Shipping Address and Payment Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, width: '75%' }}>
                                                <Typography sx={styles.bold}>Shipping Address</Typography>
                                                <Typography variant="body2">
                                                    APARINDUSTRIES LIMITED, 301/306, Panorama complex R.C. Dutt Road, Alkapuri Vadodara, Gujrat<br />
                                                    8105194104, Gujrat, PIN: 390007
                                                </Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, width: '25%' }}>
                                                <Typography sx={styles.bold}>Pre-paid</Typography>
                                                <Typography sx={styles.bold}>Express</Typography>
                                                <Typography sx={styles.bold}>INR 100 /-</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Seller and Date Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, width: '75%' }}>
                                                <Typography sx={styles.bold}>Seller:</Typography>
                                                <Typography variant="body2">Yogesh Mengade</Typography>
                                                <Typography sx={styles.bold}>Address:</Typography>
                                                <Typography variant="body2">Yedeshwari Mobile Shop, Beed,Beed, Neknoor,Beed,431125</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, width: '25%' }}>
                                                <Typography sx={styles.bold}>Date:</Typography>
                                                <Typography variant="body2">01-09-2025 21:06:03</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Product and Price Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight, borderBottom: '1px solid' }}>
                                                <Typography sx={styles.bold}>Product(qt)</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight, borderBottom: '1px solid' }}>
                                                <Typography sx={styles.bold}>Price</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, borderBottom: '1px solid' }}>
                                                <Typography sx={styles.bold}>Total</Typography>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight, borderBottom: '1px solid' }}>
                                                <Typography variant="body2">dakumed (1)</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight, borderBottom: '1px solid' }}>
                                                <Typography variant="body2">INR 100 /-</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, borderBottom: '1px solid' }}>
                                                <Typography variant="body2">INR 100 /-</Typography>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight }}>
                                                <Typography sx={styles.bold}>Total</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell, ...styles.borderRight }}>
                                                <Typography sx={styles.bold}>INR 100 /-</Typography>
                                            </TableCell>
                                            <TableCell sx={{ ...styles.cell }}>
                                                <Typography sx={styles.bold}>INR 100 /-</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Barcode Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAATgAAAAeCAQAAAAS9Mp+AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAKxJREFUeNrt0jEOgzAQAMEj//8zKZICITBUW800BHSxsdht9vnZZmb/X+f0ew7P5jR/9d+5uX+aPc6s1jnOzsX93Mys9lrN3r3/mz1Xazy925uzrdZ+OvPVuVffcbXn03r/55+BkOBICY6U4EgJjpTgSAmOlOBICY6U4EgJjpTgSAmOlOBICY6U4EgJjpTgSAmOlOBICY6U4EgJjpTgSAmOlOBICY6U4EgJjtQXzGQrO/tN/wsAAAAASUVORK5CYII=" alt="Barcode" />
                                                <Typography sx={{ ...styles.bold, fontSize: 15 }}>YED2526-0143</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Return Address Table */}
                            <TableContainer component={Paper} sx={styles.border3Sides}>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ ...styles.cell, padding: '6px' }}>
                                                <Typography sx={{ ...styles.bold, display: 'inline' }}>Return address : </Typography>
                                                <Typography sx={{ display: 'inline', fontSize: 10 }}>Yedeshwari Mobile Shop , Beed,Beed, Neknoor,Beed,431125.</Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>

                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
};

export default ShippingLabel;