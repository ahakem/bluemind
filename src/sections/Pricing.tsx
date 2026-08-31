import { Box, Container, Typography, Paper, Chip } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { pricingMessages as m, strippenkaartTiers } from "@/data/pricing";
import { PricingCtaBand } from "@/sections/PricingCta";

const subHeadingSx = {
  fontFamily: "var(--font-poppins), Helvetica Neue, sans-serif",
  fontWeight: 700,
  mb: 2,
} as const;

interface PricingProps {
  /** DOM id for the section landmark (must be unique on the page). */
  sectionId?: string;
  /** DOM id for the page heading, referenced by aria-labelledby. */
  headingId?: string;
  /** Eyebrow text above the heading. */
  eyebrow?: string;
  /** Page heading (rendered as the page's single h1). */
  heading?: string;
  /** Intro paragraph below the heading. */
  intro?: string;
  /** Render the closing call-to-action band. Hide it when the page renders the
   *  standalone <PricingCta> after the join steps instead. */
  showCTA?: boolean;
}

const Pricing = ({
  sectionId = "pricing",
  headingId = "pricing-heading",
  eyebrow = m.hero.eyebrow,
  heading = m.hero.title,
  intro = m.hero.intro,
  showCTA = true,
}: PricingProps) => {
  return (
    <Box
      component="section"
      id={sectionId}
      role="region"
      aria-labelledby={headingId}
      sx={{
        py: 10,
        backgroundColor: "#f5f9ff",
        backgroundImage:
          "linear-gradient(rgba(13, 71, 161, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 71, 161, 0.03) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <Container maxWidth="lg">
        {/* Intro */}
        <Box component="header" sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="subtitle1"
            component="p"
            fontFamily="var(--font-montserrat), Helvetica Neue, sans-serif"
            color="primary"
            mb={1}
          >
            {eyebrow}
          </Typography>
          <Typography
            id={headingId}
            variant="h2"
            component="h1"
            fontFamily="var(--font-poppins), Helvetica Neue, sans-serif"
            fontWeight={700}
            mb={1}
          >
            {heading}
          </Typography>
          <Box
            sx={{ width: 80, height: 3, bgcolor: "accent.main", mx: "auto", mt: 2, mb: 3 }}
          />
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: "720px", mx: "auto", mb: 4 }}
          >
            {intro}
          </Typography>

          {/* Key figures at a glance */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: { xs: 2, sm: 3 },
            }}
          >
            {m.figures.map((figure) => (
              <Paper
                key={figure.label}
                elevation={1}
                sx={{
                  px: 3,
                  py: 2,
                  borderRadius: 2,
                  bgcolor: "white",
                  minWidth: 150,
                }}
              >
                <Typography
                  variant="h5"
                  component="p"
                  fontWeight={700}
                  color="primary.main"
                >
                  {figure.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {figure.label}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Annual membership */}
          <Paper
            component="section"
            aria-labelledby="pricing-membership-heading"
            elevation={1}
            sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, bgcolor: "white", mb: 6 }}
          >
            <Typography
              id="pricing-membership-heading"
              variant="h4"
              component="h2"
              sx={subHeadingSx}
            >
              {m.membership.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
              <Box component="span" sx={{ fontWeight: 700, color: "text.primary" }}>
                {m.membership.price}
              </Box>{" "}
              — {m.membership.priceNote}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
              {m.membership.accessCard}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {m.membership.renewal}
            </Typography>
          </Paper>

          {/* Strippenkaart cards */}
          <Box
            component="section"
            aria-labelledby="pricing-cards-heading"
            sx={{ mb: 6 }}
          >
            <Typography
              id="pricing-cards-heading"
              variant="h4"
              component="h2"
              sx={{ ...subHeadingSx, textAlign: "center", mb: 4 }}
            >
              {m.cards.title}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 3,
                mb: 4,
              }}
            >
              {strippenkaartTiers.map((tier) => (
                <Paper
                  key={tier.key}
                  component="article"
                  aria-labelledby={`tier-${tier.key}-heading`}
                  elevation={tier.featured ? 4 : 1}
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    bgcolor: "white",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    border: "2px solid",
                    borderColor: tier.featured ? "primary.main" : "transparent",
                    position: "relative",
                  }}
                >
                  {tier.featured && (
                    <Chip
                      label={m.cards.featuredLabel}
                      color="primary"
                      size="small"
                      sx={{
                        position: "absolute",
                        top: -14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontWeight: 600,
                      }}
                    />
                  )}
                  <Typography
                    id={`tier-${tier.key}-heading`}
                    variant="h5"
                    component="h3"
                    fontWeight={700}
                    align="center"
                    sx={{ mb: 1 }}
                  >
                    {tier.name}
                  </Typography>
                  <Box
                    component="dl"
                    sx={{
                      m: 0,
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      columnGap: 2,
                      rowGap: 0.75,
                    }}
                  >
                    <Typography component="dt" variant="body2" color="text.secondary">
                      {m.cards.creditsLabel}
                    </Typography>
                    <Typography
                      component="dd"
                      variant="body2"
                      sx={{ m: 0, textAlign: "right", fontWeight: 600 }}
                    >
                      {tier.credits}
                    </Typography>
                    <Typography component="dt" variant="body2" color="text.secondary">
                      {m.cards.validityLabel}
                    </Typography>
                    <Typography
                      component="dd"
                      variant="body2"
                      sx={{ m: 0, textAlign: "right", fontWeight: 600 }}
                    >
                      {tier.validity}
                    </Typography>
                    <Typography component="dt" variant="body2" color="text.secondary">
                      {m.cards.priceLabel}
                    </Typography>
                    <Typography
                      component="dd"
                      variant="body1"
                      sx={{
                        m: 0,
                        textAlign: "right",
                        fontWeight: 700,
                        color: "primary.main",
                      }}
                    >
                      {tier.price}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>

            {/* Notes for the card grid */}
            <Box>
              <Typography
                variant="subtitle1"
                component="h3"
                fontWeight={600}
                sx={{ mb: 1.5 }}
              >
                {m.cards.notesTitle}
              </Typography>
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  p: 0,
                  m: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.25,
                }}
              >
                {m.cards.notes.map((note) => (
                  <Box
                    component="li"
                    key={note}
                    sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}
                  >
                    <CheckCircleOutlineIcon
                      sx={{ color: "secondary.main", fontSize: 20, mt: 0.3, flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <Typography variant="body2" color="text.secondary">
                      {note}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Trial sessions */}
          <Paper
            component="section"
            aria-labelledby="pricing-trial-heading"
            elevation={1}
            sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, bgcolor: "white", mb: 6 }}
          >
            <Typography
              id="pricing-trial-heading"
              variant="h4"
              component="h2"
              sx={subHeadingSx}
            >
              {m.trial.title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {m.trial.body}
            </Typography>
          </Paper>

          {/* Cancellations & refunds */}
          <Box
            component="section"
            aria-labelledby="pricing-cancellations-heading"
            sx={{ mb: 8 }}
          >
            <Typography
              id="pricing-cancellations-heading"
              variant="h4"
              component="h2"
              sx={subHeadingSx}
            >
              {m.cancellations.title}
            </Typography>
            <Box
              component="ul"
              sx={{
                pl: 3,
                m: 0,
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              {m.cancellations.points.map((point) => (
                <Typography
                  component="li"
                  key={point}
                  variant="body1"
                  color="text.secondary"
                >
                  {point}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>

        {/* CTA — hidden when the page renders <PricingCta> after the join steps */}
        {showCTA && <PricingCtaBand />}
      </Container>
    </Box>
  );
};

export default Pricing;
