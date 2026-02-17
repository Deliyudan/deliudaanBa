import React, { useState } from "react";
import { Box, Typography, Paper, Grid, Button, IconButton } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import EditIcon from "@mui/icons-material/Edit";
import BankAdd from "./BankAdd";

export default function BankDetails() {
  const [isEditing, setIsEditing] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    name: "Mr Yogesh Tatyaram Mengade",
    bankName: "State Bank Of India",
    accountNumber: "XXXXXXX6199",
    ifscCode: "SBIN0020627",
    email: "yedeshwari27@gmail.com"
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // Here you would typically save to an API
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Optionally reset form data here
  };

  const handleInputChange = (field, value) => {
    setBankDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        bgcolor: "#fff",
        borderRadius: 2,
        boxShadow: 1,
        maxWidth: 700,
        mx: "auto", // center on larger screens
      }}
    >
      {/* Header with Edit Button */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
        <Box>
          <Typography variant="h6" fontWeight="bold" mb={1}>
            Bank Details
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            View the registered bank account here
          </Typography>
        </Box>
        
        {!isEditing ? (
          <IconButton 
            onClick={handleEdit}
            sx={{ 
              color: "primary.main",
              bgcolor: "primary.lighter",
              '&:hover': { bgcolor: "primary.light" }
            }}
            size="small"
          >
            <EditIcon fontSize="small" />
          </IconButton>
        ) : (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button 
              variant="outlined" 
              size="small" 
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              size="small" 
              onClick={handleSave}
            >
              Save
            </Button>
          </Box>
        )}
      </Box>

      {/* Bank Info Card */}
      <Paper
        variant="outlined"
        sx={{
          p: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          borderRadius: 2,
        }}
      >
        <AccountBalanceIcon
          sx={{
            fontSize: { xs: 35, sm: 40 },
            color: "primary.main",
            alignSelf: { xs: "center", sm: "flex-start" },
          }}
        />
        
        {isEditing ? (
          <Box sx={{ width: "100%" }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Account Holder Name</Typography>
                <input
                  value={bankDetails.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    marginTop: "4px"
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Bank Name</Typography>
                <input
                  value={bankDetails.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    marginTop: "4px"
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Account Number</Typography>
                <input
                  value={bankDetails.accountNumber}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    marginTop: "4px"
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">IFSC Code</Typography>
                <input
                  value={bankDetails.ifscCode}
                  onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    marginTop: "4px"
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Remittance Email</Typography>
                <input
                  value={bankDetails.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "14px",
                    marginTop: "4px"
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        ) : (
          <Box>
            <Typography variant="body1" fontWeight="bold">
              {bankDetails.name}
            </Typography>
            <Typography variant="body2">Bank Name: {bankDetails.bankName}</Typography>
            <Typography variant="body2">Account Number: {bankDetails.accountNumber}</Typography>
            <Typography variant="body2">IFSC Code: {bankDetails.ifscCode}</Typography>
            <Typography variant="body2">
              Remittance E-mail: {bankDetails.email}
            </Typography>
          </Box>
        )}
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