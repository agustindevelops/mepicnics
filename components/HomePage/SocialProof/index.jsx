import Carousel from "react-material-ui-carousel";
import {
  Grid,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ImageCard from "./ImageCard";
import defaultData from "./data";

const SocialProof = ({ title, data = defaultData }) => {
  const theme = useTheme();
  const showText = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Container sx={{ my: 15 }}>
      {title && (
        <Typography variant={"h2"} textAlign="center" sx={{ mb: 10 }}>
          {title}
        </Typography>
      )}
      {typeof window !== "undefined" &&
        (showText ? (
          <DesktopCarousel data={data} />
        ) : (
          <MobileCarousel data={data} />
        ))}
    </Container>
  );
};

const DesktopCarousel = ({ data }) => (
  <Grid container spacing={2} justifyContent={"space-evenly"}>
    {data.map(({ id, title, image }) => (
      <Grid
        key={`customer-card-${id}`}
        container
        item
        justifyContent={"center"}
        xs={12}
        sm={6}
        md={3}
      >
        <ImageCard name={title} image={image} />
      </Grid>
    ))}
  </Grid>
);

export const MobileCarousel = ({ data, settings }) => {
  return (
    <Carousel
      navButtonsProps={{
        style: {
          backgroundColor: "cornflowerblue",
          bottom: "0",
          top: "unset",
        },
      }}
      animation={"slide"}
      duration={1000}
    >
      {data.map(({ id, title, image }) => (
        <Grid
          container
          spacing={2}
          key={`carousel-card-${id}`}
          justifyContent={"space-evenly"}
        >
          <Grid container item justifyContent={"center"} xs={12}>
            <ImageCard name={title} image={image} />
          </Grid>
        </Grid>
      ))}
    </Carousel>
  );
};

export default SocialProof;
