import Image from "next/image";
import { Typography, Grid, Container } from "@mui/material";

const BenefitsSection = ({ imgSrc, imgAlt }) => {
  return (
    <Container sx={{ marginTop: 10, marginBottom: 10 }}>
      <Grid
        container
        spacing={2}
        flexDirection={"row"}
        justifyContent={"space-evenly"}
        alignItems={"center"}
      >
        <Grid item xs={12} md={4} sx={{ position: "relative" }}>
          <Image
            src={imgSrc}
            alt={imgAlt}
            height={"700px"}
            width={"500px"}
            loading={"lazy"}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <Typography variant={"h4"} align={"center"}>
            We Create Exquisite Picnics for Any Event, and Take Away the Stress
            of Planning, so You Can Have Unforgettable Moments in San Antonio.
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
};

export default BenefitsSection;
