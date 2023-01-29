import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import { Container, Paper, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import Button from "@components/Button";
import Layout from "@components/Layout";

const ContactPage = () => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Grid container flexDirection={"column"} spacing={6}>
            <Grid item>
              <Typography variant={"h1"} align={"center"}>
                Contact Us
              </Typography>
            </Grid>
            <Grid
              item
              container
              flexDirection={"column"}
              spacing={1}
              alignContent={"center"}
            >
              <Grid item>
                <InLine label={"Email:"} content={"me.picnics@gmail.com"} />
              </Grid>
              <Grid item>
                <InLine label={"Phone:"} content={"(210) 802-5661"} />
              </Grid>
              <Grid item>
                <InLine
                  label={"If you have any questions, please let us know: "}
                  content={
                    <Button.Link
                      title={"Ask a question!"}
                      path={"/contact/yourQuestion"}
                    />
                  }
                />
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Layout>
  );
};

const InLine = ({ label, content }) => (
  <Grid container spacing={2}>
    <Grid item>
      <Typography variant={"h6"} sx={{ fontWeight: "bold" }}>
        {label}
      </Typography>
    </Grid>
    <Grid item>
      <Typography variant={"h6"}>{content}</Typography>
    </Grid>
  </Grid>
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

export default ContactPage;
