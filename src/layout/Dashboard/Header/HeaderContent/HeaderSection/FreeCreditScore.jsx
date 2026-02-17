import * as React from 'react';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import { Link } from "@mui/material";
import { styled } from '@mui/material/styles';
import { HelpCircle, Zap, CreditCard, Grid as GridIcon, Trash2, Search, } from 'lucide-react';
// Custom styled Tooltip for speech bubble effect
const SpeechBubbleTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: '#00A2C9',
        color: theme.palette.common.white,
        boxShadow: theme.shadows[3],
        fontSize: 14,
        padding: '8px 16px',
        borderRadius: '16px',
        // whiteSpace: 'nowrap',   // ✅ Force one line text
        textAlign: 'center',
    },
    [`& .${tooltipClasses.arrow}`]: {
        color: '#00A2C9',
    },
}));

export default function SpeechBubblePopupFreeCreditScore() {
    return (
        <SpeechBubbleTooltip
            title="Instant credit check — quick, free, won't affect your score, and unlocks loan offers!"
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
                <CreditCard size={16} /> {/* ✅ slightly smaller icon */}
                Free Credit Score
            </Link>
        </SpeechBubbleTooltip>
    );
}
