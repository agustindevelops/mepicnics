import { Container, Paper, Typography } from "@mui/material";
import Layout from "@components/Layout";
// import { makeStyles } from "@mui/styles";
// import { useTheme } from "@mui/material/styles";
// import Forms from "@components/BookingForm/Forms";
// import { getProducts } from "pages/api/stripe/getProducts";
// import { fetchCalendarEvents } from "@pages/api/calendar";

const SmallPicnic = ({ calendarData = [], prices = [] }) => {
  // const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper elevation={3}>
          <Typography variant={"h1"}> Coming Soon </Typography>
          {/*<Forms.BookSmallPicnic data={{ calendarData, prices }} />*/}
        </Paper>
      </Container>
    </Layout>
  );
};
//
// export async function getStaticProps() {
//   const prices = await getProducts();
//   const calendarData = await fetchCalendarEvents();
//   return {
//     props: { prices: prices, calendarData },
//   };
// }
//
// const useStyles = makeStyles(() => {
//   const theme = useTheme();
//   return {
//     paper: {
//       padding: theme.spacing(1),
//       marginBlock: theme.spacing(2),
//       [theme.breakpoints.up("md")]: {
//         padding: theme.spacing(5),
//         marginBlock: theme.spacing(4),
//       },
//     },
//   };
// });

export default SmallPicnic;
