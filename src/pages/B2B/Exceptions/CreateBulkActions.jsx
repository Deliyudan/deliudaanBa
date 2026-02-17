import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Select,
    MenuItem,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Box,
    Link,
    SvgIcon,
    Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

// Custom SVG icon for the upload component
const UploadIcon = (props) => (
    <SvgIcon {...props}>
        <path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6-2.618L14.414 8L12 5.586 9.586 8 11 9.414V14h2V9.414l-1.618 1.618z" />
    </SvgIcon>
);

const BulkActionsDialog = ({ open, handleClose }) => {
    const [action, setAction] = React.useState('re-attempt');

    const handleActionChange = (event) => {
        setAction(event.target.value);
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Bulk Actions on Other Actionable Orders
                </Typography>
                <IconButton aria-label="close" onClick={handleClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ p: 3, pt: 1, pb: 0, '&::webkit-scrollbar': { display: 'none' } }}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel id="action-select-label">Select Action to perform</InputLabel>
                    <Select
                        labelId="action-select-label"
                        id="action-select"
                        value={action}
                        onChange={handleActionChange}
                        // This is the line that fixes the issue
                        label="Select Action to perform"
                    >
                        <MenuItem value="re-attempt">Re-attempt</MenuItem>
                        <MenuItem value="cancel">Cancel</MenuItem>
                    </Select>
                </FormControl>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                        Add AWBs to process (Max 200)
                    </Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="Add the AWBs where a delivery re-attempt is needed - Separated by commas"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: 'rgba(0, 0, 0, 0.23)',
                                },
                                '&:hover fieldset': {
                                    borderColor: 'rgba(0, 0, 0, 0.23)',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#1976d2',
                                },
                            },
                        }}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                        <Typography variant="body2">
                            0/200
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                    <Link href="#" variant="body2" underline="hover">
                        Clear AWBs with errors
                    </Link>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="body2" align="center" sx={{ color: 'text.secondary', mb: 2 }}>
                    More than 200 AWBs? You can upload a CSV (upto 5000 AWBs)
                </Typography>

                <Box
                    sx={{
                        border: '2px dashed #e0e0e0',
                        borderRadius: 2,
                        p: 1,
                        textAlign: 'center',
                        backgroundColor: '#fafafa',
                        cursor: 'pointer',
                        '&:hover': {
                            borderColor: '#bdbdbd',
                        },
                    }}
                >
                    <UploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        Upload list of AWB (CSV)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        or drag and drop upto 5000 AWBs (Max 1MB)
                    </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Not sure what to upload? <Link href="#" underline="hover">Download Sample CSV file</Link>
                    </Typography>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 1 }}>
                <Button variant="contained" color="primary" sx={{ width: '100%' }}>
                    Take Actions for all AWBs
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default BulkActionsDialog;