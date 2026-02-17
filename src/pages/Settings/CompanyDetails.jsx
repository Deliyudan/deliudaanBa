// import React from 'react';
// import {
//     Box,
//     Typography,
//     Card,
//     CardContent,
//     Avatar,
//     Link,
// } from '@mui/material';
// import BusinessIcon from '@mui/icons-material/Business';

// const CompanyAddressCard = () => {
//     return (
//         <Card sx={{ maxWidth: 600, border: '1px solid #e0e0e0', borderRadius: 2 }}>
//             <CardContent>
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         borderBottom: '1px solid #e0e0e0',
//                         pb: 2,
//                         mb: 2,
//                     }}
//                 >
//                     <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />
//                     <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
//                         Company Address
//                     </Typography>
//                 </Box>

//                 <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
//                     <Box
//                         sx={{
//                             width: 80,
//                             height: 80,
//                             bgcolor: '#e0e0e0',
//                             borderRadius: 1,
//                             mr: 2,
//                             display: 'flex',
//                             justifyContent: 'center',
//                             alignItems: 'center',
//                             flexShrink: 0,
//                         }}
//                     >
//                         {/* Placeholder for the logo/image. This is where an uploaded image would go. */}
//                         <Typography variant="body2" color="text.secondary" align="center">
//                             Logo
//                         </Typography>
//                     </Box>
//                     <Box>
//                         <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
//                             YEDESHWARI LOGIC PRIVATE LIMITED
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                             DELIYUDAAN Franchise,
//                         </Typography>
//                         <Typography variant="body2" fontStyle="italic" color="text.secondary" sx={{ mt: 1 }}>
//                             *We'll use this logo on your packaging slip
//                         </Typography>
//                     </Box>
//                 </Box>

//                 <Link component="button" variant="body2" underline="none" sx={{ color: '#1976d2' }}>
//                     Add Image
//                 </Link>
//             </CardContent>
//         </Card>
//     );
// };

// export default CompanyAddressCard;



