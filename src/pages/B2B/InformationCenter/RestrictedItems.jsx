import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, Paper, Link, Alert, AlertTitle } from '@mui/material';
import {
  Security,
  LocalPharmacy,
  LocalGasStation,
  PrecisionManufacturing,
  Science,
  Diamond,
  AttachMoney,
  AcUnit
} from '@mui/icons-material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Create a custom theme with Inter font and a custom color palette
const theme = createTheme({
  typography: {
    fontFamily: 'Inter, sans-serif'
  },
  palette: {
    primary: {
      main: '#b836ecff'
    },
    background: {
      default: '#f8fafc' // A light gray background
    },
    // Custom palette for the alert box
    customAlert: {
      main: '#e6ebff', // Light blue background
      contrastText: '#b836ecff' // Darker blue text
    }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
        }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: '16px',
          backgroundColor: theme.palette.customAlert.main,
          color: theme.palette.customAlert.contrastText
        }),
        icon: ({ theme }) => ({
          color: theme.palette.customAlert.contrastText
        })
      }
    }
  }
});

// A component to represent a single restricted item card
const RestrictedItemCard = ({ icon, title, description }) => {
  return (
    <Grid item xs={12} sm={6} md={3}>
      <Card
        sx={{
          height: '100%'
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 2
            }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: '16px',
                bgcolor: '#f6e6ffff',
                color: '#b836ecff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {' '}
              {icon}{' '}
            </Box>{' '}
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: 'medium'
              }}
            >
              {' '}
              {title}{' '}
            </Typography>{' '}
            <Typography variant="body2" color="text.secondary">
              {' '}
              {description}{' '}
            </Typography>{' '}
          </Box>{' '}
        </CardContent>{' '}
      </Card>{' '}
    </Grid>
  );
};

// Main App component
export default function RestrictedItemsB2B() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container
        maxWidth="lg"
        sx={{
          py: 4
        }}
      >
        <Box
          sx={{
            mb: 4
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 1
            }}
          >
            Restricted Items
          </Typography>{' '}
          <Link href="#" underline="none">
            Learn More
          </Link>{' '}
        </Box>
        <Alert
          variant="filled"
          severity="info"
          icon={<Science />}
          sx={{
            mb: 4,
            // bgcolor: theme.palette.customAlert.main,
            background: '#f6e6ffff',
            color: theme.palette.customAlert.contrastText,
            fontWeight: 'medium'
          }}
        >
          <AlertTitle
            sx={{
              mb: 0
            }}
          >
            {' '}
            Shipping any of the following items with us may result in seizure, disposal, and hefty penalties for the client or seller{' '}
          </AlertTitle>{' '}
        </Alert>
        <Grid container spacing={3}>
          <RestrictedItemCard
            icon={
              <Security
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Arms"
            description="Firearms, explosives, and ammunition of any kind"
          />
          <RestrictedItemCard
            icon={
              <LocalPharmacy
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Chemicals & poisons"
            description="Insecticides, acids, and garden chemicals (fertilizers, poisons)"
          />
          <RestrictedItemCard
            icon={
              <LocalGasStation
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Fuels"
            description="Fuel for camp stoves, lanterns, torches, or heating elements"
          />
          <RestrictedItemCard
            icon={
              <PrecisionManufacturing
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Certain types of machinery"
            description="Chainsaws, mining equipment, military or defence equipment"
          />
          <RestrictedItemCard
            icon={
              <Science
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Toxins"
            description="Chemical ones such as sodium cyanide or mercury; biological ones such as botulinum or ricin"
          />
          <RestrictedItemCard
            icon={
              <Diamond
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Jewelry"
            description="Precious stones, ornaments, and gems"
          />
          <RestrictedItemCard
            icon={
              <AttachMoney
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Currency"
            description="Cheques, demand drafts, currency notes, and coins"
          />
          <RestrictedItemCard
            icon={
              <AcUnit
                sx={{
                  fontSize: 24
                }}
              />
            }
            title="Dry ice"
            description="Carbon dioxide in its solid state"
          />
        </Grid>{' '}
      </Container>{' '}
    </ThemeProvider>
  );
}
