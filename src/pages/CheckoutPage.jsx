import React from "react";

import {
  Box,
  Container,
} from "@mui/material";

import Grid from "@mui/material/Grid";

import Header from "../components/Header";
import BillingForm from "../components/BillingForm";
import OrderSummary from "../components/OrderSummary";

const CheckoutPage = () => {
  return (
    <Box
      sx={{
        background: "#F5F7FA",
        minHeight: "100vh",
      }}
    >
      <Header />

      <Container
        maxWidth={false}
        sx={{
          px: "28px",
          py: "28px",
        }}
      >
        <Grid
          container
          spacing={3}
          alignItems="flex-start"
        >
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <BillingForm />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <OrderSummary />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CheckoutPage;