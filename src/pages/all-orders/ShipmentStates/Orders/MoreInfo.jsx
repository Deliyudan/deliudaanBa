import React from 'react';
import {
    Typography,
    IconButton,
    Box,
    Divider,
} from '@mui/material';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import CloseIcon from '@mui/icons-material/Close';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const transitData = [
    {
        time: '23 Aug 2025, 01:46 pm',
        description: 'Trip Arrived at Jodhpur_BasniPhase2_P (Rajasthan)',
        isLatest: false,
    },
    {
        time: '23 Aug 2025, 02:03 pm',
        description: 'Bag Received at Facility at Jodhpur_BasniPhase2_P (Rajasthan)',
        isLatest: false,
    },
    {
        time: '23 Aug 2025, 04:03 pm',
        description: 'Shipment Received at Facility at Jodhpur_BasniPhase2_P (Rajasthan)',
        isLatest: false,
    },
    {
        time: '23 Aug 2025, 04:06 pm',
        description: 'Added to Bag at Jodhpur_BasniPhase2_P (Rajasthan)',
        isLatest: false,
    },
    // 👇 add more items for testing scroll
    {
        time: '23 Aug 2025, 05:00 pm',
        description: 'Left Facility at Jodhpur_BasniPhase2_P (Rajasthan)',
        isLatest: false,
    },
    {
        time: '23 Aug 2025, 06:15 pm',
        description: 'Arrived at Jaipur Hub (Rajasthan)',
        isLatest: true,
    },
];

const TransitHistory = ({ onClose }) => {
    return (
        <Box
            sx={{
                backgroundColor: '#f5f5f5',
               // borderRadius: '12px', // Main container radius
                maxWidth: 500,
                // margin: 'auto',
                margin:"10px",
                overflow: 'hidden',
                boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
                maxHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                borderRadius:1
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 2,
                    flexShrink: 0,
                    borderRadius: '12px 12px 0 0', // Top corners for header
                }}
            >
                <Box>
                    <Typography variant="h5" fontWeight="bold">
                        Transaction History
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                        All tracking history details
                    </Typography>
                </Box>
                <IconButton size="small" onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </Box>

            {/* Thicker Divider */}
            <Divider sx={{ height: '2px', backgroundColor: '#e0e0e0' }} />

            {/* Scrollable Timeline */}
            <Box 
                sx={{
                    p: 2,
                    overflowY: 'auto',
                    flexGrow: 1,
                    borderRadius: 5,
                    // borderRadius: '0 0 12px 12px', // Bottom corners for scrollable box
                    // Scrollbar styles
                    '::-webkit-scrollbar': {
                        width: '8px',
                    },
                    '::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '10px',
                    },
                    '::-webkit-scrollbar-thumb': {
                        background: '#c4c4c4',
                        borderRadius: '10px',
                    },
                    '::-webkit-scrollbar-thumb:hover': {
                        background: '#a8a8a8',
                    },
                }}
            >
                <Timeline sx={{ p: 0, m: 0 }}>
                    {transitData.map((item, index) => (
                        <TimelineItem key={index}>
                            <TimelineSeparator>
                                <TimelineDot
                                    variant={item.isLatest ? 'filled' : 'outlined'}
                                    color={item.isLatest ? 'primary' : 'inherit'}
                                >
                                    {item.isLatest && <LocalShippingIcon sx={{ fontSize: '1.2rem' }} />}
                                </TimelineDot>
                                {index < transitData.length - 1 && <TimelineConnector />}
                            </TimelineSeparator>
                            <TimelineContent sx={{ py: '12px', px: 2 }}>
                                <Typography variant="body1" fontWeight="bold">
                                    {item.time}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {item.description}
                                </Typography>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline>
            </Box>
        </Box>
    );
};

export default TransitHistory;