import React, { useState } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Avatar,
    Link,
    IconButton,
    TextField,
    Button,
    Stack,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const CompanyAddressCard = ({ 
    companyData = null, 
    onSave = () => {} 
}) => {
    // Default data structure
    const defaultCompanyData = {
        companyLogo: '',
        companyName: 'YEDESHWARI LOGIC PRIVATE LIMITED',
        companySubtitle: 'DELIYUDAAN Franchise',
        gstNumber: '',
        address: {
            street: '',
            city: '',
            state: '',
            country: '',
            pincode: ''
        }
    };

    // Initialize with props or default data
    const [company, setCompany] = useState(companyData || defaultCompanyData);
    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState({ ...company });
    const [isViewMode, setIsViewMode] = useState(false);

    // Handle edit mode
    const handleEditClick = () => {
        setEditedData({ ...company });
        setIsEditing(true);
        setIsViewMode(false);
    };

    // Handle view mode
    const handleViewClick = () => {
        setIsViewMode(true);
        setIsEditing(false);
    };

    // Handle save
    const handleSave = () => {
        setCompany(editedData);
        setIsEditing(false);
        setIsViewMode(false);
        
        // Call API to save data
        // This is where you'll make the API call
        onSave(editedData);
        
        console.log('Saving company data:', editedData);
        // API call example:
        // fetch('/api/admin/company', {
        //     method: 'PUT',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'Authorization': `Bearer ${token}`
        //     },
        //     body: JSON.stringify(editedData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     console.log('Success:', data);
        //     setCompany(data);
        // })
        // .catch(error => console.error('Error:', error));
    };

    // Handle cancel
    const handleCancel = () => {
        setEditedData({ ...company });
        setIsEditing(false);
        setIsViewMode(false);
    };

    // Handle input changes
    const handleInputChange = (field, value) => {
        setEditedData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle address input changes
    const handleAddressChange = (field, value) => {
        setEditedData(prev => ({
            ...prev,
            address: {
                ...prev.address,
                [field]: value
            }
        }));
    };

    // Handle image upload (you'll implement this with your file upload logic)
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            // Here you would upload the file to your server
            // For now, we'll create a local URL for preview
            const imageUrl = URL.createObjectURL(file);
            
            // Update the edited data
            setEditedData(prev => ({
                ...prev,
                companyLogo: imageUrl
            }));
            
            // In a real implementation, you would:
            // 1. Upload to your server
            // 2. Get back the URL from the server
            // 3. Update the companyLogo with that URL
        }
    };

    return (
        <Card sx={{ maxWidth: 600, border: '1px solid #e0e0e0', borderRadius: 2 }}>
            <CardContent>
                {/* Header with actions */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid #e0e0e0',
                        pb: 2,
                        mb: 2,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            Company Address
                        </Typography>
                    </Box>
                    
                    <Box>
                        {!isEditing && !isViewMode && (
                            <>
                                <IconButton 
                                    size="small" 
                                    onClick={handleEditClick}
                                    sx={{ mr: 1 }}
                                >
                                    <EditIcon />
                                </IconButton>
                                <IconButton 
                                    size="small" 
                                    onClick={handleViewClick}
                                >
                                    <VisibilityIcon />
                                </IconButton>
                            </>
                        )}
                        
                        {isEditing && (
                            <>
                                <IconButton 
                                    size="small" 
                                    onClick={handleSave}
                                    sx={{ mr: 1, color: 'success.main' }}
                                >
                                    <SaveIcon />
                                </IconButton>
                                <IconButton 
                                    size="small" 
                                    onClick={handleCancel}
                                    color="error"
                                >
                                    <CancelIcon />
                                </IconButton>
                            </>
                        )}
                        
                        {isViewMode && (
                            <IconButton 
                                size="small" 
                                onClick={() => setIsViewMode(false)}
                            >
                                <CancelIcon />
                            </IconButton>
                        )}
                    </Box>
                </Box>

                {/* Company Details */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                    {/* Logo Section */}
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
                            flexShrink: 0,
                            overflow: 'hidden',
                            position: 'relative'
                        }}
                    >
                        {company.companyLogo ? (
                            <img 
                                src={company.companyLogo} 
                                alt="Company Logo" 
                                style={{ 
                                    width: '100%', 
                                    height: '100%', 
                                    objectFit: 'cover' 
                                }} 
                            />
                        ) : (
                            <Typography variant="body2" color="text.secondary" align="center">
                                Logo
                            </Typography>
                        )}
                        
                        {/* Upload button (only in edit mode) */}
                        {isEditing && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    width: '100%',
                                    bgcolor: 'rgba(0,0,0,0.5)',
                                    textAlign: 'center',
                                    py: 0.5
                                }}
                            >
                                <input
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    id="logo-upload"
                                    type="file"
                                    onChange={handleImageUpload}
                                />
                                <label htmlFor="logo-upload">
                                    <Link 
                                        component="span" 
                                        variant="body2" 
                                        sx={{ 
                                            color: 'white', 
                                            cursor: 'pointer',
                                            fontSize: '0.75rem'
                                        }}
                                    >
                                        Upload
                                    </Link>
                                </label>
                            </Box>
                        )}
                    </Box>
                    
                    {/* Company Info */}
                    <Box sx={{ flexGrow: 1 }}>
                        {isEditing ? (
                            <>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Company Name"
                                    value={editedData.companyName}
                                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                                    margin="dense"
                                />
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Subtitle"
                                    value={editedData.companySubtitle}
                                    onChange={(e) => handleInputChange('companySubtitle', e.target.value)}
                                    margin="dense"
                                />
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="GST Number"
                                    value={editedData.gstNumber}
                                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                                    margin="dense"
                                />
                            </>
                        ) : (
                            <>
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    {company.companyName}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {company.companySubtitle}
                                </Typography>
                                {company.gstNumber && (
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        GST: {company.gstNumber}
                                    </Typography>
                                )}
                            </>
                        )}
                    </Box>
                </Box>

                {/* Address Section (only in view/edit modes) */}
                {(isEditing || isViewMode) && (
                    <Box sx={{ mt: 3, mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                            Address Details
                        </Typography>
                        
                        {isEditing ? (
                            <Stack spacing={1}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Street Address"
                                    value={editedData.address.street}
                                    onChange={(e) => handleAddressChange('street', e.target.value)}
                                />
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <TextField
                                        size="small"
                                        label="City"
                                        value={editedData.address.city}
                                        onChange={(e) => handleAddressChange('city', e.target.value)}
                                        sx={{ flex: 1 }}
                                    />
                                    <TextField
                                        size="small"
                                        label="State"
                                        value={editedData.address.state}
                                        onChange={(e) => handleAddressChange('state', e.target.value)}
                                        sx={{ flex: 1 }}
                                    />
                                </Box>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <TextField
                                        size="small"
                                        label="Country"
                                        value={editedData.address.country}
                                        onChange={(e) => handleAddressChange('country', e.target.value)}
                                        sx={{ flex: 1 }}
                                    />
                                    <TextField
                                        size="small"
                                        label="Pincode"
                                        value={editedData.address.pincode}
                                        onChange={(e) => handleAddressChange('pincode', e.target.value)}
                                        sx={{ flex: 1 }}
                                    />
                                </Box>
                            </Stack>
                        ) : (
                            <Box>
                                {company.address.street && (
                                    <Typography variant="body2" color="text.secondary">
                                        {company.address.street}
                                    </Typography>
                                )}
                                {(company.address.city || company.address.state) && (
                                    <Typography variant="body2" color="text.secondary">
                                        {company.address.city}{company.address.city && company.address.state ? ', ' : ''}{company.address.state}
                                    </Typography>
                                )}
                                {(company.address.country || company.address.pincode) && (
                                    <Typography variant="body2" color="text.secondary">
                                        {company.address.country}{company.address.country && company.address.pincode ? ' - ' : ''}{company.address.pincode}
                                    </Typography>
                                )}
                            </Box>
                        )}
                    </Box>
                )}

                {/* Add Image Link (only when not in edit mode and no logo exists) */}
                {!isEditing && !company.companyLogo && (
                    <Link 
                        component="button" 
                        variant="body2" 
                        underline="none" 
                        sx={{ color: '#1976d2' }}
                        onClick={handleEditClick}
                    >
                        Add Logo
                    </Link>
                )}

                {/* Footer note */}
                <Typography variant="caption" fontStyle="italic" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                    *We'll use this logo on your packaging slip
                </Typography>
            </CardContent>
        </Card>
    );
};

// Example usage in parent component:
/*
const ParentComponent = () => {
    const [companyInfo, setCompanyInfo] = useState(null);
    
    // Fetch data from API on component mount
    useEffect(() => {
        // Fetch company data from admin API
        const fetchCompanyData = async () => {
            try {
                const response = await fetch('/api/admin/company');
                const data = await response.json();
                setCompanyInfo(data);
            } catch (error) {
                console.error('Error fetching company data:', error);
            }
        };
        
        fetchCompanyData();
    }, []);
    
    const handleSaveCompanyData = async (data) => {
        try {
            const response = await fetch('/api/admin/company', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${yourAuthToken}`
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                const updatedData = await response.json();
                setCompanyInfo(updatedData);
                // Show success message
            } else {
                // Handle error
            }
        } catch (error) {
            console.error('Error saving company data:', error);
        }
    };
    
    return (
        <CompanyAddressCard 
            companyData={companyInfo}
            onSave={handleSaveCompanyData}
        />
    );
};
*/

export default CompanyAddressCard;