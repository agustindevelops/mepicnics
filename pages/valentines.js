import React from "react";
import Layout from "@components/Layout";
import { Container, Paper } from "@mui/material";
import Valentine from "@components/Package/Valentine";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";

const ValentineSpecial = () => {
  const classes = useStyles();
  return (
    <Layout>
      <Container>
        <Paper className={classes.paper} elevation={3}>
          <Valentine />
        </Paper>
      </Container>
    </Layout>
  );
};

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

export default ValentineSpecial;
