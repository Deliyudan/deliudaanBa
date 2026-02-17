import React, { useState } from "react";
import {
    Box, Button, Typography, Card, CardContent, Grid, Avatar, Divider, MenuItem,
    Select, FormControl, InputLabel, Accordion, AccordionSummary, AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";

const partnersData = [
    {
        id: 1,
        name: "Delhivery",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Delhivery_Logo.svg/2560px-Delhivery_Logo.svg.png",
        weight: "10KG 🚚",
        type: "B2C",
        charges: {
            weightCharge: 340,
            fuelCharge: 51,
            freightCharge: 391,
            codCharge: 0,
        },
        additional: {
            gst: 70.38,
            volWeight: "0.02 Kg",
            chargedWeight: "16 Kg",
            minWeight: "10 Kg",
        },
        price: 461.38,
        zone: "B",
        rating: 4.5,
        delivery: "19 Aug, 2025",
        pickup: "Tomorrow",
    },
    {
        id: 2,
        name: "Amazon Shipping",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        weight: "5KG 🚚",
        type: "B2C",
        charges: {
            weightCharge: 300,
            fuelCharge: 40,
            freightCharge: 350,
            codCharge: 0,
        },
        additional: {
            gst: 60.0,
            volWeight: "0.01 Kg",
            chargedWeight: "8 Kg",
            minWeight: "5 Kg",
        },
        price: 420.0,
        zone: "A",
        rating: 4,
        delivery: "20 Aug, 2025",
        pickup: "Tomorrow",
    },
];
import { useNavigate } from 'react-router-dom';
export default function ShippingPartnerPageB2B() {
    const navigate = useNavigate();
    const [selectedPartner, setSelectedPartner] = useState(null);
    const [mode, setMode] = useState("All");
    const [partner, setPartner] = useState("All");
    const [rating, setRating] = useState("All");
    const handleBackClick = () => {
        // You would implement navigation logic here
        navigate('/b2b/new/create-order-details'); // fixed route
    };
    return (
      <Box sx={{ p: 3, background: '#f9f9f9' }}>
        {/* Back Button */}
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          sx={{
            // background: "#673ab7",
            borderRadius: '8px',
            textTransform: 'none',
            mb: 2
          }}
          onClick={handleBackClick}
        >
          Back To B2B Order Details
        </Button>

        {/* Shipment Info Card */}
        <Card
          sx={{
            background: 'linear-gradient(90deg, #6b11cb3a 0%, #fcdc2527 100%)',
            color: 'black',
            borderRadius: 2,
            mb: 3
          }}
        >
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}>
                <Typography variant="subtitle2" sx={{ color: 'black' }}>
                  Pickup From
                </Typography>
                <Typography variant="h6" sx={{ color: 'black' }}>
                  431122, Maharashtra
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="subtitle2" sx={{ color: 'black' }}>
                  Deliver To
                </Typography>
                <Typography variant="h6" sx={{ color: 'black' }}>
                  450001, Madhya Pradesh
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Grid container spacing={1}>
                  <Grid item xs={4}>
                    <Typography variant="subtitle2" sx={{ color: 'black' }}>
                      Order Value
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'black' }}>
                      ₹100
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="subtitle2" sx={{ color: 'black' }}>
                      Payment Mode
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'black' }}>
                      Prepaid
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="subtitle2" sx={{ color: 'black' }}>
                      Dead Weight
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'black' }}>
                      1 Kg
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Filters */}
        <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>All Mode</InputLabel>
              <Select value={mode} onChange={(e) => setMode(e.target.value)}>
                <MenuItem value="Surface">Surface</MenuItem>
                <MenuItem value="Air">Air</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>All Shipping Partner</InputLabel>
              <Select value={partner} onChange={(e) => setPartner(e.target.value)}>
                <MenuItem value="Amazon">Delhivery</MenuItem>
                <MenuItem value="Amazon">Gati</MenuItem>
                <MenuItem value="Amazon">Rivigo</MenuItem>
                <MenuItem value="Amazon">Ekart</MenuItem>
                <MenuItem value="Amazon">Vexpress</MenuItem>
                <MenuItem value="Amazon">Oxyzen</MenuItem>
                <MenuItem value="Amazon">Amazon</MenuItem>
                <MenuItem value="Amazon">DTDC</MenuItem>
                <MenuItem value="Amazon">Ecom</MenuItem>
                <MenuItem value="Amazon">Bluedart</MenuItem>
                <MenuItem value="Amazon">Xpressbees</MenuItem>
                <MenuItem value="Amazon">Shree Maruti</MenuItem>
                <MenuItem value="Amazon">Shadowfax</MenuItem>
                <MenuItem value="Amazon">DP World</MenuItem>
                <MenuItem value="Flipkart">Movin</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>All Rating</InputLabel>
              <Select value={rating} onChange={(e) => setRating(e.target.value)}>
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <Button
              variant="contained"
              sx={{
                // background: "#7b1fa2",
                textTransform: 'none',
                width: '100%',
                height: '40px'
              }}
              onClick={() => {
                setMode('All');
                setPartner('All');
                setRating('All');
              }}
            >
              Clear Filter
            </Button>
          </Grid>
        </Grid>

        {/* Shipping Partner Card */}
        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {partnersData.map((partner) => (
              <Grid item xs={12} key={partner.id}>
                {/* Shipping Partner Card */}
                <Card
                  sx={{
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: selectedPartner?.id === partner.id ? '2px solid #673ab7' : '1px solid #ddd',
                    transition: '0.3s'
                  }}
                  onClick={() => setSelectedPartner(partner)}
                >
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      {/* Logo + Name */}
                      <Grid item xs={12} sm={3} textAlign="center">
                        <Avatar src={partner.logo} alt={partner.name} sx={{ width: 80, height: 80, margin: 'auto', mb: 1 }} />
                        <Typography variant="subtitle1" fontWeight="bold">
                          {partner.name} {partner.weight}
                        </Typography>
                        <Typography variant="body2">{partner.type}</Typography>
                      </Grid>

                      {/* Charges */}
                      <Grid item xs={12} sm={5}>
                        <Accordion>
                          <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="charges-content"
                            id="charges-header"
                            sx={{ background: '#f3e5f5', borderRadius: 2 }}
                          >
                            <Typography variant="subtitle2" fontWeight="bold">
                              Charges
                            </Typography>
                          </AccordionSummary>
                          <AccordionDetails sx={{ background: '#f3e5f5' }}>
                            <Box sx={{ p: 2, pt: 0 }}>
                              <Typography variant="body2">Weight Charge: ₹ {partner.charges.weightCharge}</Typography>
                              <Typography variant="body2">Fuel Charge: ₹ {partner.charges.fuelCharge}</Typography>
                              <Typography variant="body2">Freight Charges: ₹ {partner.charges.freightCharge}</Typography>
                              <Typography variant="body2">COD Charges: ₹ {partner.charges.codCharge}</Typography>

                              <Divider sx={{ my: 1 }} />

                              <Typography variant="subtitle2" fontWeight="bold">
                                Additional
                              </Typography>
                              <Typography variant="body2">+ GST: ₹ {partner.additional.gst}</Typography>
                              {/* <Typography variant="body2">Vol. Weight: {partner.additional.volWeight}</Typography> */}
                              <Typography variant="body2">Charged Weight: {partner.additional.chargedWeight}</Typography>
                              <Typography variant="body2">Minimum Weight: {partner.additional.minWeight}</Typography>
                            </Box>
                          </AccordionDetails>
                        </Accordion>
                      </Grid>

                      {/* Price + Rating */}
                      <Grid item xs={12} sm={4} textAlign="center">
                        <Box
                          sx={{
                            // background: 'linear-gradient(90deg, #6b11cb3a 0%, #fcdc2527 100%)',

                            color: 'white',
                            borderRadius: 2,
                            p: 2
                          }}
                        >
                          <Typography variant="h5" fontWeight="bold">
                            ₹ {partner.price}
                          </Typography>
                          <Typography sx={{color:'black'}} variant="body2">Zone: 📍 {partner.zone}</Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <StarIcon
                                key={i}
                                sx={{
                                  color: 'yellow',
                                  opacity: i + 1 <= Math.floor(partner.rating) ? 1 : 0.5
                                }}
                              />
                            ))}
                          </Box>
                        </Box>
                        <Typography variant="caption" display="block" sx={{ mt: 1, color: 'gray' }}>
                          Estimated Delivery: {partner.delivery} | Pickup: {partner.pickup}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Fixed Bottom Button */}
          <Box sx={{ position: 'fixed', bottom: 16 }}>
            {/* bottom: 16, left: 16 */}
            <Button
              variant="contained"
              color="success"
              // disabled={!selectedPartner}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '16px',
                fontWeight: 'bold',
                borderRadius: 2,
                textTransform: 'none'
              }}
            >
              {selectedPartner ? `Ship With ${selectedPartner.name}` : 'Ship With'}
            </Button>
          </Box>
        </Box>
      </Box>
    );
}
