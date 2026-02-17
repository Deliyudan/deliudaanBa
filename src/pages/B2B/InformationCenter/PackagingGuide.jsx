import React, { useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Container,
  Grid,
  Paper,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import ScaleIcon from '@mui/icons-material/Scale';
import HandymanIcon from '@mui/icons-material/Handyman';
import WaterDropIcon from '@mui/icons-material/WaterDrop';

// Define the data for the four cards at the top
const cardData = [
  {
    id: 'dimensions',
    title: 'Dimensions',
    description: 'Helps in selection of appropriate size of boxes/flyers. Minimize inventory & cost!',
    icon: SquareFootIcon,
  },
  {
    id: 'weight',
    title: 'Weight',
    description: 'Optimize for the minimum strength required for box. Ensures safety of item',
    icon: ScaleIcon,
  },
  {
    id: 'fragility',
    title: 'Fragility',
    description: 'Helps select appropriate box strength. Helps in optimizing the cushioning.',
    icon: HandymanIcon,
  },
  {
    id: 'physical-state',
    title: 'Physical State',
    description: 'Identifies the need for any special requirements for the protection of item',
    icon: WaterDropIcon,
  },
];

// Define the data for the accordion sections
const accordionData = [
  {
    id: 'box-selection',
    title: 'Selection of Boxes',
    content: 'Details about how to select the right box size and type based on item dimensions and weight.',
  },
  {
    id: 'flyer-selection',
    title: 'Selection of Flyers/Polybags',
    content: 'Information on choosing the correct flyers or polybags for non-fragile items.',
  },
  {
    id: 'packing-item',
    title: 'Packing of item',
    content: 'Instructions and best practices for securely packing an item within a box or flyer.',
  },
  {
    id: 'internal-material',
    title: 'Internal Packing material vs functionality',
    content: 'Guidance on choosing internal packing materials like bubble wrap, foam, or paper based on the item\'s needs.',
  },
];

export default function PackagingGuideB2B() {
  // State to manage which accordion is currently expanded
  const [expanded, setExpanded] = useState(false);

  // Function to handle the accordion expansion/collapse
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, bgcolor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Main title */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 4, color: '#333' }}>
        Packaging Guidelines
      </Typography>

      {/* Grid of cards section */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {cardData.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.id}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                border: '1px solid #e0e0e0',
                borderRadius: '12px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
              }}
            >
              {/* Card icon */}
              <Box
                sx={{
                  color: '#b836ecff',
                  mb: 1
                }}
              >
                <card.icon sx={{ fontSize: '2.5rem' }} />
              </Box>

              {/* Card title */}
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                {card.title}
              </Typography>

              {/* Card description */}
              <Typography variant="body2" color="text.secondary">
                {card.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Accordion section */}
      <Box>
        {accordionData.map((accordion) => (
          <Accordion
            key={accordion.id}
            expanded={expanded === accordion.id}
            onChange={handleChange(accordion.id)}
            sx={{
              mb: 2,
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
              '&:before': { display: 'none' } // Hides the default MUI border line
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                bgcolor: '#fff',
                borderRadius: '8px',
                '& .MuiAccordionSummary-content': {
                  my: 2
                }
              }}
            >
              <Typography variant="body1" fontWeight="medium">
                {accordion.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{accordion.content}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}
