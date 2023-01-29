import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Valentine from "@components/Package/Valentine";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Layout from "@components/Layout";

const PackagesPage = () => {
  const classes = useStyles();
  return (
    <Layout>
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

export default PackagesPage;
