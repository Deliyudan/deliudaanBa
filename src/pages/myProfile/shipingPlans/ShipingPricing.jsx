

import React, { useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlans } from "../../../api/plans/plansSlice"; // ✅ adjust the path if needed

// ✅ Desired order and gradient colors
const ORDER = ["basic", "startup", "sme", "enterprise"];

const getPlanColor = (name) => {
  const lowerName = name?.toLowerCase();
  switch (lowerName) {
    case "basic":
      return "linear-gradient(135deg, #d32f2f7e 0%, #b71c1c 100%)"; // dark red
    case "startup":
      return 'linear-gradient(135deg, #17282485 0%, #2accc7ff 100%)'; // golden yellow
    case "sme":
      return "linear-gradient(135deg, #cc259482 0%, #c54188ff 100%)"; // magenta
    case "enterprise":
      return "linear-gradient(135deg, #FFDF00 0%, #B8860B 100%)"; // gold
    default:
      return "#e0e0e0";
  }
};

const Pricing = () => {
  const dispatch = useDispatch();
  const { plansData, status, error } = useSelector((state) => state.plans);

  useEffect(() => {
    dispatch(fetchPlans());
  }, [dispatch]);

  if (status === "loading") {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (status === "failed") {
    return (
      <Alert severity="error" sx={{ mt: 3 }}>
        {error || "Failed to load pricing plans"}
      </Alert>
    );
  }

  // ✅ Sort plans according to ORDER
  const sortedPlans = [...(plansData || [])].sort((a, b) => {
    const indexA = ORDER.indexOf(a.name?.toLowerCase());
    const indexB = ORDER.indexOf(b.name?.toLowerCase());
    return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
  });

  const icons = {
    basic: "📄",
    startup: "🚀",
    sme: "🏆",
    enterprise: "👑",
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Typography variant="h5" align="center" sx={{ fontWeight: "bold", mb: 1 }}>
        Pricing
      </Typography>
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: "bold", color: "primary.main", mb: 2 }}
      >
        Budget-Friendly Plans for All Businesses
      </Typography>
      <Typography align="center" sx={{ mb: 4 }}>
        Select a plan that suits best for your business needs
      </Typography>

      {/* Plans Grid */}
      <Grid container spacing={3} justifyContent="center">
        {sortedPlans.length > 0 ? (
          sortedPlans.map((plan, index) => {
            const lowerName = plan.name?.toLowerCase();
            return (
              <Grid item xs={12} sm={6} md={3} key={plan.id || index}>
                <Card
                  sx={{
                    background: getPlanColor(plan.name),
                    color: "white",
                    borderRadius: 3,
                    boxShadow: 4,
                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.04)" },
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h3">{icons[lowerName] || "📦"}</Typography>
                    <Typography variant="h6" sx={{ mt: 1, textTransform: "capitalize" }}>
                      {plan.name}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                      {plan.price === 0
                        ? "Free"
                        : `₹ ${plan.price}/${plan.duration || "Month"}`}
                    </Typography>

                    <Button
                      variant="contained"
                      sx={{
                        mt: 2,
                        background: "rgba(255, 255, 255, 0.2)",
                        color: "black",
                        fontWeight: 600,
                        "&:hover": { background: "#f5f5f5" },
                      }}
                    >
                      {plan.isActive ? "Activated" : "Activate"}
                    </Button>
                  </CardContent>

                  <CardActions>
                    <Button
                      variant="contained"
                      sx={{
                        background: "rgba(255, 255, 255, 0.2)",
                        color: "black",
                        mx: "auto",
                        mb: 2,
                        "&:hover": { background: "#f5f5f5" },
                      }}
                    >
                      Explore →
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Typography align="center" sx={{ mt: 4 }}>
            No plans available.
          </Typography>
        )}
      </Grid>

      {/* ✅ Comparison Table with comparisonPrice */}
      {sortedPlans.length > 0 && (
        <Box
          sx={{
            mt: 5,
            p: 3,
            borderRadius: 3,
          background: "linear-gradient(135deg, #b71c1c 10%, #24f3c385 30%, #c54188 75%, #ff8f00 100%)",
          }}
        >
          <Typography
            variant="h6"
            align="center"
            sx={{ color: "white", fontWeight: "bold", mb: 3 }}
          >
            Comprehensive Plan Comparison
          </Typography>

          {/* Header Row */}
          <Grid container spacing={2} justifyContent="center">
            {sortedPlans.map((plan, i) => (
              <Grid item xs={6} sm={3} key={i}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    textAlign: "center",
                    bgcolor: "rgba(255, 255, 255, 0.2)",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.04)" },
                    cursor: "pointer",
                  }}
                >
                    
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "white", textTransform: "capitalize" }}>
                    {plan.name}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Divider sx={{ my: 2, bgcolor: "white" }} />

          {/* ✅ Show comparisonPrice */}
          <Grid container spacing={2}>
            {sortedPlans.map((plan, i) => (
              <Grid item xs={6} sm={3} key={i}>
                <Box sx={{ textAlign: "center", color: "white" }}>
                  ₹ {plan.comparisonPrice || plan.price || "—"}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default Pricing;
