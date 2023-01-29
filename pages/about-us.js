import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Typography } from "@mui/material";
import Layout from "@components/Layout";

const AboutUs = () => {
  const classes = useStyles();
  const isDesktopView = useMediaQuery("(min-width:960px)");
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Grid container>
            {isDesktopView ? <DesktopView /> : <MobileView />}
          </Grid>
        </Paper>
      </Container>
    </Layout>
  );
};

const DesktopView = () => (
  <Grid container spacing={2}>
    <Grid item>
      <Title />
    </Grid>
    <Grid item container xs={12} direction={"row"} spacing={2}>
      <Grid item xs={4}>
        <Img />
      </Grid>
      <Grid item xs={8}>
        <Description />
      </Grid>
    </Grid>
  </Grid>
);

const MobileView = () => (
  <Grid container spacing={2}>
    <Grid item>
      <Img />
    </Grid>
    <Grid item>
      <Title />
    </Grid>
    <Grid item>
      <Description />
    </Grid>
  </Grid>
);

const Title = () => <Typography variant={"h2"}>About Us</Typography>;
const Description = () => (
  <Grid container spacing={2}>
    <Grid item>
      <Typography variant={"body1"}>
        Hey there! My name is Aniah McKenzie and I am the owner of M.E. Picnics.
        M.E. Picnics was first created in January of 2021 and meant to be the
        solution to the boredom of being trapped at home due to COVID-19. I had
        been wanting to start a business of my own where I could combine all the
        creative things I enjoy and picnicking was the perfect idea! It was
        something my husband Agustin and I both enjoyed doing together when we
        were trapped at home, but often found laziness would prevent us from
        getting out there. “How great would it be if someone just set up the
        picnic and we just showed up and enjoyed it?” And that’s how M.E.
        Picnics came to be!
      </Typography>
    </Grid>
    <Grid item>
      <Typography variant={"subtitle1"} fontWeight={"bold"}>
        What does M.E. stand for?
      </Typography>
    </Grid>
    <Grid item>
      <Typography variant={"body1"}>
        The M.E. in M.E. Picnics stands for Morenitas’ Exquisite Picnics. The
        name was inspired by her mothers childhood nickname which means little
        brown girl in spanish. However it is pretty long so M.E. Picnics, the
        shortened version came to be.
      </Typography>
    </Grid>
    <Grid item>
      <Typography variant={"subtitle1"} fontWeight={"bold"}>
        Where do we operate?
      </Typography>
    </Grid>
    <Grid item>
      <Typography variant={"body1"}>
        We are based of San Antonio, but we are willing to travel to help make
        your special day a tad bit more special.
      </Typography>
    </Grid>
  </Grid>
);
const Img = () => (
  <img
    src={`/about-us.jpg`}
    loading="lazy"
    style={{ borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }}
    width={"100%"}
  />
);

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

export default AboutUs;
