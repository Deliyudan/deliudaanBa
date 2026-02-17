import React, { useState } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
} from '@mui/material';
import CompanyDetailsB2B from './CompanyDetails';
import PickupLocationsB2B from './PickupLocation';
import BankDetailsB2B from './BankInfo';
import UsersTableB2B from './NewUserCreate';
import KYCProcessB2B from './Verification';
import ApiUsersPageB2B from './ApiUsersPage';

const B2BSetting = () => {
  // State to track the currently selected component
  const [activeComponent, setActiveComponent] = useState('Company Details');

  // A map to link a sidebar item to its corresponding component
  const components = {
    'Company Details': <CompanyDetailsB2B />,
    'Cargo KYC': <KYCProcessB2B />,
    'Pickup Locations': <PickupLocationsB2B />,
    'Bank Details': <BankDetailsB2B />,
    'Create Users': <UsersTableB2B />,
    'API User': <ApiUsersPageB2B />
  };

  const pageHeaders = {
    'Company Details': {
      title: 'Company Details',
      subtitle: 'View the company and contact details.'
    },
    'Cargo KYC': {
      title: 'Cargo KYC',
      subtitle: 'Update Cargo kyc details.'
    },
    'Pickup Locations': {
      title: 'Pickup Locations',
      subtitle: 'Manage your pickup and delivery locations.'
    },
    'Bank Details': {
      title: 'Bank Details',
      subtitle: 'Update your payment and bank information.'
    },
    'Create Users': {
      title: 'Create Users',
      subtitle: 'Manage user access and permissions.'
    },
    'API User': {
      title: 'API User'
    }
  };

  const header = pageHeaders[activeComponent] || pageHeaders['Company Details'];

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Sidebar Navigation */}
      <Box
        sx={{
          width: 240,
          bgcolor: 'white',
          borderRight: '1px solid #e0e0e0',
          p: 2
        }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          Settings
        </Typography>
        <List>
          {Object.keys(components).map((text, index) => (
            <ListItem
              key={text}
              disablePadding
              button
              onClick={() => setActiveComponent(text)} // Update state on click
              sx={{
                bgcolor: activeComponent === text ? '#dfcdecff' : 'transparent',
                borderLeft: activeComponent === text ? '4px solid #9C43DD' : 'none',
                color: activeComponent === text ? '#9C43DD' : 'inherit',
                '&:hover': {
                  bgcolor: '#dfcdecff'
                }
              }}
            >
              <ListItemText primary={text} sx={{ pl: activeComponent === text ? 1.5 : 2 }} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ flexGrow: 1, p: 4, overflow: 'auto' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            {header.title}
          </Typography>
          <Button variant="text" size="small" sx={{ ml: 2, textTransform: 'none' }}>
            <span role="img" aria-label="learn-more">
              ℹ️
            </span>
            Learn More
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          {header.subtitle}
        </Typography>

        {/* Render the active component based on state */}
        {components[activeComponent]}
      </Box>
    </Box>
  );
};

export default B2BSetting;