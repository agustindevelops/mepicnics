import * as React from "react";
import Grid from "@mui/material/Grid";
import Button from "@components/Button";
import { useRouter } from "next/router";
import { Typography } from "@mui/material";
import MuiButton from "@mui/material/Button";
import { red } from "@mui/material/colors";

const Valentine = () => {
  const router = useRouter();
  const images = [
    {
      url: "/valentines-package.jpg",
      title: "Valentines Day Special",
      method: () => router.push("/forms/valentine"),
      content: (
        <Grid container spacing={2}>
          {[
            `♥  36" Heart Balloon!`,
            `♥  Dessert Tray`,
            `♥  Custom Rosé Pop`,
            `♥  Valentine's Décor & Pillow Seating`,
            `♥  We're Not Really Strangers Card Game`,
            `♥  Location: Lake Walk`,
            `♥  $200`,
          ].map((elem, i) => (
            <Grid item key={`valentine-package-item-${i}`} xs={12}>
              <Typography variant={"h5"}>{elem}</Typography>
            </Grid>
          ))}
          <Grid item>
            <MuiButton
              variant={"contained"}
              onClick={() => router.push("/forms/valentine")}
            >
              <Typography variant={"h4"} color={red[300]}>
                ♥ Valentines Day Special ♥
              </Typography>
            </MuiButton>
          </Grid>
        </Grid>
      ),
    },
  ];

  return (
    <Grid
      container
      direction={"row"}
      justifyContent={"space-between"}
      spacing={1}
      alignItems={"center"}
    >
      {images.map((image, i) => (
        <Grid item key={`image-list-${i}`} xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Button.Image image={image} />
            </Grid>
            <Grid item xs={12} md={6}>
              {image.content}
            </Grid>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};

export default Valentine;
