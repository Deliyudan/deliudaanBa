import React, { useState, useEffect, useRef } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Box,
    Button,
    TextField,
    Grid,
    Paper,
    Breadcrumbs,
    Link,
    CssBaseline,
    InputAdornment,
    IconButton,
    Avatar,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Modal,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider,
    List,
    ListItem,
    ListItemText
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ProductDialog from './Order/ProductDialog'; // popup component
import { ArrowBack, Search, AccountCircle } from '@mui/icons-material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ItemDetailsModal from './Order/ItemDetails';
import { v4 as uuidv4 } from 'uuid';

{
    /* <ItemDetailsModal open={open} handleClose={() => setOpen(false)} /> */
}

// Define a custom color palette similar to the image
const theme = {
    palette: {
        primary: {
            main: '#673ab7' // A purple color
        },
        secondary: {
            main: '#9575cd'
        },
        background: {
            default: '#f3f4f6',
            paper: '#ffffff'
        },
        text: {
            primary: '#333333'
        }
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none'
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                        backgroundColor: '#ffffff'
                    }
                }
            }
        }
    }
};

const Header = ({ onSearchChange }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
        onSearchChange(event.target.value);
    };

    return (
        <AppBar position="static" color="transparent" elevation={0} sx={{ backgroundColor: theme.palette.background.default, py: 2 }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Search Bar */}
                <TextField
                    variant="outlined"
                    placeholder="Search by LRN/AWB no"
                    value={searchTerm}
                    onChange={handleSearch}
                    size="small"
                    sx={{
                        flexGrow: 1,
                        maxWidth: '500px',
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 8,
                        '& .MuiOutlinedInput-root': {
                            paddingLeft: 1
                        }
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search sx={{ color: theme.palette.text.secondary }} />
                            </InputAdornment>
                        )
                    }}
                />
            </Toolbar>
        </AppBar>
    );
};

const FormSection = ({ title, children }) => (
    <Paper elevation={1} sx={{ p: 4, mb: 4, mt: 2 }}>
        <Typography variant="h6" sx={{ color: theme.palette.text.primary, mb: 3 }}>
            {title}
        </Typography>
        {children}
    </Paper>
);

