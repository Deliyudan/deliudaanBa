import React from "react";
import { Box, Typography, Paper, Grid } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BankAdd from "./BankAdd";

export default function BankDetailsB2B() {
  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        bgcolor: '#fff',
        borderRadius: 2,
        boxShadow: 1,
        maxWidth: 700,
        mx: 'auto' // center on larger screens
      }}
    >
      {/* Header */}
      <Typography variant="h6" fontWeight="bold" mb={1}>
        Bank Details
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        View the registered bank account here
      </Typography>

      {/* Bank Info Card */}
      <Paper
        variant="outlined"
        sx={{
          p: 2,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          borderRadius: 2
        }}
      >
        <AccountBalanceIcon
          sx={{
            fontSize: { xs: 35, sm: 40 },
            color: 'primary.main',
            alignSelf: { xs: 'center', sm: 'flex-start' }
          }}
        />
        <Box>
          <Typography variant="body1" fontWeight="bold">
            Mr Yogesh Tatyaram Mengade
          </Typography>
          <Typography variant="body2">Bank Name: State Bank Of India</Typography>
          <Typography variant="body2">Account Number: XXXXXXX6199</Typography>
          <Typography variant="body2">IFSC Code: SBIN0020627</Typography>
          <Typography variant="body2">Remittance E-mail: yedeshwari27@gmail.com</Typography>
        </Box>
      </Paper>

      {/* Warning */}
      <Typography variant="body2" color="error" mt={2} fontWeight="500">
        Bank details can be updated between 8am-5pm only
      </Typography>

      {/* Add Bank Button/Component */}
      <Box mt={2}>
        <BankAdd />
      </Box>
    </Box>
  );
}
