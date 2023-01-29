import { Container, Paper, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Forms from "@components/BookingForm/Forms";
import { getProducts } from "@pages/api/stripe/getProducts";
import { getAvailableDates } from "@pages/api/client/valentine/getAvailableDates";
import Layout from "@components/Layout";

const Valentine = ({ prices = [], bookings = [] }) => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Typography variant={"h2"} textAlign={"center"} sx={{ mb: 5 }}>
            {`Valentine's Day Booking`}
          </Typography>
          <Forms.Valentine data={{ prices, times: bookings }} />
        </Paper>
      </Container>
    </Layout>
  );
};

export async function getServerSideProps() {
  const prices = await getProducts();
  const bookings = JSON.parse(JSON.stringify(await getAvailableDates()));
  return {
    props: { prices, bookings },
  };
}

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

export default Valentine;