const NewOrder = () => {
    // State to simulate available pickup points and the selected one
    const [pickupPoints, setPickupPoints] = useState([
        { id: '1', name: 'DellyudaaN (First floor in front of SBI Bank Neknoor Beed)' },
        { id: '2', name: 'Another Pickup Point (Street Name, City)' }
    ]);
    const [selectedPickupPoint, setSelectedPickupPoint] = useState(pickupPoints.length > 0 ? pickupPoints[0].id : '');
    const [deliveryType, setDeliveryType] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleSearchChange = (term) => {
        // You would implement your search logic here
        console.log('Searching for:', term);
    };

    const handleBackClick = () => {
        // You would implement navigation logic here
        console.log('Navigating back to Shipping Partners');
    };

    const handleAddOrder = () => {
        // You would implement form submission logic here
        console.log('Order added!');
    };

    const handleDeliveryTypeChange = (event) => {
        setDeliveryType(event.target.value);
    };

    const handlePickupPointChange = (event) => {
        setSelectedPickupPoint(event.target.value);
    };

    const handleOpenCreateModal = () => {
        setIsCreateModalOpen(true);
    };

    const handleCloseCreateModal = () => {
        setIsCreateModalOpen(false);
    };

    const [search, setSearch] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [products, setProducts] = useState([]);
    const dropdownRef = useRef(null);
    // Function to handle selecting a product from the search dropdown.
    const handleSelectProduct = (product) => {
        setProducts((prevProducts) => {
            const existingProduct = prevProducts.find((p) => p.id === product.id);
            if (existingProduct) {
                // If product already exists, just increase the quantity.
                return prevProducts.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
            } else {
                // Otherwise, add the new product to the list.
                return [...prevProducts, { ...product, qty: 1 }];
            }
        });
        setSearch('');
        setShowDropdown(false);
    };

    // Function to handle changing the quantity of a selected product.
    const handleQtyChange = (id, newQty) => {
        setProducts((prevProducts) => prevProducts.map((p) => (p.id === id ? { ...p, qty: Number(newQty) } : p)));
    };

    const allProducts = [
        { id: 1, name: 'product2', sku: 'sssss', price: 12 },
        { id: 2, name: 'item', sku: 'sku_item', price: 1200 },
        { id: 3, name: 'baggg', sku: 'bag_sku', price: 1000 },
        { id: 4, name: 'itemx', sku: 'xxxx', price: 100 },
        { id: 5, name: 'baggg', sku: 'bag_sku', price: 1000 },
        { id: 6, name: 'itemx', sku: 'xxxx', price: 100 },
        { id: 7, name: 'baggg', sku: 'bag_sku', price: 1000 },
        { id: 4, name: 'itemx', sku: 'xxxx', price: 100 },
        { id: 3, name: 'baggg', sku: 'bag_sku', price: 1000 },
        { id: 4, name: 'itemx', sku: 'xxxx', price: 100 },
        { id: 3, name: 'baggg', sku: 'bag_sku', price: 1000 },
        { id: 4, name: 'itemx', sku: 'xxxx', price: 100 }
    ];

    // Delete product
    const handleDelete = (index) => {
        if (products.length > 1) {
            setProducts((prev) => prev.filter((p) => p.id !== id));
        }
    };
    const [expanded, setExpanded] = useState(false);

    const handleAccordionChange = () => {
        setExpanded((prev) => !prev);
    };

    const handleClickAway = () => {
        if (expanded) {
            setExpanded(false);
        }
    };

    // State to control the visibility of the modal dialog.
    const [openDialog, setOpenDialog] = useState(false);

    // Function to handle opening the dialog.
    const handleOpen = () => {
        setOpenDialog(true);
    };

    // Function to handle closing the dialog.
    const handleClose = () => {
        setOpenDialog(false);
    };

    const handleAddItem = (newItem) => {
        setProducts((prevProducts) => [
            ...prevProducts,
            {
                ...newItem,
                id: uuidv4(), // unique id for each product
                qty: 1 // default quantity
            }
        ]);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <Box
            sx={{
                backgroundColor: theme.palette.background.default,
                minHeight: '100vh',
                fontFamily: 'Inter, sans-serif'
            }}
        >
            <CssBaseline />

            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Button variant="contained" startIcon={<ArrowBack />} sx={{ mb: 4, bgcolor: theme.palette.primary.main }} onClick={handleBackClick}>
                    Back to Shipping Partners
                </Button>

                {/* AWB details */}

                {/* field radio button automatice and manual */}
                <FormSection title="AWB Details">
                    <Grid container spacing={4}>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                LR Number*
                            </Typography>
                            <TextField variant="outlined" size="small" placeholder="Order ID" sx={{ width: '200px' }} />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary">
                                Pickup Point*
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {/* Conditional rendering for pickup point input */}
                                {pickupPoints.length > 0 ? (
                                    <FormControl sx={{ flexGrow: 1 }} size="small">
                                        <InputLabel>Select Pickup Point</InputLabel>
                                        <Select value={selectedPickupPoint} onChange={handlePickupPointChange} label="Select Pickup Point">
                                            {pickupPoints.map((point) => (
                                                <MenuItem key={point.id} value={point.id}>
                                                    {point.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                ) : (
                                    <TextField fullWidth variant="outlined" size="small" placeholder="No pickup points available" disabled />
                                )}
                                {/* Both View and Create buttons are now always visible */}
                                <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                                    View
                                </Button>
                                <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }} onClick={handleOpenCreateModal}>
                                    Create
                                </Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Delivery Type*
                            </Typography>
                            <FormControl size="small" sx={{ width: '200px' }}>
                                <InputLabel>Select Delivery Type</InputLabel>
                                <Select value={deliveryType} onChange={handleDeliveryTypeChange} label="Select Delivery Type">
                                    <MenuItem value="Home to Home">Home to Home</MenuItem>
                                    <MenuItem value="Office to Office">Office to Office</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </FormSection>

                {/* Form Sections */}
                <FormSection title="Order Details">
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Order ID Number*
                            </Typography>
                            <TextField variant="outlined" size="small" placeholder="Order ID" sx={{ width: '200px' }} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary">
                                Pickup Point*
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {/* Conditional rendering for pickup point input */}
                                {pickupPoints.length > 0 ? (
                                    <FormControl sx={{ flexGrow: 1 }} size="small">
                                        <InputLabel>Select Pickup Point</InputLabel>
                                        <Select value={selectedPickupPoint} onChange={handlePickupPointChange} label="Select Pickup Point">
                                            {pickupPoints.map((point) => (
                                                <MenuItem key={point.id} value={point.id}>
                                                    {point.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                ) : (
                                    <TextField fullWidth variant="outlined" size="small" placeholder="No pickup points available" disabled />
                                )}
                                {/* Both View and Create buttons are now always visible */}
                                <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }}>
                                    View
                                </Button>
                                <Button variant="outlined" size="small" sx={{ whiteSpace: 'nowrap' }} onClick={handleOpenCreateModal}>
                                    Create
                                </Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Delivery Type*
                            </Typography>
                            <FormControl size="small" sx={{ width: '200px' }}>
                                <InputLabel>Select Delivery Type</InputLabel>
                                <Select value={deliveryType} onChange={handleDeliveryTypeChange} label="Select Delivery Type">
                                    <MenuItem value="Home to Home">Home to Home</MenuItem>
                                    <MenuItem value="Office to Office">Office to Office</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </FormSection>

                <FormSection title="Seller Details">
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Seller Name*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller Name" />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Seller Address*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller Address" />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Seller GSTIN
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Seller GST No" />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Seller Mobile Number*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Mobile Number" />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Typography variant="body2" color="text.secondary">
                                Business Name*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Business Name" />
                        </Grid>
                    </Grid>
                </FormSection>

                <FormSection>
                    <Box>
                        <Typography variant="h6" gutterBottom>
                            Product Details
                        </Typography>

                        {/* Search Bar */}
                        <Box sx={{ position: 'relative' }}>
                            <TextField
                                fullWidth
                                variant="outlined"
                                size="small"
                                placeholder="Search by product name"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setShowDropdown(true);
                                }}
                                onFocus={() => setShowDropdown(true)}
                            />

                            {/* Dropdown List */}
                            {showDropdown && (
                                <Paper
                                    sx={{
                                        position: 'absolute',
                                        top: '100%',
                                        left: 0,
                                        right: 0,
                                        width: '100%',
                                        maxHeight: 100, // total height (including products + Add item)
                                        display: 'flex',
                                        flexDirection: 'column',
                                        zIndex: 10
                                    }}
                                >
                                    {/* Scrollable product list */}
                                    <Box sx={{ flex: 1, overflowY: 'auto' }}>
                                        {allProducts
                                            .filter(
                                                (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
                                            )
                                            .map((product) => (
                                                <MenuItem key={product.id} onClick={() => handleSelectProduct(product)}>
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            width: '100%'
                                                        }}
                                                    >
                                                        <Box>
                                                            <Typography>{product.name}</Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {product.sku}
                                                            </Typography>
                                                        </Box>
                                                        <Typography>₹{product.price}</Typography>
                                                    </Box>
                                                </MenuItem>
                                            ))}
                                    </Box>

                                    <Divider />
                                </Paper>
                            )}
                        </Box>

                        <Typography variant="body2" color="text.secondary" mt={2} mb={2}>
                            Add the products you want to ship. This cannot be modified once the order is created.
                        </Typography>

                        {/* Selected Products - form grows as list grows */}
                        {products.map((p) => (
                            <Paper
                                key={p.id}
                                sx={{
                                    mt: 2,
                                    p: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Box>
                                    <Typography fontWeight="bold">{p.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        item name {p.sku}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Pecentage 10%
                                    </Typography>
                                </Box>

                                <Typography>₹{p.price}</Typography>

                                <TextField
                                    type="number"
                                    size="small"
                                    value={p.qty}
                                    onChange={(e) => handleQtyChange(p.id, e.target.value)}
                                    sx={{ width: 60 }}
                                    inputProps={{ min: 1 }}
                                />

                                <Typography>₹{(p.price * p.qty).toFixed(2)}</Typography>

                                {products.length > 1 && (
                                    <IconButton onClick={() => handleDelete(p.id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                )}
                            </Paper>
                        ))}
                    </Box>
                    {/* Centered Add Item button - always below list */}
                    <Box display="flex" bottom={1} justifyContent="center" mt={2} mb={2}>
                        <Button variant="contained" onClick={handleOpen}>
                            Add Item
                        </Button>
                    </Box>
                    {/* The ItemDetailsModal component. Its visibility is controlled by the 'openDialog' state. */}
                    <ItemDetailsModal open={openDialog} handleClose={handleClose} handleAddItem={handleAddItem} />
                </FormSection>

                <Accordion sx={{ borderRadius: 2, boxShadow: 2 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="h6" fontWeight="bold">
                            Order Summary
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Paper elevation={0} sx={{ p: 2, width: '100%' }}>
                            {/* Product 1 */}
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Box>
                                    <Typography fontWeight="bold">product2</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        1 × ₹12.00 | Discount: 0% | Tax: 18%
                                    </Typography>
                                </Box>
                                <Typography fontWeight="500">₹14.16</Typography>
                            </Box>

                            {/* Product 2 */}
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Box>
                                    <Typography fontWeight="bold">baggg</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        1 × ₹1000.00 | Discount: 0% | Tax: 0%
                                    </Typography>
                                </Box>
                                <Typography fontWeight="500">₹1000.00</Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            {/* Subtotal */}
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography fontWeight="500">Sub-total for Products</Typography>
                                <Typography fontWeight="500">₹1014.16</Typography>
                            </Box>

                            {/* Other Charges */}
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography fontWeight="500">Other Charges</Typography>
                                <Typography fontWeight="500">₹0.00</Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            {/* Total Order Value */}
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography fontWeight="bold">Total Order Value</Typography>
                                <Typography fontWeight="bold">₹1014.16</Typography>
                            </Box>

                            {/* Collectable Amount */}
                            <Box display="flex" justifyContent="space-between" mb={2}>
                                <Typography fontWeight="bold">Collectable Amount</Typography>
                                <Typography fontWeight="bold">₹1014.16</Typography>
                            </Box>

                            {/* Note */}
                            <Typography variant="body2" color="text.secondary">
                                Note: All the Prices/Charges are inclusive of GST.
                            </Typography>
                        </Paper>
                    </AccordionDetails>
                </Accordion>

                <FormSection title="Destination Details">
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="body2" color="text.secondary">
                                Consignee GSTIN
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Consignee GSTIN" />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="body2" color="text.secondary">
                                Customer Name*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Customer Name" />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="body2" color="text.secondary">
                                Phone Number*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Phone Number" />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="body2" color="text.secondary">
                                Alternet Phone Number*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Phone Number" />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" color="text.secondary">
                                Email Address
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Email" />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" color="text.secondary">
                                Address*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Enter Address" />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" color="text.secondary">
                                City*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Khandwa" />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" color="text.secondary">
                                State*
                            </Typography>
                            <TextField fullWidth variant="outlined" size="small" placeholder="Madhya Pradesh" />
                        </Grid>
                    </Grid>
                </FormSection>

                {/* Add Order Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Button
                        variant="contained"
                        sx={{
                            bgcolor: '#66bb6a', // A green color for the button
                            color: 'white',
                            px: 6,
                            py: 1.5,
                            '&:hover': {
                                bgcolor: '#5cb85d'
                            }
                        }}
                        onClick={handleAddOrder}
                    >
                        Add Order
                    </Button>
                </Box>
            </Container>

            {/* Create Pickup Point Modal */}
            <Modal
                open={isCreateModalOpen}
                onClose={handleCloseCreateModal}
                aria-labelledby="create-pickup-point-modal-title"
                aria-describedby="create-pickup-point-modal-description"
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 400,
                        bgcolor: 'background.paper',
                        border: '2px solid #000',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >
                    <Typography id="create-pickup-point-modal-title" variant="h6" component="h2">
                        Create Pickup Point
                    </Typography>
                    <Typography id="create-pickup-point-modal-description" sx={{ mt: 2 }}>
                        This is a placeholder for the "Create Pickup Point" form.
                    </Typography>
                    <Button variant="contained" onClick={handleCloseCreateModal} sx={{ mt: 2 }}>
                        Close
                    </Button>
                </Box>
            </Modal>
        </Box>
    );
};

export default NewOrder;
