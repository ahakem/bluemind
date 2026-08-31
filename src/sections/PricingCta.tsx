import { Box, Container, Typography, Button } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PoolIcon from "@mui/icons-material/Pool";
import {
  pricingMessages as m,
  MEMBER_APP_URL,
  MEMBER_APP_REGISTER_URL,
} from "@/data/pricing";

/**
 * The primary "become a member / book a trial" call to action.
 *
 * Rendered inline at the end of the <Pricing> section when it is shown on its
 * own, and standalone (via the default export) after the join steps on the
 * /pricing and /membership pages so the CTA closes the page.
 */
export const PricingCtaBand = () => (
  <Box
    component="section"
    aria-labelledby="pricing-cta-heading"
    sx={{
      bgcolor: "primary.main",
      p: 4,
      borderRadius: 4,
      boxShadow: 3,
      textAlign: "center",
      maxWidth: "800px",
      mx: "auto",
    }}
  >
    <Typography
      id="pricing-cta-heading"
      variant="h4"
      component="h2"
      color="white"
      fontWeight={600}
      mb={1}
    >
      {m.cta.title}
    </Typography>
    <Typography variant="body1" color="white" mb={3} sx={{ opacity: 0.9 }}>
      {m.cta.body}
    </Typography>
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        justifyContent: "center",
      }}
    >
      <Button
        variant="contained"
        color="secondary"
        size="large"
        href={MEMBER_APP_REGISTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<PersonAddIcon />}
        aria-label={m.cta.primaryAriaLabel}
        sx={{ borderRadius: "50px", px: 4, py: 1.4, fontWeight: 600 }}
      >
        {m.cta.primary}
      </Button>
      <Button
        variant="outlined"
        size="large"
        href={MEMBER_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<PoolIcon />}
        aria-label={m.cta.secondaryAriaLabel}
        sx={{
          borderRadius: "50px",
          px: 4,
          py: 1.4,
          fontWeight: 600,
          color: "white",
          borderColor: "rgba(255,255,255,0.7)",
          "&:hover": {
            borderColor: "white",
            bgcolor: "rgba(255,255,255,0.08)",
          },
        }}
      >
        {m.cta.secondary}
      </Button>
    </Box>
  </Box>
);

const PricingCta = () => (
  <Box sx={{ py: 8, backgroundColor: "#f5f9ff" }}>
    <Container maxWidth="lg">
      <PricingCtaBand />
    </Container>
  </Box>
);

export default PricingCta;
