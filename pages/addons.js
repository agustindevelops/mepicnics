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
import Layout from "@components/Layout";
import { CATEGORIES } from "@utilities/constants";
import { addonsByCategory } from "@utilities/array/reduce";

const Addons = ({ groupedAddons = {} }) => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Grid container spacing={2}>
            <Grid item>
              <Typography variant={"h2"}>Add-ons</Typography>
            </Grid>
            <Grid item xs={12}>
              {Object.entries(groupedAddons).map(([categoryKey, items]) => (
                <Category
                  key={categoryKey}
                  items={items}
                  categoryKey={categoryKey}
                />
              ))}
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Layout>
  );
};

const Category = ({ categoryKey, items }) => {
  return (
    <>
      <Typography variant={"h3"} textAlign={"center"} marginBottom={2}>
        {CATEGORIES[categoryKey]}
      </Typography>
      <Masonry
        breakpointCols={{
          default: 3,
          720: 2,
          480: 1,
        }}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {items.map((item, i) => (
          <Item {...item} key={`additional-items-${i}`} />
        ))}
      </Masonry>
    </>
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

  const additional = prices
    .filter(({ product }) =>
      Object.keys(CATEGORIES).includes(product.metadata.category)
    )
    .map(
      ({
        product: {
          name,
          description,
          images,
          metadata: { category },
        },
        unit_amount,
      }) => ({
        label: name,
        description,
        images,
        cost: unit_amount,
        category,
      })
    );

  const groupedAddons = additional.reduce(addonsByCategory, {});

  return {
    props: { groupedAddons },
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
