import { Box, Typography, Stack } from "@mui/material";
import MuiNextLink from "@components/Layout/Header/MuiNextLink";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{ py: 4, mt: 4, backgroundColor: "primary.main" }}
    >
      <Stack
        direction={"row"}
        justifyContent={"center"}
        spacing={4}
        sx={{ mb: 2 }}
      >
        <MuiNextLink
          sx={{ textDecoration: "none", color: "common.white" }}
          href="https://www.facebook.com/ME.Picnics/"
          target="_blank"
          rel="noopener noreferrer"
        >
          FB
        </MuiNextLink>
        <MuiNextLink
          sx={{ textDecoration: "none", color: "common.white" }}
          href="https://www.instagram.com/me.picnics/"
          target="_blank"
          rel="noopener noreferrer"
        >
          IG
        </MuiNextLink>
        <MuiNextLink
          sx={{ textDecoration: "none", color: "common.white" }}
          href="https://twitter.com/mepicnics"
          target="_blank"
          rel="noopener noreferrer"
        >
          TT
        </MuiNextLink>
      </Stack>
      <Typography align="center" color="common.white">
        © 2021 - {new Date().getFullYear()}, M.E.Picnics
      </Typography>
      <Typography align="center" color="common.white">
        Made By RaGusTeen
      </Typography>
    </Box>
  );
};

export default Footer;
