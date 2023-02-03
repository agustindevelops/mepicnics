import Image from "next/image";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import Button from "@components/Button";

const Hero = ({ imgSrc, imgAlt, title, subtitle }) => {
  return (
    <Grid
      component="section"
      container
      sx={{
        position: `relative`,
        height: "100vh",
        width: `auto`,
        overflow: `hidden`,
      }}
    >
      <Image
        src={imgSrc}
        alt={imgAlt}
        layout="fill"
        objectFit="cover"
        loading={"lazy"}
      />
      <Grid
        container
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgb(85,72,87,.3)",
        }}
      >
        <Grid
          container
          item
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Image
            src={`/circle-logo.png`}
            width={"200rem"}
            height={"200rem"}
            style={{
              borderBottomLeftRadius: 4,
              borderBottomRightRadius: 4,
              width: "20rem",
            }}
            alt={"m.e.picnics logo"}
            priority={true}
          />
          {/*<Typography*/}
          {/*  variant="h1"*/}
          {/*  align="center"*/}
          {/*  gutterBottom*/}
          {/*  sx={{*/}
          {/*    color: "secondary.main",*/}
          {/*    fontWeight: 400,*/}
          {/*  }}*/}
          {/*>*/}
          {/*  {title}*/}
          {/*</Typography>*/}
          <Typography
            component="p"
            variant="h3"
            align="center"
            color="common.white"
            sx={{
              mb: 10,
            }}
          >
            {subtitle}
          </Typography>
          <Button.Book />
          <Typography component="p" variant="h6" color="secondary" gutterBottom>
            Scroll
          </Typography>
          <ArrowDownward fontSize="large" color="secondary" />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Hero;
