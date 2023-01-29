import { getAvailableDates } from "@pages/api/client/valentine/getAvailableDates";
import { Container, Paper, Typography } from "@mui/material";
import Table from "@components/Table";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import { availableDates } from "@utilities/array/map";
import Layout from "@components/Layout";

export async function getServerSideProps() {
  const bookings = (await getAvailableDates()).map(availableDates);
  return {
    props: { bookings },
  };
}

const Bookings = ({ bookings }) => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Typography variant={"h2"}>Bookings</Typography>
          <Table data={bookings} />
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

export default Bookings;
