import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Valentine from "@components/Package/Valentine";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Layout from "@components/Layout";
import { getProducts } from "@pages/api/stripe/getProducts";
import { productByCategoryName } from "@utilities/array/filter";
import { pricesToProduct } from "@utilities/array/map";
import { Typography } from "@mui/material";
import _ from "lodash";

const PackagesPage = ({ products }) => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Valentine />
        </Paper>
        <Typography variant={"h2"}>Coming Soon!</Typography>
        <Grid container columns={{ xs: 1, md: 2 }} spacing={2}>
          {products.map((product) => (
            <Grid item key={product.name} xs={1}>
              <Package {...product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Layout>
  );
};

const Package = ({ images }) => {
  const [imgSrc] = images;
  return (
    <Paper elevation={2} sx={{ textAlign: "center" }}>
      <img
        src={imgSrc}
        alt=""
        width={"100%"}
        height={"auto"}
        style={{ display: "block", margin: "auto", textAlign: "center" }}
      />
    </Paper>
  );
};

export async function getServerSideProps() {
  const prices = await getProducts();
  const products = _.sortBy(
    prices
      .filter(
        ({
          product: {
            metadata: { special },
          },
        }) => !special
      )
      .filter(productByCategoryName("package")),
    (product) => product.unit_amount
  ).map(pricesToProduct);
  return {
    props: { products },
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

export default PackagesPage;
