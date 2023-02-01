import Hero from "@components/HomePage/Hero";
import Benefits from "@components/HomePage/BenefitsSection";
import Valentine from "@components/Package/Valentine";
import IconBenefits from "@components/HomePage/IconBenefits";
import SocialProof, { MobileCarousel } from "@components/HomePage/SocialProof";
import { Container, Paper } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Layout from "@components/Layout";
import PhotoStrip from "@components/HomePage/PhotoStrip";

const Homepage = () => {
  const classes = useStyles();
  return (
    <Layout>
      <Hero
        imgSrc="/homepage-hero.jpg"
        imgAlt="picnic set up on a park by the lake"
        title="M.E. Picnics"
        subtitle="Book the Picnic of Your Dreams"
      />
      <Benefits imgSrc="/test1.svg" imgAlt="pretty picnic tent with glasses" />
      <IconBenefits />
      <PhotoStrip />
      <SocialProof title="Our Happy Customers!" />
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Valentine />
        </Paper>
      </Container>
    </Layout>
  );
};

const useStyles = makeStyles(() => {
  const theme = useTheme();
  return {
    paper: {
      padding: theme.spacing(1),
      marginBlock: theme.spacing(2),
      [theme.breakpoints.up("md")]: {
        padding: theme.spacing(5),
        marginBlock: theme.spacing(4),
      },
    },
  };
});

export default Homepage;
