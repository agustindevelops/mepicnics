import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import formatToCurrency from "@utilities/formatToCurrency";
import Masonry from "react-masonry-css";
import Stack from "@mui/material/Stack";
import { getProducts } from "pages/api/stripe/getProducts";

const Addons = ({ drinks = [], additional = [] }) => {
  const classes = useStyles();
  return (
    <Container>
      <Paper className={classes.paper} elevation={3}>
        <Grid container spacing={2}>
          <Grid item>
            <Typography variant={"h2"}>Addons</Typography>
          </Grid>
          <Grid item xs={12}>
            <Masonry
              breakpointCols={{
                default: 3,
                720: 2,
                480: 1,
              }}
              className="my-masonry-grid"
              columnClassName="my-masonry-grid_column"
            >
              {additional.map((item, i) => (
                <Item {...item} key={`additional-items-${i}`} />
              ))}
              {drinks.map((item, i) => (
                <Item {...item} key={`additional-items-${i}`} />
              ))}
            </Masonry>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

const Item = ({ label, description, cost, images }) => (
  <Stack
    spacing={1}
    sx={{
      outline: "#FFCCBC solid 5px",
      borderRadius: "2rem",
      padding: "1rem",
    }}
  >
    <Typography variant={"h6"}>{label}</Typography>
    {description && (
      <Typography variant={"subtitle1"}>Description: {description}</Typography>
    )}
    {images.map((src, i) => (
      <img
        key={`${src}-${i}`}
        src={`${src}`}
        alt={src}
        loading="lazy"
        style={{ borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }}
        width={"100%"}
      />
    ))}
    <Typography variant={"subtitle1"}>
      Cost: {formatToCurrency(cost)}
    </Typography>
  </Stack>
);

export async function getStaticProps() {
  const prices = await getProducts();
  const drinks = prices
    .filter(({ product }) => product.metadata.category === "drink")
    .map(({ product: { name, description, images }, unit_amount }) => ({
      label: name,
      description,
      images,
      cost: unit_amount,
    }));

  const additional = prices
    .filter(({ product }) => product.metadata.category === "additional")
    .map(({ product: { name, description, images }, unit_amount }) => ({
      label: name,
      description,
      images,
      cost: unit_amount,
    }));

  return {
    props: { drinks, additional },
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

export default Addons;
