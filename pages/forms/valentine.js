import { Container, Paper, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Forms from "@components/BookingForm/Forms";
import { useEffect, useState } from "react";
import { getProducts } from "@pages/api/stripe/getProducts";

const Valentine = ({ prices = [] }) => {
  const [times, setTimes] = useState([]);
  const classes = useStyles();

  useEffect(() => {
    const fetchTimes = async () => {
      let data = await fetch(`/api/client/valentine/getAvailableDates`);
      data = await data.json();
      setTimes(data ? data : []);
    };
    fetchTimes();
  }, []);

  return (
    <Container>
      <Paper className={classes.paper} elevation={3}>
        <Typography variant={"h1"}> Coming Soon </Typography>
        {/*<Typography variant={"h2"} textAlign={"center"} sx={{ mb: 5 }}>*/}
        {/*  {`Valentine's Day Booking`}*/}
        {/*</Typography>*/}
        {/*<Forms.Valentine data={{ prices, times }} />*/}
      </Paper>
    </Container>
  );
};

export async function getStaticProps() {
  const prices = await getProducts();
  return {
    props: { prices },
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
