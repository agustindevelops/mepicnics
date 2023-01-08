import { Container, Grid, Box, useTheme } from "@mui/material";
import makeStyles from "@mui/styles/makeStyles";
import IconWithDescription from "./IconWithDescription";
import data from "./data";

const BenefitList = () => {
  const classes = useStyles();
  return (
    <Box className={classes.box}>
      <Container>
        <Grid container>
          {data.map((data, i) => {
            return (
              <Grid
                item
                key={`icon-with-description-${data.id}`}
                className={classes.gridItem}
                xs={12}
                md={4}
              >
                <IconWithDescription data={data} />
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

const useStyles = makeStyles(() => {
  const theme = useTheme();
  return {
    box: {
      backgroundColor: theme.palette.primary.main,
    },
    gridItem: {
      padding: 40,
    },
  };
});

export default BenefitList;
