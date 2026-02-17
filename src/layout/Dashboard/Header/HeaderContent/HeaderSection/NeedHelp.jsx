import * as React from 'react';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import {
    Link
} from "@mui/material";
import { HelpCircle } from "lucide-react";
import { styled } from '@mui/material/styles';

// 1. Create a styled component for the custom tooltip
const SpeechBubbleTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: '#00A2C9',
        color: theme.palette.common.white, // Ensure text is readable against the dark background
        boxShadow: theme.shadows[1],
        fontSize: 14,
        padding: '8px 16px',
        borderRadius: '16px', // Rounded corners for the bubble
        textAlign: 'center',
    },
    [`& .${tooltipClasses.arrow}`]: {
        color: '#00A2C9', // Match the arrow color to the background
    },
}));

export default function SpeechBubblePopupNeedHelp() {
    return (
        <SpeechBubbleTooltip
            title="A brand new Al assistant to help you with your queries related to Shiprocket and E-commerce."
            arrow
            placement="bottom"
        >
            <Link
                href="/free-credit-score"
                underline="none"
                sx={{
                    color: "#6964E1",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontWeight: 600,
                    fontSize: "0.85rem", // ✅ smaller text
                    whiteSpace: "nowrap", // ✅ stays in one line
                    mt:4,
                }}
            >
                  <HelpCircle size={16} /> {/* ✅ slightly smaller icon */} 
                Need Help?
            </Link>
        </SpeechBubbleTooltip>
    );
}