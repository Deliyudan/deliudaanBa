import React, { useState } from 'react';
import { Stepper, Step, StepLabel, Box, Paper, Button, Typography } from '@mui/material';
import CreateOrder from './CreateOrder';
import CreateOrderB2C from './CreateOrderB2C';
import ChooseShipingPartner from './ChooseShipingPartner'; // Use correct import path

const steps = ['Order Basics', 'Order Details', 'Select Shipping Partners'];

export default function MultiStepOrder() {
  const [activeStep, setActiveStep] = useState(0);

  // Add any shared state/Redux slices here for step data

  const handleNext = () => setActiveStep((s) => Math.min(s + 1, steps.length - 1));
  const handleBack = () => setActiveStep((s) => Math.max(s - 1, 0));
  const handleReset = () => setActiveStep(0);

  // Render content per step
  const renderStepContent = () => {
    if (activeStep === 0) {
      return <CreateOrder handleNext={handleNext} setActiveStep={setActiveStep} activeStep={activeStep} />;
    } else if (activeStep === 1) {
      return <CreateOrderB2C handleNext={handleNext} handleBack={handleBack} setActiveStep={setActiveStep} activeStep={activeStep} />;
    } else if (activeStep === 2) {
      return <ChooseShipingPartner handleBack={handleBack} />;
    } else {
      return <Typography>Unknown step</Typography>;
    }
  };

  return (
    <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, background: '#fff' }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Order Creation
      </Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {renderStepContent()}
      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <Button variant="outlined" onClick={handleBack} disabled={activeStep === 0}>
          Back
        </Button>
      </Box>
    </Paper>
  );
}
